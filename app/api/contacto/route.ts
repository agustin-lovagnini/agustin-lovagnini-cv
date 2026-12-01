export async function POST(request: Request) {
    let formData: unknown;

    try {
        formData = await request.json();
    } catch {
        return Response.json(
            { message: "El cuerpo debe contener JSON válido" },
            { status: 400 }
        );
    }

    if (
        typeof formData !== "object" ||
        formData === null ||
        Array.isArray(formData)
    ) {
        return Response.json(
            { message: "Los datos deben ser un objeto JSON" },
            { status: 400 }
        );
    }

    if (!("nombre" in formData) || typeof formData.nombre !== "string") {
        return Response.json(
            { message: "El nombre es obligatorio y debe ser texto" },
            { status: 400 }
        );
    }

    const nombre = formData.nombre.trim();

    if (nombre.length === 0 || nombre.length > 100) {
        return Response.json(
            { message: "El nombre debe tener entre 1 y 100 caracteres" },
            { status: 400 }
        );
    }

    return Response.json({
        message: "Datos recibidos para la prueba",
        data: formData,
    });
}
