
import type { Metadata } from "next";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { notFound } from "next/navigation";
import { isLocale } from "../../../translations/i18n/resources";
import { createTranslation } from "../../../translations/i18n/createTranslation";
import { Trans } from "react-i18next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "../../../components/contact/ContactForm";

// ITEM - Metadatos de Contacto
export async function generateMetadata({
    params,
}: PageProps<"/[lang]/contacto">): Promise<Metadata> {
    const { lang } = await params;

    if (!isLocale(lang)) {
        notFound();
    }

    const translation = createTranslation(lang);

    return {
        title: translation.t("contact.metadata.title"),
        description: translation.t("contact.metadata.description"),
        alternates: {
            canonical: `/${lang}/contacto`,
            languages: {
                es: "/es/contacto",
                en: "/en/contacto",
            },
        },
        openGraph: {
            title: translation.t("contact.metadata.socialTitle"),
            description: translation.t("contact.metadata.socialDescription"),
            url: `/${lang}/contacto`,
            siteName: translation.t("siteMetadata.siteName"),
            locale: lang === "es" ? "es_AR" : "en_US",
            type: "website",
            images: [
                {
                    url: "/images/og/og-agustin-lovagnini.jpg",
                    width: 1200,
                    height: 630,
                    alt: translation.t("siteMetadata.imageAlt"),
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: translation.t("contact.metadata.socialTitle"),
            description: translation.t("contact.metadata.socialDescription"),
            images: [
                {
                    url: "/images/og/og-agustin-lovagnini.jpg",
                    alt: translation.t("siteMetadata.imageAlt"),
                },
            ],
        },
    };
}

export default async function ContactPage({
    params,
}: PageProps<"/[lang]/contacto">) {
    const { lang } = await params;

    if (!isLocale(lang)) {
        notFound();
    }

    const translation = createTranslation(lang);

    return (
        <main className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 pt-8 pb-2 md:px-8 md:py-12">
            <header className="flex flex-col items-start gap-5 md:gap-6">
                <div className="flex flex-col items-start gap-2">

                    <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold md:text-5xl">
                        <Trans
                            i18n={translation}
                            ns="common"
                            i18nKey="contact.heading"
                            components={{
                                highlight: <span className="block text-gold" />,
                            }}
                        />
                    </h1>
                </div>

                <p className="max-w-3xl text-base leading-relaxed text-muted md:text-lg">
                    {translation.t("contact.description")}
                </p>
            </header>

            {/* SUBSECTION - Contenedor: una columna en móvil y dos en pantallas grandes */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[3fr_2fr]">
                {/* SECTION - Formulario de contacto */}
                <section className="min-w-0 rounded-xl border border-outline bg-surface p-5 md:p-6" aria-labelledby="formulario-contacto">
                    <h2 id="formulario-contacto" className="font-heading text-xl font-bold tracking-tight md:text-2xl">{translation.t("contact.form.title")}</h2>
                    <form action="https://formspree.io/f/mnppeqkb"
                        method="POST" className="mt-5 flex flex-col gap-5">
                        <input
                            type="text"
                            name="_gotcha"
                            className="hidden"
                            tabIndex={-1}
                            autoComplete="off"
                        />
                        <div className="flex flex-col gap-2">
                            <label htmlFor="nombre">{translation.t("contact.form.nameLabel")}</label>

                            <input
                                id="nombre"
                                name="nombre"
                                type="text"
                                maxLength={100}
                                placeholder={translation.t("contact.form.namePlaceholder")}
                                required
                                className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email">{translation.t("contact.form.emailLabel")}</label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                maxLength={254}
                                autoComplete="email"
                                placeholder="tu@email.com"
                                required
                                className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"

                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="asunto">{translation.t("contact.form.subjectLabel")}</label>

                            <select id="asunto" name="asunto" defaultValue="" required className="w-full rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                                <option value="" disabled>
                                    {translation.t("contact.form.subjectPlaceholder")}
                                </option>
                                <option value="oportunidad-laboral" className="bg-surface text-gold-light">
                                    {translation.t("contact.form.subjectJob")}
                                </option>
                                <option value="proyecto-freelance" className="bg-surface text-gold-light">
                                    {translation.t("contact.form.subjectFreelance")}
                                </option>
                                <option value="otra-consulta" className="bg-surface text-gold-light">
                                    {translation.t("contact.form.subjectOther")}
                                </option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="mensaje">{translation.t("contact.form.messageLabel")}</label>

                            <textarea
                                id="mensaje"
                                name="mensaje"
                                rows={6}
                                maxLength={5000}
                                placeholder={translation.t("contact.form.messagePlaceholder")}
                                required
                                className="w-full resize-y rounded-lg border border-subtle bg-background px-4 py-3 text-foreground placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            />
                        </div>
                        <button type="submit" className="action-button action-primary cursor-pointer">
                            {translation.t("contact.form.submit")}
                        </button>
                        <p className="border-t border-outline pt-4 text-left text-sm leading-relaxed text-muted">
                            <Trans
                                i18n={translation}
                                ns="common"
                                i18nKey="contact.form.privacy"
                                components={{
                                    formspree: (
                                        <a
                                            href="https://formspree.io/legal/privacy-policy/"
                                            className="text-gold-light underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                                        />
                                    ),
                                    linkedin: (
                                        <a
                                            href="https://www.linkedin.com/in/agustinlovagnini"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={translation.t("contact.form.linkedinLabel")}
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
                    <ContactForm />

                </section>

                {/* SUBSECTION - Columna de tarjetas apiladas con separación */}
                <div className="flex flex-col gap-4">
                    {/* SECTION - Disponibilidad actual */}
                    <section className="min-w-0 rounded-xl border border-outline bg-surface p-5 md:p-6" aria-labelledby="disponibilidad-actual">
                        <h2
                            id="disponibilidad-actual"
                            className="sr-only"
                        >
                            {translation.t("contact.availability.heading")}
                        </h2>

                        <p className="font-heading text-xl font-bold tracking-tight after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold md:text-2xl">
                            {translation.t("contact.availability.title")}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                            {translation.t("contact.availability.description")}
                        </p>
                    </section>

                    {/* SECTION - Canales de contacto */}
                    <section className="min-w-0 rounded-xl border border-outline bg-surface p-5 md:p-6" aria-labelledby="canales-de-contacto">
                        <h2
                            id="canales-de-contacto"
                            className="font-heading text-xl font-bold tracking-tight after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold md:text-2xl"
                        >
                            {translation.t("contact.channels.heading")}
                        </h2>

                        <div className="mt-4 flex flex-col gap-3">
                            <a
                                href="mailto:agustin.lovagnini.a@gmail.com"
                                className="flex min-h-12 min-w-0 items-center gap-3 rounded-md py-2 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                                <FaEnvelope
                                    size={22}
                                    aria-hidden="true"
                                    className="shrink-0 text-gold-light"
                                />
                                <span className="min-w-0">
                                    <span className="block text-xs lg:text-sm text-gold-light">
                                        {translation.t("contact.channels.email")}
                                    </span>
                                    <span className="block break-words text-sm">
                                        agustin.lovagnini.a@gmail.com
                                    </span>
                                </span>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/agustinlovagnini"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-12 min-w-0 items-center gap-3 rounded-md py-2 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                                <FaLinkedin
                                    size={22}
                                    aria-hidden="true"
                                    className="shrink-0 text-gold-light"
                                />
                                <span>
                                    <span className="block text-xs text-muted">
                                        {translation.t("contact.channels.linkedin")}
                                    </span>
                                    <span className="block text-sm lg:text-base">
                                        LinkedIn
                                    </span>
                                </span>
                            </a>

                            <a
                                href="https://github.com/agustin-lovagnini"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-12 min-w-0 items-center gap-3 rounded-md py-2 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                                <FaGithub
                                    size={22}
                                    aria-hidden="true"
                                    className="shrink-0 text-gold-light"
                                />
                                <span>
                                    <span className="block text-xs lg:text-sm text-gold-light">
                                        {translation.t("contact.channels.github")}
                                    </span>
                                    <span className="block text-sm lg:text-base">
                                        GitHub
                                    </span>
                                </span>
                            </a>
                        </div>
                    </section>

                    {/* SECTION - Forma de trabajar */}
                    <section className="min-w-0 rounded-xl border border-outline bg-surface p-5 md:p-6" aria-labelledby="garantia-del-contrato">
                        <h2
                            id="garantia-del-contrato"
                            className="font-heading text-xl font-bold tracking-tight after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold md:text-2xl"
                        >
                            {translation.t("contact.workStyle.heading")}
                        </h2>

                        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                            {translation.t("contact.workStyle.description")}
                        </p>
                    </section>
                </div>
            </div>

            {/* SECTION - Invitación a conocer los proyectos */}
            <section
                aria-labelledby="contacto-proyectos"
                className="w-full rounded-xl border border-outline bg-surface p-5 md:p-6"
            >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="min-w-0">
                        <h2
                            id="contacto-proyectos"
                            className="font-heading text-2xl font-bold tracking-tight md:text-3xl"
                        >
                            {translation.t("contact.projectsCta.title")}
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                            {translation.t("contact.projectsCta.description")}
                        </p>
                    </div>

                    <Link
                        href={`/${lang}/proyectos`}
                        className="action-button action-primary w-full shrink-0 md:w-auto"
                    >
                        {translation.t("contact.projectsCta.button")}
                        <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
                    </Link>
                </div>
            </section>
        </main>
    );
}
