import * as z from "zod";

const nombreSchema = z.string().trim().min(1).max(100);
const contactoSchema = z.object({
    nombre: nombreSchema,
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

    // ITEM - Exigir un objeto que no sea null ni un array
    if (
        typeof formData !== "object" ||
        formData === null ||
        Array.isArray(formData)
    ) {
        return Response.json(
            { message: "Los datos deben ser un objeto JSON" },
            { status: 400 },
        );
    }

    // ITEM - Validar el nombre usando Zod
    const resultadoNombre = contactoSchema.safeParse(formData);
    if (!resultadoNombre.success) {
        return Response.json(
            { message: "El nombre no es válido" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar la longitud del nombre sin espacios exteriores
    const nombre = resultadoNombre.data.nombre;

    if (nombre.length === 0 || nombre.length > 100) {
        return Response.json(
            { message: "El nombre debe tener entre 1 y 100 caracteres" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar que el correo exista y sea texto
    if (!("email" in formData) || typeof formData.email !== "string") {
        return Response.json(
            { message: "El correo es obligatorio y debe ser texto" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar la longitud del correo sin espacios exteriores
    const email = formData.email.trim();

    if (email.length === 0 || email.length > 254) {
        return Response.json(
            { message: "El correo debe tener entre 1 y 254 caracteres" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar el formato básico del correo
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        return Response.json(
            { message: "El correo no tiene un formato válido" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar que el asunto exista y sea texto
    if (!("asunto" in formData) || typeof formData.asunto !== "string") {
        return Response.json(
            { message: "El asunto es obligatorio y debe ser texto" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar que el asunto sea una opción permitida
    const asuntosPermitidos = [
        "oportunidad-laboral",
        "proyecto-freelance",
        "otra-consulta",
    ];

    if (!asuntosPermitidos.includes(formData.asunto)) {
        return Response.json(
            { message: "El asunto no es válido" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar que el mensaje exista y sea texto
    if (!("mensaje" in formData) || typeof formData.mensaje !== "string") {
        return Response.json(
            { message: "El mensaje es obligatorio y debe ser texto" },
            { status: 400 },
        );
    }

    // ITEM - Comprobar la longitud del mensaje sin espacios exteriores
    const mensaje = formData.mensaje.trim();

    if (mensaje.length === 0 || mensaje.length > 5000) {
        return Response.json(
            { message: "El mensaje debe tener entre 1 y 5000 caracteres" },
            { status: 400 },
        );
    }

    return Response.json({
        message: "Datos recibidos para la prueba",
        data: { nombre, email, asunto: formData.asunto, mensaje },
    });
}
