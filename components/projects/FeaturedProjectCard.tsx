import type { Project } from "../../data/projects";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Locale } from "../../translations/i18n/resources";
import { createTranslation } from "../../translations/i18n/createTranslation";

interface FeaturedProjectCardProps {
    project: Project;
    compact?: boolean;
    locale: Locale;
}

export default function FeaturedProjectCard({
    project,
    compact = false,
    locale,
}: FeaturedProjectCardProps) {
    const translation = createTranslation(locale);

    const title = translation.t(`projects.${project.id}.title`, {
        defaultValue: project.title,
    });

    const description = translation.t(`projects.${project.id}.description`, {
        defaultValue: project.description,
    });

    return (
        <article
            className={`relative grid grid-cols-1 rounded-xl border bg-outline ${compact
                ? "grid-rows-[auto_1fr] overflow-hidden border-transparent"
                : "group items-center gap-6 border-gold/30 p-4 md:p-6 lg:grid-cols-2 lg:gap-10"
                }`}
        >
            <div
                className={`flex min-w-0 flex-col items-start gap-3 ${compact ? "h-full p-4 lg:gap-1 lg:p-2" : ""
                    }`}
            >

                <h3
                    className={`font-heading font-bold leading-tight tracking-tight ${compact ? "text-xl lg:text-lg" : "text-2xl md:text-3xl"
                        }`}
                >
                    {title}
                </h3>

                {!compact && (
                    <time
                        dateTime={project.date}
                        className="text-sm font-semibold text-gold"
                    >
                        {project.date.slice(0, 4)}
                    </time>
                )}

                <p
                    className={`leading-relaxed text-muted ${compact ? "text-base lg:text-sm lg:leading-5" : "text-base lg:text-lg"
                        }`}
                >
                    {description}
                </p>

                {!compact && (
                    <ul className="flex flex-wrap gap-2 pt-1" aria-label={translation.t("projectCard.technologiesLabel", { title })}>
                        {project.technologies.map((technology) => (
                            <li key={technology} className="rounded-md border border-outline bg-surface px-2.5 py-1 text-xs font-medium text-gold-light">
                                {technology}
                            </li>
                        ))}
                    </ul>
                )}

                <div
                    className={`flex gap-3 ${compact
                        ? "mt-auto w-full flex-col pt-3 lg:flex-row lg:flex-wrap lg:pt-1"
                        : "mt-3 flex-wrap items-center"
                        }`}
                >
                    <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`action-button action-primary after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold ${compact ? "w-full lg:w-auto" : ""
                            }`}
                        aria-label={translation.t("projectCard.demoLabel", { title })}
                    >
                        {translation.t("projectCard.viewProject")}
                        <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                    </a>
                    <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                            compact
                                ? "action-button relative z-20 w-full border-muted bg-background text-foreground hover:border-gold hover:text-gold-light lg:w-auto"
                                : "action-button relative z-20 gap-2 border-muted bg-background text-foreground hover:border-gold hover:text-gold-light"
                        }
                        aria-label={translation.t("projectCard.repositoryLabel", { title })}
                    >
                        <FaGithub size={22} aria-hidden="true" />
                        <span>GitHub</span>
                    </a>
                </div>
            </div>
            <div
                className={
                    compact
                        ? "-order-1 w-full overflow-hidden"
                        : "-order-1 aspect-[600/233] w-full overflow-hidden rounded-lg border border-outline lg:group-[:nth-of-type(even)]:order-1"
                }
            >
                <Image
                    src={project.image}
                    alt={translation.t("projectCard.previewAlt", { title })}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    sizes={
                        compact
                            ? "(min-width: 1440px) 443px, (min-width: 1024px) calc(33.333vw - 37.333px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
                            : "(min-width: 1440px) 668px, (min-width: 1024px) calc(50vw - 52px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
                    }
                    className={compact ? "block h-auto w-full lg:h-24 lg:object-cover lg:object-top" : "block h-full w-full object-cover"}
                />
            </div>
        </article>
    );
}
