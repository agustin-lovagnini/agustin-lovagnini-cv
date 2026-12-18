"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "../../../data/projects";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import AutoScroll from "embla-carousel-auto-scroll";
import { useTranslation } from "react-i18next";

interface ProjectMarqueeProps {
    projects: Project[];
}

export default function ProjectMarquee({
    projects,
}: ProjectMarqueeProps) {
    const marqueeRef = useRef<HTMLDivElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const { t } = useTranslation("common");

    // NOTE - Evita que salir con el mouse anule la pausa manual.
    const manuallyPausedRef = useRef(false);


    // SUBSECTION - Carrusel compartido para móvil, tablet y escritorio
    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            loop: true,
            align: "start",
        },
        [
            AutoScroll({
                speed: 1,
                startDelay: 1000,
                stopOnInteraction: true,
                stopOnMouseEnter: true,
                stopOnFocusIn: true,
                breakpoints: {
                    "(prefers-reduced-motion: reduce)": {
                        active: false,
                    },
                },
            }),
        ]
    );

    // NOTE - Sincroniza el botón con el estado real del movimiento automático.
    useEffect(() => {
        if (!emblaApi) return;

        function updatePlayingState() {
            queueMicrotask(() => {
                const autoScroll = emblaApi?.plugins()?.autoScroll;
                setIsPlaying(autoScroll?.isPlaying() ?? false);
            });
        }

        // NOTE - Embla reinicia el complemento al cambiar de tamaño; conserva la pausa elegida.
        function restorePauseAfterReInit() {
            if (manuallyPausedRef.current) {
                emblaApi?.plugins()?.autoScroll?.stop();
            }
            updatePlayingState();
        }

        updatePlayingState();

        emblaApi.on("autoScroll:play", updatePlayingState);
        emblaApi.on("autoScroll:stop", updatePlayingState);
        emblaApi.on("reInit", restorePauseAfterReInit);

        return () => {
            emblaApi.off("autoScroll:play", updatePlayingState);
            emblaApi.off("autoScroll:stop", updatePlayingState);
            emblaApi.off("reInit", restorePauseAfterReInit);
        };
    }, [emblaApi]);

    // NOTE - Reanuda después de arrastrar, respetando pausa, foco y movimiento reducido.
    useEffect(() => {
        if (!emblaApi) return;

        function resumeAfterDrag() {
            if (manuallyPausedRef.current) return;

            if (
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) return;

            const marquee = marqueeRef.current;

            if (marquee?.matches(":focus-within")) return;

            if (
                window.matchMedia("(hover: hover)").matches &&
                marquee?.matches(":hover")
            ) return;

            emblaApi?.plugins()?.autoScroll?.play(3000);
        }

        emblaApi.on("pointerUp", resumeAfterDrag);

        return () => {
            emblaApi.off("pointerUp", resumeAfterDrag);
        };
    }, [emblaApi]);

    // NOTE - Conserva la referencia al contenedor y lo conecta con Embla.
    const setMarqueeRef = useCallback(
        (node: HTMLDivElement | null) => {
            marqueeRef.current = node;
            emblaRef(node);
        },
        [emblaRef]
    );

    function toggleAutoScroll() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const autoScroll = emblaApi?.plugins()?.autoScroll;

        if (!autoScroll) return;

        if (autoScroll.isPlaying()) {
            manuallyPausedRef.current = true;
            autoScroll.stop();
        } else {
            manuallyPausedRef.current = false;
            autoScroll.play(0);
        }
    }

    function resumeAfterMouseLeave() {
        if (manuallyPausedRef.current) return;

        const canAutoScroll = window.matchMedia(
            "(prefers-reduced-motion: no-preference)"
        ).matches;

        if (!canAutoScroll) return;

        if (marqueeRef.current?.matches(":focus-within")) return;

        emblaApi?.plugins()?.autoScroll?.play(0);
    }

    return (
        <div>
            <div
                // NOTE - Conecta el contenedor con nuestra referencia y con Embla.
                ref={setMarqueeRef}
                // NOTE - Intenta reanudar al salir el mouse, respetando la pausa manual.
                onMouseLeave={resumeAfterMouseLeave}
                className="project-marquee overflow-hidden py-3"
            >
                <ul className="project-marquee-list flex gap-4 pr-4">
                    {projects.map((project) => {
                        const title = t(`projects.${project.id}.title`, {
                            defaultValue: project.title,
                        });

                        return (
                            <li
                                key={project.id}
                                className="w-72 shrink-0"
                            >
                                <article className="relative flex h-full flex-col rounded-xl border border-gold/30 bg-surface p-3">
                                    {/* NOTE - Extiende la demo a toda la tarjeta; el botón conserva el acceso por teclado. */}
                                    <a
                                        href={project.demoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="absolute inset-0 z-10 rounded-xl"
                                        tabIndex={-1}
                                        aria-hidden="true"
                                    />
                                    <div className="mb-3 aspect-[600/233] overflow-hidden rounded-lg border border-outline">
                                        <Image
                                            src={project.image}
                                            alt={t("projectCard.previewAlt", { title })}
                                            width={project.imageWidth}
                                            height={project.imageHeight}
                                            sizes="246px"
                                            className="block h-full w-full object-cover"
                                        />
                                    </div>


                                    <h3 className="font-heading text-xl font-semibold">
                                        {title}
                                    </h3>

                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                                        {t(`projects.${project.id}.description`, {
                                            defaultValue: project.description,
                                        })}
                                    </p>

                                    <div className="mt-4 flex flex-wrap items-center gap-2">
                                        <a
                                            href={project.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="action-button action-primary relative z-20 px-3 text-sm lg:text-sm"
                                            aria-label={t("projectCard.viewPageLabel", { title })}
                                        >
                                            {t("projectCard.viewPage")}
                                            <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                                        </a>
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="action-button relative z-20 border-muted bg-background px-3 text-sm text-foreground hover:border-gold hover:text-gold-light lg:text-sm"
                                            aria-label={t("projectCard.repositoryLabel", { title })}
                                        >
                                            <FaGithub size={22} aria-hidden="true" />
                                            <span>GitHub</span>
                                        </a>
                                    </div>
                                </article>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* SUBSECTION - Controles del carrusel */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    aria-label={t("projectMarquee.previous")}
                    onClick={() => {

                        const autoScroll = emblaApi?.plugins()?.autoScroll;

                        autoScroll?.stop();
                        emblaApi?.scrollPrev(
                            window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        );
                        if (
                            !manuallyPausedRef.current &&
                            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ) {
                            autoScroll?.play(3000);
                        }
                    }}
                    className="action-button action-secondary"
                >
                    <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <button
                    type="button"
                    aria-label={t("projectMarquee.next")}
                    onClick={() => {
                        const autoScroll = emblaApi?.plugins()?.autoScroll;

                        autoScroll?.stop();
                        emblaApi?.scrollNext(
                            window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        );
                        if (
                            !manuallyPausedRef.current &&
                            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ) {
                            autoScroll?.play(3000);
                        }
                    }}
                    className="action-button action-secondary"
                >
                    <ChevronRight size={20} aria-hidden="true" />
                </button>

                <button
                    type="button"
                    onClick={toggleAutoScroll}
                    className="action-button action-secondary ml-auto cursor-pointer motion-reduce:hidden"
                    aria-label={
                        isPlaying
                            ? t("projectMarquee.pauseLabel")
                            : t("projectMarquee.resumeLabel")
                    }
                >
                    {isPlaying ? t("projectMarquee.pause") : t("projectMarquee.resume")}
                </button>
            </div>
        </div>
    );
}
