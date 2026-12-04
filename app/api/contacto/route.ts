import * as z from "zod";
import { Resend } from "resend";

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
});

export async function POST(request: Request) {
    let formData: unknown;

    // ITEM - Leer el JSON y rechazar un cuerpo inválido
    try {
        formData = await request.json();
    } catch {
        return Response.json(
            { message: "El cuerpo debe contener JSON válido" },
            { status: 400 },
        );
    }

    const resultadoContacto = contactoSchema.safeParse(formData);
    if (!resultadoContacto.success) {
        const errores = z.flattenError(resultadoContacto.error);
        console.log(errores);
        return Response.json(
            {
                message: "Los datos no son válidos",
                errors: errores,
            },
            { status: 400 },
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

    const resend = new Resend(apiKey);

    const correo = {
        from: "Portfolio <formulario@contacto.agustinlovagnini.com>",
        to: "agustin.lovagnini.a@gmail.com",
        replyTo: email,
        subject: `Consulta del portfolio: ${asunto}`,
        text: `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}`,
    };

    try {
        const resultadoEnvio = await resend.emails.send(correo);

        if (resultadoEnvio.error) {
            return Response.json(
                { message: "No se pudo enviar el correo" },
                { status: 502 },
            );
        }

        return Response.json({
            message: "La solicitud de envío fue aceptada",
        });
    } catch {
        return Response.json(
            { message: "No se pudo conectar con el servicio de correo" },
            { status: 502 },
        );
    }
}
