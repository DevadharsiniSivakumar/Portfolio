"use client";

import React from "react";
import achievementsData from "@/data/achievements.json";
import certificationsData from "@/data/certifications.json";
import { Trophy, Award, Medal, Zap, ShieldCheck, ArrowUpRight } from "lucide-react";
import { ProjectImageCarousel } from "@/components/ProjectImageCarousel";
import { motion } from "framer-motion";

const iconMap: { [key: string]: React.ReactNode } = {
  Trophy: <Trophy size={20} />,
  Award: <Award size={20} />,
  Medal: <Medal size={20} />,
  Zap: <Zap size={20} />,
};

export const AchievementsSection: React.FC = () => {
  return (
    <>
      {/* Key Achievements Section (Highlighted like Projects) */}
      <section id="achievements" className="py-24 border-t border-card-border/40 font-sans">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="mb-14 text-left">
            <h2 className="font-sora text-3xl md:text-4xl font-extrabold tracking-tight text-text-primary mb-4">
              Key Achievements
            </h2>
            <div className="h-1 w-12 bg-accent rounded" />
            <p className="mt-4 text-text-secondary max-w-xl text-sm md:text-base">
              Recognitions earned in national hackathons, robotics challenges, and competitive engineering events.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {achievementsData.map((ach, idx) => {
              const icon = iconMap[ach.icon] || <Trophy size={20} />;
              const hasImages = "images" in ach && Array.isArray(ach.images) && ach.images.length > 0;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="p-6 md:p-8 rounded-2xl bg-card-bg border border-card-border/60 shadow-sm hover:border-accent/40 transition-colors duration-300"
                >
                  {hasImages ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      <div className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                        <ProjectImageCarousel
                          images={ach.images as string[]}
                          title={ach.title}
                          aspectClass="aspect-[16/10]"
                        />
                      </div>

                      <div className={`lg:col-span-6 flex flex-col items-start ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                        <div className="inline-flex items-center gap-2.5 mb-4">
                          <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                            {icon}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-accent uppercase tracking-wider">
                              {ach.year}
                            </span>
                            <span className="mx-2 text-text-secondary/40">&bull;</span>
                            <span className="text-xs font-bold text-text-secondary">
                              {ach.rank}
                            </span>
                          </div>
                        </div>
                        <h3 className="font-sora font-extrabold text-xl md:text-2xl text-text-primary leading-snug">
                          {ach.title}
                        </h3>
                        <p className="text-sm md:text-base text-text-secondary mt-3 leading-relaxed">
                          {ach.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                        {icon}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-xs font-bold text-accent uppercase tracking-wider">{ach.year}</span>
                          <span className="text-xs font-bold text-text-secondary">{ach.rank}</span>
                        </div>
                        <h3 className="font-sora font-bold text-lg md:text-xl text-text-primary mt-1">{ach.title}</h3>
                        <p className="text-sm text-text-secondary mt-2 leading-relaxed">{ach.description}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section (Separate Section Below Achievements) */}
      <section id="certifications" className="py-24 border-t border-card-border/40 font-sans">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="mb-10 text-left">
            <h2 className="font-sora text-2xl md:text-3xl font-extrabold tracking-tight text-text-primary mb-3">
              Certifications
            </h2>
            <div className="h-1 w-12 bg-accent rounded" />
            <p className="mt-3 text-text-secondary text-sm">
              Industry-recognized credentials verifying technical expertise.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 max-w-4xl">
            {certificationsData.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-4 sm:p-5 rounded-2xl bg-card-bg border border-card-border/60 hover:border-accent/40 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {"badge" in cert && typeof cert.badge === "string" && cert.badge ? (
                    <div className="w-12 h-12 rounded-lg bg-white/90 border border-card-border/50 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={cert.badge}
                        alt={`${cert.issuer} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                      <ShieldCheck size={18} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                        {cert.year}
                      </span>
                      <span className="text-[11px] text-text-secondary font-semibold">
                        &middot; {cert.issuer}
                      </span>
                    </div>
                    <h3 className="font-sora font-semibold text-sm sm:text-base text-text-primary leading-snug mt-0.5">
                      {cert.title}
                    </h3>
                    {"credentialId" in cert && typeof cert.credentialId === "string" && cert.credentialId && (
                      <code className="inline-block text-[10px] bg-pill-bg text-text-secondary px-1.5 py-0.5 rounded border border-pill-border mt-1.5 font-mono">
                        ID: {cert.credentialId}
                      </code>
                    )}
                  </div>
                </div>

                {"link" in cert && typeof cert.link === "string" && cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 px-3.5 py-2 bg-pill-bg border border-pill-border hover:bg-accent hover:text-white hover:border-accent text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer shrink-0"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
