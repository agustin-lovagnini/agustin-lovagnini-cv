"use client";

import { useId, useState } from "react";
import { certifications } from "../../data/certifications";
import CertificationCard from "./CertificationCard";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CertificationsList() {
    const { t } = useTranslation("common");
    const [isExpanded, setIsExpanded] = useState(false);
    const expandedContentId = useId();

    const academicCertifications = certifications.filter(
        (certification) => certification.institution === "Coderhouse"
    );

    const complementaryCertifications = certifications.filter(
        (certification) => certification.institution === "freeCodeCamp"
    );

    // NOTE - Se muestran cuatro certificaciones desde sm; en móvil se ocultan las dos últimas.
    const initialCertifications = academicCertifications.slice(0, 4);
    // NOTE - Las dos certificaciones solapadas solo se muestran aquí en móvil.
    const remainingCertifications = academicCertifications.slice(2);

    return (
        <div>
            {/* SUBSECTION - Certificaciones de Coderhouse visibles inicialmente */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {initialCertifications.map((certification, index) => (
                    <div
                        key={certification.id}
                        className={index >= 2 ? "hidden sm:block" : ""}
                    >
                        <CertificationCard certification={certification} />
                    </div>
                ))}
            </div>

            {/* SUBSECTION - Certificaciones adicionales desplegables */}
            {/* NOTE - El bloque permanece montado para animar también el cierre; inert desactiva sus enlaces al ocultarlo. */}
            <div
                id={expandedContentId}
                inert={!isExpanded}
                aria-hidden={!isExpanded}
                className={`grid transition-[grid-template-rows] duration-500 ease-in-out motion-reduce:transition-none ${isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="pt-3">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {remainingCertifications.map((certification, index) => (
                                <div
                                    key={certification.id}
                                    className={index < 2 ? "sm:hidden" : ""}
                                >
                                    <CertificationCard certification={certification} />
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <div className="mb-5 w-full rounded-r-lg border-l-2 border-gold bg-surface px-4 py-3">
                                <h3 className="font-heading text-lg font-semibold text-gold-light">
                                    {t("about.education.complementaryTitle")}
                                </h3>
                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    {t("about.education.complementaryDescription")}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {complementaryCertifications.map((certificationComplementary) => (
                                    <CertificationCard
                                        key={certificationComplementary.id}
                                        certification={certificationComplementary}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={() => setIsExpanded((previous) => !previous)}
                aria-expanded={isExpanded}
                aria-controls={expandedContentId}
                className="mx-auto mt-8 flex cursor-pointer items-center gap-2 rounded-lg border border-gold px-4 py-2 text-gold-light focus-visible:outline-2 focus-visible:outline-gold"
            >
                {isExpanded
                    ? t("about.education.showLess")
                    : t("about.education.showMore", { count: certifications.length })}

                {isExpanded
                    ? <ChevronUp aria-hidden="true" size={18} />
                    : <ChevronDown aria-hidden="true" size={18} />}
            </button>
        </div>
    );
}
