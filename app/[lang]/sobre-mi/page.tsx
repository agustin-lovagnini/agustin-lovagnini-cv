import type { Metadata } from "next";
import {
    BriefcaseBusiness,
    Languages,
    MapPin,
    ArrowUpRight,
} from "lucide-react";
import CertificationsList from "../../../components/certifications/CertificationsList";
import Link from "next/link";
import { technologyGroups } from "../../../data/technologyGroups";
import { competencies } from "../../../data/competencies";
import Image from "next/image";
import fotoPerfil from "../../../public/images/img-perfil-agustin.webp";
import { notFound } from "next/navigation";
import { isLocale } from "../../../translations/i18n/resources";
import { createTranslation } from "../../../translations/i18n/createTranslation";
import { Trans } from "react-i18next";

// ITEM - Metadatos de Sobre mí
export async function generateMetadata({
    params,
}: PageProps<"/[lang]/sobre-mi">): Promise<Metadata> {
    const { lang } = await params;

    if (!isLocale(lang)) {
        notFound();
    }

    const translation = createTranslation(lang);

    return {
        title: translation.t("about.metadata.title"),
        description: translation.t("about.metadata.description"),
        alternates: {
            canonical: `/${lang}/sobre-mi`,
            languages: {
                es: "/es/sobre-mi",
                en: "/en/sobre-mi",
            },
        },
        openGraph: {
            title: translation.t("about.metadata.socialTitle"),
            description: translation.t("about.metadata.socialDescription"),
            url: `/${lang}/sobre-mi`,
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
            title: translation.t("about.metadata.socialTitle"),
            description: translation.t("about.metadata.socialDescription"),
            images: [
                {
                    url: "/images/og/og-agustin-lovagnini.jpg",
                    alt: translation.t("siteMetadata.imageAlt"),
                },
            ],
        },
    }
};

