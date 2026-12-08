"use client";
import { useState, type SubmitEvent, useRef } from "react";
import { Trans, useTranslation } from "react-i18next";
import Script from "next/script";

type ErroresCampos = {
    nombre?: string[];
    email?: string[];
    asunto?: string[];
    mensaje?: string[];
};

declare global {
    interface Window {
        turnstile?: Turnstile;
    }
}

type Turnstile = {
    render: (contenedor: HTMLElement, opciones: { sitekey: string }) => string;
    reset: (widgetId: string) => void;
};


export default function ContactForm() {
    const [aviso, setAviso] = useState("");
    const [tipoAviso, setTipoAviso] = useState<"neutral" | "exito" | "error">("neutral");
    const [erroresCampos, setErroresCampos] = useState<ErroresCampos>({});
    const [enviando, setEnviando] = useState(false);
    const { t } = useTranslation("common");
    const contenedorTurnstile = useRef<HTMLDivElement>(null);
    const widgetIdTurnstile = useRef<string | null>(null);
    const [errorTurnstile, setErrorTurnstile] = useState(false);

    function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        setErroresCampos({});
        setAviso(t("contact.form.sending"));
        setTipoAviso("neutral");
        setEnviando(true);

        const datos = new FormData(evento.currentTarget);



        const gotcha = datos.get("_gotcha");
        const tokenTurnstile = datos.get("cf-turnstile-response");
        const nombre = datos.get("nombre");
        const email = datos.get("email");
        const asunto = datos.get("asunto");
        const mensaje = datos.get("mensaje");

        fetch("/api/contacto", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                gotcha,
                nombre,
                email,
                asunto,
                mensaje,
                tokenTurnstile,
            }),
        })
            .then(async (respuesta) => {
                const contenido = await respuesta.json().catch(() => null);

                if (contenido === null) {
                    if (respuesta.status >= 500) {
                        throw new Error("EMAIL_SEND_UNCONFIRMED");
                    }

                    throw new Error("La respuesta no contiene JSON válido");
                }

                if (respuesta.status === 429) {
                    if (contenido.code === "DAILY_RATE_LIMIT") {
                        throw new Error("DAILY_RATE_LIMIT");
                    }

                    throw new Error("RATE_LIMIT");
                }

                if (contenido.code === "EMAIL_SEND_UNCONFIRMED") {
                    throw new Error("EMAIL_SEND_UNCONFIRMED");
                }

                if (respuesta.status >= 500) {
                    throw new Error("SERVICE_UNAVAILABLE");
                }

                if (!respuesta.ok) {
                    setErroresCampos(contenido.errors?.fieldErrors ?? {});
                    throw new Error("La solicitud falló");
                }

                return contenido;
            })
            .then(() => {
                setTipoAviso("exito");
                setAviso(t("contact.form.sendSuccess"));
            })
            .catch((error) => {
                setTipoAviso("error");
                if (error.message === "DAILY_RATE_LIMIT") {
                    setAviso(t("contact.form.dailyRateLimitError"));
                } else if (error.message === "RATE_LIMIT") {
                    setAviso(t("contact.form.rateLimitError"));
                } else if (error.message === "EMAIL_SEND_UNCONFIRMED") {
                    setAviso(t("contact.form.sendUnconfirmed"));
                } else if (error.message === "SERVICE_UNAVAILABLE") {
                    setAviso(t("contact.form.serviceUnavailable"));
                } else {
                    setAviso(t("contact.form.sendError"));
                }
            })
            .finally(() => {
                setEnviando(false);
                if (window.turnstile && widgetIdTurnstile.current) {
                    window.turnstile.reset(widgetIdTurnstile.current);
                }
            });
    }

    function crearWidgetTurnstile() {
        if (widgetIdTurnstile.current) {
            return;
        }

        const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

        if (!contenedorTurnstile.current) {
            return;
        }
        if (!window.turnstile) {
            console.error("Turnstile no está disponible en el objeto window.");
            return;
        }

        if (!siteKey) {
            console.error("La clave del sitio Turnstile no está configurada.");
            return;
        }

        widgetIdTurnstile.current = window.turnstile.render(contenedorTurnstile.current, { sitekey: siteKey });
    }

    return (
        <form
            onSubmit={manejarEnvio}
            className="mt-5 flex flex-col gap-5"
        >
            <Script onError={() => setErrorTurnstile(true)} onReady={crearWidgetTurnstile} src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" />
            <input
                type="text"
                name="_gotcha"
                hidden
                tabIndex={-1}
                autoComplete="off"
            />
            <div className="flex flex-col gap-2">
                <label htmlFor="prueba-nombre">
                    {t("contact.form.nameLabel")}
                </label>
                <input
                    type="text"
                    maxLength={100}
                    required
                    className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    id="prueba-nombre"
                    name="nombre"
                    placeholder={t("contact.form.namePlaceholder")}
                    aria-invalid={Boolean(erroresCampos.nombre?.[0])}
                    aria-describedby={
                        erroresCampos.nombre?.[0]
                            ? "prueba-nombre-ayuda prueba-nombre-error"
                            : "prueba-nombre-ayuda"
                    }
                />
                <p id="prueba-nombre-ayuda" className="text-sm text-muted">
                    {t("contact.form.maxLengthHint", { max: 100 })}
                </p>

                {erroresCampos.nombre?.[0] && (
                    <p id="prueba-nombre-error">
                        {t("contact.form.validation.nombre")}
                    </p>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="prueba-email">
                    {t("contact.form.emailLabel")}
                </label>
                <input
                    maxLength={254}
                    autoComplete="email"
                    required
                    className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    id="prueba-email"
                    name="email"
                    type="email"
                    placeholder="tu@email.com"
                    aria-invalid={Boolean(erroresCampos.email?.[0])}
                    aria-describedby={
                        erroresCampos.email?.[0]
                            ? "prueba-email-ayuda prueba-email-error"
                            : "prueba-email-ayuda"
                    }
                />
                <p id="prueba-email-ayuda" className="text-sm text-muted">
                    {t("contact.form.maxLengthHint", { max: 254 })}
                </p>

                {erroresCampos.email?.[0] && (
                    <p id="prueba-email-error">
                        {t("contact.form.validation.email")}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="prueba-asunto">
                    {t("contact.form.subjectLabel")}
                </label>
                <select
                    required
                    className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    id="prueba-asunto"
                    name="asunto"
                    defaultValue=""
                    aria-invalid={Boolean(erroresCampos.asunto?.[0])}
                    aria-describedby={
                        erroresCampos.asunto?.[0] ? "prueba-asunto-error" : undefined
                    }
                >
                    <option value="" disabled>{t("contact.form.subjectPlaceholder")}</option>
                    <option value="oportunidad-laboral">{t("contact.form.subjectJob")}</option>
                    <option value="proyecto-freelance">{t("contact.form.subjectFreelance")}</option>
                    <option value="otra-consulta">{t("contact.form.subjectOther")}</option>
                </select>
                {erroresCampos.asunto?.[0] && (
                    <p id="prueba-asunto-error">
                        {t("contact.form.validation.asunto")}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="prueba-mensaje">
                    {t("contact.form.messageLabel")}
                </label>
                <textarea
                    maxLength={5000}
                    rows={6}
                    required
                    className="min-h-40 w-full resize-y rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    id="prueba-mensaje"
                    name="mensaje"
                    placeholder={t("contact.form.messagePlaceholder")}
                    aria-invalid={Boolean(erroresCampos.mensaje?.[0])}
                    aria-describedby={
                        erroresCampos.mensaje?.[0]
                            ? "prueba-mensaje-ayuda prueba-mensaje-error"
                            : "prueba-mensaje-ayuda"
                    }
                />
                <p id="prueba-mensaje-ayuda" className="text-sm text-muted">
                    {t("contact.form.maxLengthHint", { max: 5000 })}
                </p>

                {erroresCampos.mensaje?.[0] && (
                    <p id="prueba-mensaje-error">
                        {t("contact.form.validation.mensaje")}
                    </p>
                )}
            </div>

            <div
                ref={contenedorTurnstile}
            />
            {errorTurnstile && (
                <p>{t("contact.form.turnstileLoadError")}</p>
            )}

            <button
                type="submit"
                disabled={enviando || errorTurnstile}
                className="action-button action-primary w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
                {enviando
                    ? t("contact.form.sending")
                    : t("contact.form.submit")}
            </button>
            <p
                role="status"
                className={`text-sm leading-relaxed ${tipoAviso === "exito"
                    ? "text-green-400"
                    : tipoAviso === "error"
                        ? "text-red-400"
                        : "text-gold-light"
                    }`}
            >
                {aviso}
            </p>
            <p className="border-t border-outline pt-4 text-sm leading-relaxed text-muted">
                <Trans
                    ns="common"
                    i18nKey="contact.form.privacyBackend"
                    components={{
                        linkedin: (
                            <a
                                href="https://www.linkedin.com/in/agustinlovagnini"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t("contact.form.linkedinLabel")}
                                className="text-gold-light underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            />
                        ),
                        email: (
                            <a
                                href="mailto:agustin.lovagnini.a@gmail.com"
                                className="break-words text-gold-light underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            />
                        ),
                    }}
                />
            </p>
        </form>
    );
}
