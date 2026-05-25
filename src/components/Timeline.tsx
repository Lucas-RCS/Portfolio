import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Briefcase,
  ChartArea,
  MonitorSmartphone,
  Rocket,
  Eye,
  Map,
  Feather,
} from "lucide-react";
import { TIMELINE_EN, TIMELINE_PT } from "../data";
import { TimelineStep } from "../types";
import { CheckCircle2, CalendarDays, Building2 } from "lucide-react";

interface TimelineProps {
  lang: "EN" | "PT";
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Briefcase,
  ChartArea,
  MonitorSmartphone,
  Rocket,
  Eye,
  Map,
  Feather,
};

export default function Timeline({ lang }: TimelineProps) {
  const steps: TimelineStep[] = lang === "EN" ? TIMELINE_EN : TIMELINE_PT;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="experience"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto text-left relative overflow-hidden"
    >
      {/* Ambient light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[300px] bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="mb-16">
        <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
          {lang === "EN" ? "WORK EXPERIENCE" : "EXPERIÊNCIA PROFISSIONAL"}
        </span>
        <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
          {lang === "EN" ? "Where I've worked" : "Onde já trabalhei"}
        </h2>
        <div className="w-12 h-1 bg-brand mt-6 rounded-full opacity-60" />
      </div>

      {/* Vertical Timeline */}
      <div className="relative">
        {/* Vertical line — fades out at bottom to suggest continuation */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand/60 via-brand/30 to-transparent pointer-events-none" />

        <div className="flex flex-col gap-10">
          {steps.map((step, idx) => {
            const IconComponent = iconMap[step.iconName] || Briefcase;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-6 md:gap-10 relative"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Node */}
                <div className="flex flex-col items-center shrink-0">
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.15 : 1,
                      backgroundColor: isHovered ? "#a98aff" : "#222222",
                      borderColor: isHovered
                        ? "#2B2B2C"
                        : "rgba(169,138,255,0.4)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-2 shadow-xl z-10 relative"
                  >
                    <IconComponent
                      className={`w-5 h-5 md:w-6 md:h-6 ${isHovered ? "text-dark-bg" : "text-brand"}`}
                    />
                  </motion.div>
                  {isHovered && (
                    <span className="absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 rounded-full border border-brand animate-ping opacity-30 pointer-events-none" />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`flex-1 mb-2 p-6 md:p-8 rounded-[1.5rem] glass-card border transition-all ${
                    isHovered
                      ? "border-brand/40 shadow-[0_0_20px_rgba(169,138,255,0.10)]"
                      : "border-white/5"
                  }`}
                >
                  {/* Period + Company */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-brand bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">
                      <CalendarDays className="w-3 h-3" />
                      {step.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-gray-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                      <Building2 className="w-3 h-3" />
                      {step.company}
                    </span>
                  </div>

                  {/* Role title */}
                  <h3 className="text-lg md:text-xl font-display font-semibold text-white mb-2">
                    {step.role}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-400 font-sans leading-relaxed mb-5">
                    {step.description}
                  </p>

                  {/* Details */}
                  <div className="pt-4 border-t border-brand/10 space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-start gap-2 text-xs text-gray-300 font-sans"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand/60 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Continuation indicator */}
          <div className="flex gap-6 md:gap-10 items-center pl-3 md:pl-4 opacity-40">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-brand/50" />
              <div className="w-1.5 h-1.5 rounded-full bg-brand/30" />
              <div className="w-1 h-1 rounded-full bg-brand/15" />
            </div>
            <span className="text-xs font-mono text-gray-500">
              {lang === "EN" ? "more coming..." : "mais por vir..."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
