"use client";

import React, { useState, useEffect } from "react";
import researchData from "@/data/research.json";
import {
  FileText,
  Award,
  ExternalLink,
  Download,
  ZoomIn,
  X,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxState {
  src: string;
  alt: string;
  caption: string;
}

export const ResearchSection: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const { patent, paper } = researchData;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      }
    };
    if (lightbox) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  return (
    <section
      id="research"
      className="py-24 border-t border-card-border/40 font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <h2 className="font-sora text-2xl md:text-3xl font-extrabold tracking-tight text-text-primary mb-3">
            Research &amp; Intellectual Property
          </h2>
          <div className="h-1 w-12 bg-accent rounded" />
          <p className="mt-3 text-text-secondary text-sm max-w-2xl">
            Published patent application and peer-reviewed conference research
            in computer vision and multi-agent space mission decision support.
          </p>
        </div>

        {/* Two Stacked Cards: Content Left, Media Right */}
        <div className="flex flex-col gap-8">
          {/* Patent Application Card */}
          <motion.article
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4 }}
            className="p-6 md:p-8 rounded-2xl bg-card-bg border border-card-border/60 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-accent/40 transition-colors duration-300"
          >
            <div className="lg:col-span-7">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-md">
                  <ShieldCheck size={13} />
                  {patent.status}
                </span>
                <span className="text-xs font-mono text-text-secondary">
                  Pub. {patent.publicationNumber}
                </span>
              </div>

              {/* Patent Title */}
              <h3 className="font-sora font-bold text-lg text-text-primary leading-snug">
                {patent.title}
              </h3>

              {/* Prominent Application Number */}
              <div className="mt-4 p-3 rounded-xl bg-pill-bg border border-card-border/60 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-text-secondary font-semibold">
                    Patent Application No.
                  </span>
                  <span className="font-mono text-base font-bold text-text-primary tracking-wide">
                    {patent.applicationNumber}
                  </span>
                </div>
                <div className="text-right text-xs text-text-secondary">
                  <div>Filed: {patent.filedDate}</div>
                  <div>Published: {patent.publishedDate}</div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                {patent.description}
              </p>

              {/* Metadata */}
              <div className="mt-4 pt-4 border-t border-card-border/40 text-xs text-text-secondary space-y-1">
                <div>
                  <span className="font-semibold text-text-primary">
                    Inventors:
                  </span>{" "}
                  {patent.inventors.join(", ")}
                </div>
                <div>
                  <span className="font-semibold text-text-primary">
                    Applicant:
                  </span>{" "}
                  {patent.applicant}
                </div>
              </div>
            </div>

            {/* Clickable Patent Document Image (Right) */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: patent.image,
                    alt: patent.imageAlt,
                    caption: `Patent Application No. ${patent.applicationNumber} — ${patent.title}`,
                  })
                }
                className="group relative w-full rounded-xl overflow-hidden border border-card-border/60 bg-bg-primary/40 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Open larger view of patent application listing"
              >
                <img
                  src={patent.image}
                  alt={patent.imageAlt}
                  loading="lazy"
                  className="w-full h-64 lg:h-72 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="px-3 py-2 bg-card-bg/95 border-t border-card-border/50 flex items-center justify-between text-xs text-text-secondary">
                  <span className="truncate font-medium">
                    Official IPR Patent Listing (S.No. 183)
                  </span>
                  <span className="inline-flex items-center gap-1 text-accent font-semibold shrink-0 ml-2">
                    <ZoomIn size={13} />
                    Enlarge
                  </span>
                </div>
              </button>
            </div>
          </motion.article>

          {/* Research Paper Publication Card */}
          <motion.article
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="p-6 md:p-8 rounded-2xl bg-card-bg border border-card-border/60 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-accent/40 transition-colors duration-300"
          >
            <div className="lg:col-span-7">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-md">
                  <BookOpen size={13} />
                  Conference Paper
                </span>
                <span className="text-xs font-mono text-text-secondary">
                  {paper.certificateNumber}
                </span>
              </div>

              {/* Paper Title */}
              <h3 className="font-sora font-bold text-lg text-text-primary leading-snug">
                {paper.title}
              </h3>
              <p className="mt-1.5 text-xs text-text-secondary">
                {paper.authors} &middot; {paper.conference} ({paper.conferenceDates})
              </p>

              {/* Concise Summary */}
              <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                {paper.summary}
              </p>

              {/* 4 Domain Agents */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {paper.agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="p-2.5 rounded-lg bg-pill-bg/70 border border-card-border/50"
                  >
                    <div className="text-xs font-semibold text-text-primary">
                      {agent.name}
                    </div>
                    <p className="text-[11px] text-text-secondary mt-0.5 leading-snug">
                      {agent.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cohesive Preview: Paper Document + BDCC Certificate (Right) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {/* Left: Paper Document Preview */}
              <div className="flex flex-col justify-between rounded-xl border border-card-border/60 bg-bg-primary/40 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: paper.previewImage,
                      alt: paper.previewImageAlt,
                      caption: `${paper.title} — First Page Preview`,
                    })
                  }
                  className="group relative w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Enlarge research paper first page preview"
                >
                  <img
                    src={paper.previewImage}
                    alt={paper.previewImageAlt}
                    loading="lazy"
                    className="w-full h-44 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="px-3 py-1.5 bg-card-bg/95 border-t border-card-border/50 flex items-center justify-between text-xs text-text-secondary">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <FileText size={13} className="text-accent" />
                      Paper Preview
                    </span>
                    <ZoomIn size={13} className="text-accent" />
                  </div>
                </button>
                <div className="p-2.5 flex items-center gap-2 bg-card-bg border-t border-card-border/40">
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover px-3 py-2 rounded-lg transition-colors"
                  >
                    <ExternalLink size={13} />
                    View Full Paper
                  </a>
                  <a
                    href={paper.pdfUrl}
                    download
                    aria-label="Download full research paper PDF"
                    className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-text-primary bg-pill-bg hover:bg-card-border/40 border border-card-border/60 px-2.5 py-2 rounded-lg transition-colors"
                  >
                    <Download size={13} />
                    PDF
                  </a>
                </div>
              </div>

              {/* Right: BDCC Publication Certificate */}
              <div className="flex flex-col justify-between rounded-xl border border-card-border/60 bg-bg-primary/40 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: paper.certificateImage,
                      alt: paper.certificateImageAlt,
                      caption: `${paper.conference} — Presentation Certificate (${paper.certificateNumber})`,
                    })
                  }
                  className="group relative w-full h-full flex flex-col justify-between text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Enlarge EAI BDCC 2026 publication certificate"
                >
                  <img
                    src={paper.certificateImage}
                    alt={paper.certificateImageAlt}
                    loading="lazy"
                    className="w-full h-44 sm:h-full object-contain bg-white p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="px-3 py-2 bg-card-bg/95 border-t border-card-border/50 flex items-center justify-between text-xs text-text-secondary">
                    <span className="inline-flex items-center gap-1 font-medium truncate">
                      <Award size={13} className="text-accent shrink-0" />
                      BDCC 2026 Certificate
                    </span>
                    <span className="inline-flex items-center gap-1 text-accent font-semibold shrink-0 ml-2">
                      <ZoomIn size={13} />
                      Enlarge
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Lightbox Modal for Patent Listing, Paper Preview, and Certificate */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-card-border/60">
                <p className="text-xs sm:text-sm font-medium text-text-primary truncate">
                  {lightbox.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-pill-bg transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-3 sm:p-4 bg-bg-primary/60 max-h-[82vh] overflow-auto flex items-center justify-center">
                <img
                  src={lightbox.src}
                  alt={lightbox.alt}
                  className="max-w-full max-h-[75vh] object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
