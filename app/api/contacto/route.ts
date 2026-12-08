import * as z from "zod";
import { Resend } from "resend";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHmac } from "node:crypto";

const MAX_BODY_BYTES = 64 * 1024;

const limitadores = (() => {
    try {
        const redis = Redis.fromEnv();

        return {
            porIp: new Ratelimit({
                redis,
                limiter: Ratelimit.slidingWindow(3, "15 m"),
            }),
            global: new Ratelimit({
                redis,
                limiter: Ratelimit.fixedWindow(80, "1 d"),
                prefix: "contacto:limite-global",
            }),
        };
    } catch {
        return null;
    }
})();

const nombreSchema = z.string().trim().min(1).max(100);
const emailSchema = z.string().trim().min(1).max(254).pipe(z.email());
const mensajeSchema = z.string().trim().min(1).max(5000);
const asuntoSchema = z.enum([
    "oportunidad-laboral",
    "proyecto-freelance",
    "otra-consulta",
]);
const contactoSchema = z.object({
    nombre: nombreSchema,
    email: emailSchema,
    mensaje: mensajeSchema,
    asunto: asuntoSchema,
    gotcha: z.string(),
    tokenTurnstile: z.string().min(1).max(2048),
});

const respuestaTurnstileSchema = z.object({
    success: z.boolean(),
    hostname: z.string().optional(),
});