export default async function AboutPage({
    params,
}: PageProps<"/[lang]/sobre-mi">) {
    const { lang } = await params;

    if (!isLocale(lang)) {
        notFound();
    }

    const translation = createTranslation(lang);


    return (
        <main className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 pt-8 pb-2 md:px-8 md:py-12">
            {/* SECTION - Introducción de Sobre mí */}
            <header className="text-left">
                <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight after:mt-3 after:block after:h-0.5 after:w-12 after:bg-gold md:text-5xl">
                    <Trans
                        i18n={translation}
                        ns="common"
                        i18nKey="about.heading"
                        components={{
                            highlight: <span className="text-gold" />,
                        }}
                    />
                </h1>
            </header>

            {/* SECTION - Perfil profesional */}
            <section id="sobre-mi" aria-labelledby="sobre-mi-descripcion" className="mx-auto grid w-full grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-10">

                <div className="flex min-w-0 flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <h2
                                id="sobre-mi-descripcion"
                                className="sr-only"
                            >
                                {translation.t("about.profile.title")}
                            </h2>

                            <p className="text-base leading-relaxed text-muted lg:text-lg">
                                <Trans
                                    i18n={translation}
                                    ns="common"
                                    i18nKey="about.profile.description"
                                    components={{
                                        role: <span className="font-bold text-gold-light" />,
                                        strong: <strong className="font-semibold text-gold-light" />,
                                    }}
                                />
                            </p>

                        </div>

                        <p className="text-base leading-relaxed text-muted lg:text-lg">
                            {translation.t("about.personalCard.description")}
                        </p>

                        <blockquote className="rounded-xl border border-outline bg-surface px-4 py-3 text-base italic leading-relaxed text-muted lg:text-lg">
                            &ldquo;{translation.t("about.profile.quote")}&rdquo;
                        </blockquote>

                        <p className="leading-relaxed tracking-wide lg:text-lg">
                            {translation.t("about.profile.locationDescription")}
                        </p>

                        {/* SUBSECTION - Enfoque de desarrollo */}
                        <div className="flex flex-col gap-3">
                            <div>
                                <h3 className="font-bold text-lg">{translation.t("about.approach.title")}</h3>
                            </div>

                            <p className="text-muted text-sm lg:text-lg">{translation.t("about.approach.description")}</p>

                            <p className="text-gold text-sm lg:text-lg font-medium mt-3">{translation.t("about.approach.values")}</p>
                        </div>
                    </div>

                </div>

                {/* SUBSECTION - Identidad personal */}

                <div className="order-first flex min-w-0 flex-col gap-4 md:order-none md:self-start">
                    <div className="flex flex-col items-center gap-3 text-center">

                        <div className="w-full max-w-44 overflow-hidden rounded-xl border border-outline md:max-w-80">
                            <Image
                                src={fotoPerfil}
                                alt={translation.t("about.personalCard.portraitAlt")}
                                sizes="(min-width: 768px) 320px, 176px"
                                className="aspect-square w-full object-cover object-center"
                            />
                        </div>

                        <h3 className="font-heading text-xl font-semibold">
                            Agustín Lovagnini
                        </h3>
                        <p className="text-base font-medium text-gold">
                            Full Stack Developer
                        </p>
                    </div>
                </div>

                <div className="order-last md:col-span-2">
                    <dl className="grid w-full grid-cols-1 gap-4 rounded-xl border border-outline bg-surface p-4 text-sm md:grid-cols-3 lg:text-base">

                        <div>
                            <dt className="flex flex-row gap-1 text-gold font-light leading-tight tracking-wide opacity-95">
                                <MapPin aria-hidden="true" className="size-4 shrink-0 text-gold" />
                                {translation.t("about.profile.locationLabel")}
                            </dt>
                            <dd className="mt-1 text-foreground">{translation.t("about.profile.locationValue")}</dd>
                        </div>

                        <div>
                            <dt className="flex flex-row gap-1 text-gold font-light leading-tight tracking-wide opacity-95">
                                <Languages aria-hidden="true" className="size-4 shrink-0 text-gold" />
                                {translation.t("about.profile.languagesLabel")}
                            </dt>
                            <dd className="mt-1 text-foreground">{translation.t("about.profile.languagesValue")}</dd>
                        </div>

                        <div>
                            <dt className="flex flex-row gap-1 text-gold font-light leading-tight tracking-wide opacity-95">
                                <BriefcaseBusiness aria-hidden="true" className="size-4 shrink-0 text-gold" />
                                {translation.t("about.profile.workModeLabel")}
                            </dt>
                            <dd className="mt-1 text-foreground">{translation.t("about.profile.workModeValue")}</dd>
                        </div>
                    </dl>
                </div>
            </section>

            <hr className="section-divider" />

            {/* SECTION - Tecnologías principales */}
            <section aria-labelledby="tecnologias-principales" className="mx-auto w-full max-w-360">
                <header>
                    <h2
                        id="tecnologias-principales"
                        className="font-heading text-2xl font-bold tracking-tight after:mt-2 after:block after:h-0.5 after:w-12 after:bg-gold md:text-3xl"
                    >
                        {translation.t("about.technologies.title")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                        {translation.t("about.technologies.description")}
                    </p>
                </header>

                {/* SUBSECTION - Tecnologías organizadas por área */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {technologyGroups.map((group) => {
                        const title = translation.t(
                            `about.technologies.groups.${group.id}.title`,
                            { defaultValue: group.title }
                        );

                        const description = translation.t(
                            `about.technologies.groups.${group.id}.description`,
                            { defaultValue: group.description }
                        );
                        return (
                            <article key={group.id} className="flex min-w-0 flex-col gap-3 rounded-xl border border-outline bg-surface p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="font-heading text-lg font-semibold">{title}</h3>
                                    <group.icon size={20} className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
                                </div>
                                <p className="text-sm leading-relaxed text-muted">{description}</p>
                                <ul className="mt-auto flex flex-wrap gap-2 pt-1" aria-label={translation.t("about.technologies.groupLabel", { title })}>
                                    {group.technologies.map((technology) => (
                                        <li key={technology} className="max-w-full break-words rounded border border-outline bg-background px-2 py-1 text-xs font-medium text-gold-light">
                                            {technology === "Autenticación"
                                                ? translation.t("about.technologies.authentication")
                                                : technology}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </section>

            <hr className="section-divider" />

            {/* SECTION - Formación y certificaciones */}
            <section
                aria-labelledby="formacion-y-certificaciones"
                className="mx-auto w-full max-w-360"
            >
                <header className="mb-6">
                    <h2
                        id="formacion-y-certificaciones"
                        className="font-heading text-2xl font-bold tracking-tight after:mt-2 after:block after:h-0.5 after:w-12 after:bg-gold md:text-3xl"
                    >
                        {translation.t("about.education.title")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                        {translation.t("about.education.description")}
                    </p>
                </header>
                {/* SUBSECTION - Certificaciones académicas de Coderhouse */}
                <div className="mb-6">
                    <h3 className="mb-2 font-heading text-lg font-semibold text-gold-light">{translation.t("about.education.academicTitle")}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted">
                        {translation.t("about.education.academicDescription")}
                    </p>
                    <CertificationsList />
                </div>
            </section>

            {/* SECTION - Competencias profesionales */}
            <section aria-labelledby="competencias-profesionales" className="w-full">
                <header>
                    <h2
                        id="competencias-profesionales"
                        className="font-heading text-2xl font-bold tracking-tight after:mt-2 after:block after:h-0.5 after:w-12 after:bg-gold md:text-3xl"
                    >
                        {translation.t("competencies.title")}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                        {translation.t("competencies.description")}
                    </p>
                </header>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {competencies.map((competency) => (
                        <article
                            key={competency.id}
                            className="flex min-w-0 flex-col gap-3 rounded-xl border border-outline bg-surface p-4"
                        >
                            <div className="flex items-start gap-3">
                                <competency.icon size={22} className="mt-0.5 shrink-0 text-gold-light" aria-hidden="true" />
                                <h3 className="font-heading text-lg font-semibold">
                                    {translation.t(`competencies.items.${competency.id}.title`, {
                                        defaultValue: competency.title,
                                    })}
                                </h3>
                            </div>
                            <p className="text-sm leading-relaxed text-muted">
                                {translation.t(`competencies.items.${competency.id}.description`, {
                                    defaultValue: competency.description,
                                })}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <hr className="section-divider" />

            {/* SECTION - Invitación a contactar */}
            <section
                aria-labelledby="llamado-accion"
                className="w-full rounded-xl border border-outline bg-surface p-5 md:p-6"
            >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex min-w-0 flex-col gap-2">
                    
                        <h2
                            id="llamado-accion"
                            className="font-heading text-2xl font-bold leading-tight tracking-tight md:text-3xl"
                        >
                            {translation.t("about.contactInvitation.title")}
                        </h2>

                        <p className="text-sm leading-relaxed text-muted">
                            {translation.t("about.contactInvitation.description")}
                        </p>
                    </div>
                    <Link
                        href={`/${lang}/contacto`}
                        className="action-button action-primary w-full md:w-auto"
                    >
                        <span>{translation.t("about.contactInvitation.button")}</span>
                        <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                    </Link>
                </div>
            </section>

        </main>
    );
}
