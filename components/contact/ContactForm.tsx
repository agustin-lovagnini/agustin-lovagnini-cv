"use client";
import { useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";


export default function ContactForm() {
    const [aviso, setAviso] = useState("");
    const [enviando, setEnviando] = useState(false);
    const { t } = useTranslation("common");

    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        setAviso(t("contact.form.testProcessing"));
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
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error("La solicitud falló");
                }

                return respuesta.json();
            })
            .then(() => {
                setAviso(t("contact.form.testSuccess"));
            })
            .catch((error) => {
                console.log("Error:", error.message);
                setAviso(t("contact.form.testError"));
            })
            .finally(() => {
                setEnviando(false);
            });
    }

    return (
        <form onSubmit={manejarEnvio}>
            <input name="nombre" placeholder={t("contact.form.namePlaceholder")} />
            <input name="email" type="email" placeholder="tu@email.com" />
            <select name="asunto" defaultValue="otra-consulta">
                <option value="oportunidad-laboral">{t("contact.form.subjectJob")}</option>
                <option value="proyecto-freelance">{t("contact.form.subjectFreelance")}</option>
                <option value="otra-consulta">{t("contact.form.subjectOther")}</option>
            </select>
            <textarea name="mensaje" placeholder={t("contact.form.messagePlaceholder")} />
            <button type="submit" disabled={enviando}>{t("contact.form.submit")}</button>
            <p role="status">{aviso}</p>
        </form>
    );
}