export async function POST(request: Request) {
    const origen = request.headers.get("origin");
    const origenPermitido = process.env.CONTACT_ALLOWED_ORIGIN;

    if (!origenPermitido) {
        return Response.json(
            { message: "El formulario no está disponible por el momento" },
            { status: 503 },
        );
    }

    if (origen !== origenPermitido) {
        return Response.json({ message: "Origen no permitido" }, { status: 403 });
    }

    const tipoContenido = request.headers.get("content-type");
    const esJson =
        tipoContenido?.split(";")[0].trim().toLowerCase() === "application/json";

    if (!esJson) {
        return Response.json(
            { message: "El contenido debe enviarse como JSON" },
            { status: 415 },
        );
    }

    if (!limitadores) {
        return Response.json(
            { message: "No se pudo verificar el límite de envíos." },
            { status: 503 },
        );
    }

    const ip = request.headers.get("x-forwarded-for");
    if (!ip) {
        return Response.json(
            { message: "No se pudo verificar el límite de envíos." },
            { status: 503 },
        );
    }

    const secretoLimite = process.env.RATE_LIMIT_SECRET;

    if (!secretoLimite) {
        return Response.json(
            { message: "No se pudo verificar el límite de envíos." },
            { status: 503 },
        );
    }

    try {
        const identificadorIp = createHmac("sha256", secretoLimite)
            .update(ip)
            .digest("hex");

        const resultadoLimite = await limitadores.porIp.limit(identificadorIp);

        if (resultadoLimite.reason === "timeout") {
            return Response.json(
                { message: "No se pudo verificar el límite de envíos." },
                { status: 503 },
            );
        }

        if (!resultadoLimite.success) {
            return Response.json(
                {
                    message:
                        "Hiciste varios intentos. Esperá unos minutos y volvé a intentar.",
                    code: "IP_RATE_LIMIT",
                },
                { status: 429 },
            );
        }
    } catch {
        return Response.json(
            { message: "No se pudo verificar el límite de envíos." },
            { status: 503 },
        );
    }

    if (!request.body) {
        return Response.json(
            { message: "La solicitud debe contener datos" },
            { status: 400 },
        );
    }

    let formData: unknown;

    // ITEM - Leer el JSON y rechazar un cuerpo inválido
    try {
        let bytesRecibidos = 0;
        const bloques: Uint8Array[] = [];
        const lector = request.body.getReader();

        while (true) {
            const { done, value } = await lector.read();

            if (done) break;

            bytesRecibidos += value.byteLength;

            if (bytesRecibidos > MAX_BODY_BYTES) {
                await lector.cancel();

                return Response.json(
                    { message: "El contenido enviado es demasiado grande" },
                    { status: 413 },
                );
            }

            bloques.push(value);
        }

        const contenido = Buffer.concat(bloques).toString("utf8");
        formData = JSON.parse(contenido);
    } catch {
        return Response.json(
            { message: "El cuerpo debe contener JSON válido" },
            { status: 400 },
        );
    }

    const resultadoContacto = contactoSchema.safeParse(formData);
    if (!resultadoContacto.success) {
        const errores = z.flattenError(resultadoContacto.error);
        return Response.json(
            {
                message: "Los datos no son válidos",
                errors: errores,
            },
            { status: 400 },
        );
    }

    if (resultadoContacto.data.gotcha !== "") {
        return Response.json(
            { message: "El formulario fue detectado como spam" },
            { status: 400 },
        );
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    const hostsPermitidos = process.env.TURNSTILE_ALLOWED_HOSTNAMES;

    if (!turnstileSecret || !hostsPermitidos?.trim()) {
        return Response.json(
            { message: "La verificación no está configurada" },
            { status: 500 },
        );
    }

    const listaHostsPermitidos = hostsPermitidos
        .split(",")
        .map((host) => host.trim().toLowerCase())
        .filter(Boolean);

    const tokenValidationTurnstile = resultadoContacto.data.tokenTurnstile;
    const datosTurnstile = new FormData();
    datosTurnstile.append("secret", turnstileSecret);
    datosTurnstile.append("response", tokenValidationTurnstile);

    try {
        const respuestaTurnstile = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                body: datosTurnstile,
                signal: AbortSignal.timeout(10_000),
            },
        );

        if (!respuestaTurnstile.ok) {
            return Response.json(
                { message: "El servicio de verificación no está disponible" },
                { status: 502 },
            );
        }

        const resultadoTurnstile = await respuestaTurnstile.json();

        const validacionTurnstile =
            respuestaTurnstileSchema.safeParse(resultadoTurnstile);

        if (!validacionTurnstile.success) {
            return Response.json(
                {
                    message:
                        "El servicio de verificación devolvió una respuesta inválida",
                },
                { status: 502 },
            );
        }

        if (!validacionTurnstile.data.success) {
            return Response.json(
                { message: "No se pudo verificar el formulario" },
                { status: 400 },
            );
        }

        const hostname = validacionTurnstile.data.hostname?.toLowerCase();

        if (!hostname || !listaHostsPermitidos.includes(hostname)) {
            return Response.json(
                { message: "No se pudo verificar el formulario" },
                { status: 400 },
            );
        }
    } catch {
        return Response.json(
            { message: "No se pudo conectar con el servicio de verificación" },
            { status: 502 },
        );
    }

    const nombre = resultadoContacto.data.nombre;
    const email = resultadoContacto.data.email;
    const mensaje = resultadoContacto.data.mensaje;
    const asunto = resultadoContacto.data.asunto;
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
        return Response.json(
            { message: "El servicio de correo no está configurado" },
            { status: 500 },
        );
    }

    try {
        const resultadoGlobal = await limitadores.global.limit("todos");
        if (resultadoGlobal.reason === "timeout") {
            return Response.json(
                { message: "No se pudo verificar el límite de envíos." },
                { status: 503 },
            );
        }

        if (!resultadoGlobal.success) {
            return Response.json(
                {
                    message: "Se alcanzó el límite de envíos diarios.",
                    code: "DAILY_RATE_LIMIT",
                },
                { status: 429 },
            );
        }
    } catch {
        return Response.json(
            { message: "No se pudo verificar el límite de envíos." },
            { status: 503 },
        );
    }

    const resend = new Resend(apiKey);

    const correo = {
        from: "Portfolio <formulario@contacto.agustinlovagnini.com>",
        to: "agustin.lovagnini.a@gmail.com",
        replyTo: email,
        subject: `Consulta del portfolio: ${asunto}`,
        text: `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}`,
    };

    try {
        const resultadoEnvio = await resend.emails.send(correo, {
            signal: AbortSignal.timeout(10_000),
        });

        if (resultadoEnvio.error) {
            return Response.json(
                {
                    message: "No pudimos confirmar el envío del correo",
                    code: "EMAIL_SEND_UNCONFIRMED",
                },
                { status: 502 },
            );
        }

        return Response.json({
            message: "La solicitud de envío fue aceptada",
        });
    } catch {
        return Response.json(
            {
                message: "No pudimos confirmar el envío del correo",
                code: "EMAIL_SEND_UNCONFIRMED",
            },
            { status: 502 },
        );
    }
}
