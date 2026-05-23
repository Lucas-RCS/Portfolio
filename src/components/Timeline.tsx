import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Map, Feather, Cpu, Rocket, CheckCircle2 } from 'lucide-react';
import { TIMELINE_EN, TIMELINE_PT } from '../data';

interface TimelineProps {
  lang: 'EN' | 'PT';
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Eye: Eye,
  Map: Map,
  Feather: Feather,
  Cpu: Cpu,
  Rocket: Rocket,
};

export default function Timeline({ lang }: TimelineProps) {
  const steps = lang === 'EN' ? TIMELINE_EN : TIMELINE_PT;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="process" className="w-full py-32 px-4 md:px-8 max-w-7xl mx-auto text-left relative overflow-hidden">
      {/* Absolute ambient lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="mb-20 text-center">
        <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
          {lang === 'EN' ? 'REFINED WORKFLOW' : 'FLUXO DE TRABALHO'}
        </span>
        <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
          {lang === 'EN' ? 'My Engineered Process' : 'Como dou Vida a Ideias'}
        </h2>
        <div className="w-12 h-1 bg-brand mx-auto mt-6 rounded-full opacity-60" />
      </div>

      {/* Horizontal / Grid Timeline Container */}
      <div className="relative mt-16 max-w-7xl mx-auto">
        
        {/* Connection Line on Desktop Screen */}
        <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-brand/10 via-brand/60 to-brand/10 transform -translate-y-1/2 pointer-events-none z-0" />

        {/* Timeline Grid (Responsive: 1 Column on Mobile -> 5 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
          {steps.map((step, idx) => {
            const IconComponent = iconMap[step.iconName] || Cpu;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={step.number}
                className="flex flex-col items-center"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                id={`timeline-step-${step.number}`}
              >
                {/* 1. Step Node Bubble / Balloon badge with animation */}
                <div className="relative flex flex-col items-center mb-6">
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.15 : 1,
                      backgroundColor: isHovered ? '#a98aff' : '#1e1d24',
                      borderColor: isHovered ? '#ffffff' : 'rgba(169, 138, 255, 0.4)',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2 shadow-2xl z-10 cursor-pointer text-brand"
                  >
                    <IconComponent className={`w-6 h-6 ${isHovered ? 'text-dark-bg font-bold' : 'text-brand'}`} />
                  </motion.div>

                  {/* Ripple pulse ring on active hover */}
                  {isHovered && (
                    <span className="absolute -inset-1.5 rounded-full border border-brand animate-ping opacity-35 pointer-events-none" />
                  )}

                  {/* Stage indicator tag floating above or below */}
                  <span className="mt-3 text-[10px] font-mono tracking-widest text-brand font-bold bg-brand/10 px-2.5 py-0.5 rounded-md border border-brand/20">
                    STAGE {step.number}
                  </span>
                </div>

                {/* 2. Timeline Card content block */}
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`w-full p-6 rounded-[2rem] glass-card border transition-all flex flex-col h-full flex-grow text-left ${
                    isHovered
                      ? 'border-brand/40 shadow-[0_0_20px_rgba(169,138,255,0.12)] bg-brand/[0.03]'
                      : 'border-white/5 bg-slate-bg/[0.12]'
                  }`}
                >
                  <h3 className="text-lg font-display font-medium text-white mb-2 group-hover:text-brand transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-sans leading-relaxed mb-5 flex-grow">
                    {step.description}
                  </p>

                  {/* Step detail bullets */}
                  <div className="pt-4 border-t border-brand/10 space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 text-[11px] text-gray-300 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand/60 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
