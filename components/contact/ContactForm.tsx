"use client";
import { useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";

type ErroresCampos = {
    nombre?: string[];
    email?: string[];
    asunto?: string[];
    mensaje?: string[];
};

export default function ContactForm() {
    const [aviso, setAviso] = useState("");
    const [erroresCampos, setErroresCampos] = useState<ErroresCampos>({});
    const [enviando, setEnviando] = useState(false);
    const { t } = useTranslation("common");

    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        setErroresCampos({});
        setAviso(t("contact.form.sending"));
        setEnviando(true);

        const datos = new FormData(evento.currentTarget);

        const nombre = datos.get("nombre");
        const email = datos.get("email");
        const asunto = datos.get("asunto");
        const mensaje = datos.get("mensaje");

        fetch("/api/contacto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre,
                email,
                asunto,
                mensaje,
            }),
        })
            .then(async (respuesta) => {
                const contenido = await respuesta.json();

                if (!respuesta.ok) {
                    setErroresCampos(contenido.errors?.fieldErrors ?? {});
                    throw new Error("La solicitud falló");
                }

                return contenido;
            })
            .then(() => {
                setAviso(t("contact.form.sendSuccess"));
            })
            .catch((error) => {
                console.log("Error:", error.message);
                setAviso(t("contact.form.sendError"));
            })
            .finally(() => {
                setEnviando(false);
            });
    }

    return (
        <form onSubmit={manejarEnvio}>
            <input
                type="text"
                name="_gotcha"
                hidden
                tabIndex={-1}
                autoComplete="off"
            />
            <label htmlFor="prueba-nombre">
                {t("contact.form.nameLabel")}
            </label>
            <input
                id="prueba-nombre"
                name="nombre"
                placeholder={t("contact.form.namePlaceholder")}
                aria-invalid={Boolean(erroresCampos.nombre?.[0])}
                aria-describedby={
                    erroresCampos.nombre?.[0] ? "prueba-nombre-error" : undefined
                }
            />
            {erroresCampos.nombre?.[0] && (
                <p id="prueba-nombre-error">{t("contact.form.validation.nombre")}</p>
            )}

            <label htmlFor="prueba-email">
                {t("contact.form.emailLabel")}
            </label>
            <input
                id="prueba-email"
                name="email"
                type="email"
                placeholder="tu@email.com"
                aria-invalid={Boolean(erroresCampos.email?.[0])}
                aria-describedby={
                    erroresCampos.email?.[0] ? "prueba-email-error" : undefined
                }
            />
            {erroresCampos.email?.[0] && (
                <p id="prueba-email-error">{t("contact.form.validation.email")}</p>
            )}

            <label htmlFor="prueba-asunto">
                {t("contact.form.subjectLabel")}
            </label>
            <select
                id="prueba-asunto"
                name="asunto"
                defaultValue="otra-consulta"
                aria-invalid={Boolean(erroresCampos.asunto?.[0])}
                aria-describedby={
                    erroresCampos.asunto?.[0] ? "prueba-asunto-error" : undefined
                }
            >
                <option value="oportunidad-laboral">{t("contact.form.subjectJob")}</option>
                <option value="proyecto-freelance">{t("contact.form.subjectFreelance")}</option>
                <option value="otra-consulta">{t("contact.form.subjectOther")}</option>
            </select>
            {erroresCampos.asunto?.[0] && (
                <p id="prueba-asunto-error">{t("contact.form.validation.asunto")}</p>
            )}

            <label htmlFor="prueba-mensaje">
                {t("contact.form.messageLabel")}
            </label>
            <textarea
                id="prueba-mensaje"
                name="mensaje"
                placeholder={t("contact.form.messagePlaceholder")}
                aria-invalid={Boolean(erroresCampos.mensaje?.[0])}
                aria-describedby={
                    erroresCampos.mensaje?.[0] ? "prueba-mensaje-error" : undefined
                }
            />
            {erroresCampos.mensaje?.[0] && (
                <p id="prueba-mensaje-error">{t("contact.form.validation.mensaje")}</p>
            )}
            <button type="submit" disabled={enviando}>{t("contact.form.submit")}</button>
            <p role="status">{aviso}</p>
        </form>
    );
}
