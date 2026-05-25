import React from "react";
import { motion } from "motion/react";
import { FileCode2, Flame } from "lucide-react";

import {
  CSS,
  Discord,
  Figma,
  HTML,
  JS,
  Laravel,
  Mysql,
  Native,
  React as ReactIcon,
  Sass,
  Ts,
  Vite,
  VScode,
  Bootstrap,
  Tailwind,
  Github,
  ClickUp,
  Default,
} from "../assets/images/icons/Icons";

import { SKILLS } from "../data";

interface SkillsProps {
  lang: "EN" | "PT";
}

// Map strings to Lucide components for strict safety
const iconMap: Record<string, React.ComponentType<any>> = {
  CSS: CSS,
  Discord: Discord,
  Figma: Figma,
  HTML: HTML,
  JS: JS,
  Laravel: Laravel,
  Mysql: Mysql,
  Native: Native,
  React: ReactIcon,
  Sass: Sass,
  TS: Ts,
  Vite: Vite,
  VScode: VScode,
  Bootstrap: Bootstrap,
  Tailwind: Tailwind,
  Github: Github,
  ClickUp: ClickUp,
  Default: Default,
};

export default function Skills({ lang }: SkillsProps) {
  return (
    <section
      id="skills"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto text-left relative"
    >
      <div className="absolute top-1/4 left-10 w-60 h-60 bg-brand/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Structural layout header */}
      <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
        {lang === "EN" ? "SKILLS" : "HABILIDADES"}
      </span>
      <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-4 tracking-tight">
        {lang === "EN" ? "Technologies I operate" : "Tecnologias que utilizo"}
      </h2>
      <p className="text-sm md:text-base text-gray-400 font-sans max-w-xl mb-12 leading-relaxed">
        {lang === "EN"
          ? "Selected modern frameworks, design tooling, and development stacks utilized to power world-class interfaces."
          : "Ferramentas modernas, frameworks e tecnologias de ponta que utilizo para construir interfaces com o mais alto nível de excelência."}
      </p>

      {/* Grid containing high-tech glowing cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {SKILLS.map((skill, idx) => {
          const IconComponent = iconMap[skill.iconName] || FileCode2;

          return (
            <motion.div
              key={idx}
              whileHover={{
                y: -8,
                borderColor: skill.color,
                boxShadow: `0 0 25px ${skill.color}25`,
                transition: { duration: 0.3 },
              }}
              className="relative group p-6 rounded-2xl glass-card border border-transparent text-center flex flex-col items-center justify-center cursor-pointer overflow-hidden"
              id={`skill-card-${skill.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {/* Background gradient indicator */}
              <div
                className="absolute inset-0 bg-gradient-radial opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: `radial-gradient(ellipse at center, ${skill.color} 0%, transparent 70%)`,
                }}
              />

              {/* Glowing outline effect inside hover */}
              <div
                className="absolute -bottom-1 inset-x-0 h-1 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: skill.color }}
              />

              {/* Icon Container */}
              <div
                className="p-4 rounded-full bg-slate-bg/50 border border-white/5 text-gray-400 group-hover:text-white transition-all duration-300"
                style={{
                  boxShadow: "0 0 0 0px transparent",
                }}
                id={`skill-icon-container-${idx}`}
              >
                <div
                  className="transition-transform group-hover:scale-110 duration-300"
                  style={{ color: skill.color }}
                >
                  <IconComponent fill={skill.color} />
                </div>
              </div>

              {/* Tech Label */}
              <span className="mt-4 text-sm font-semibold tracking-wide text-gray-200 group-hover:text-white font-display transition-colors duration-300">
                {skill.name}
              </span>

              {/* Micro label identifier */}
              <span className="mt-1 text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                {skill.category}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-gray-500">
          <Flame className="w-3.5 h-3.5 text-brand" />
          <span>
            {lang === "EN"
              ? "Regularly refining full-stack ecosystems"
              : "Sempre refinando ecossistemas e padrões modernos"}
          </span>
        </div>
      </div>
    </section>
  );
}
