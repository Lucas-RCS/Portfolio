import React from "react";
import { motion } from "motion/react";
import {
  Download,
  Zap,
  UserCheck,
  LineChart,
  Code,
  MapPin,
  Mail,
  Calendar,
} from "lucide-react";

import { TRANSLATIONS } from "../data";

import moment from "moment";

import lucas from "../assets/images/lucas_ribeiro.png";
import resume from "/documents/Lucas_Ribeiro_Resume.pdf";

interface AboutProps {
  lang: "EN" | "PT";
}

export default function About({ lang }: AboutProps) {
  const content = TRANSLATIONS[lang].about;

  const tagIcons = [Zap, UserCheck, Code, LineChart];

  const age = moment().diff(moment("20020831", "YYYYMMDD"), "years");

  return (
    <section
      id="about"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Huge Oversized Background Text (Awwwards Style) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.02] font-display font-extrabold text-[12rem] md:text-[20rem] tracking-widest text-[#a98aff]">
        {content.bgTitle}
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
        {/* Left Side: Text and Tag Cards */}
        <div className="w-full lg:w-3/5 text-left">
          {/* Section Marker */}
          <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
            {lang === "EN" ? "ABOUT ME" : "SOBRE MIM"}
          </span>

          <h2 className="text-3xl md:text-5xl font-display font-medium text-white mb-8 tracking-tight">
            {lang === "EN" ? "Who is " : "Quem é "}
            <span className="text-brand font-bold text-neon-glow">
              Lucas Ribeiro?
            </span>
          </h2>

          <div className="prose prose-invert prose-sm md:prose-base text-gray-400 mb-8 max-w-xl font-sans leading-relaxed space-y-4">
            <p>{content.text1}</p>
            <p>{content.text2}</p>
          </div>

          {/* Presentation Tag Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
            {content.tags.map((tag, idx) => {
              const IconComp = tagIcons[idx] || Code;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02, translateX: 5 }}
                  className="flex items-center gap-4 p-4 rounded-xl glass-card text-left"
                >
                  <div className="p-2.5 bg-brand/10 border border-brand/20 rounded-lg text-brand">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-gray-200">
                    {tag}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Portrait and Futuristic Details Container */}
        <div className="w-full lg:w-2/5 flex flex-col items-center">
          <div className="relative">
            {/* Ambient neon backdrop ring */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#a98aff] to-[#6F00FF] rounded-full blur-xl opacity-40 animate-pulse-glow" />

            {/* Circular Profile Image Containment */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-brand/30 bg-dark-bg p-2 shadow-2xl">
              <img
                src={lucas}
                alt="Lucas Ribeiro Avatar"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
              {/* Dynamic status chip */}
              <div className="absolute bottom-4 right-4 bg-brand w-5 h-5 rounded-full border-4 border-dark-bg text-brand animate-ping" />
              <div className="absolute bottom-4 right-4 bg-brand w-5 h-5 rounded-full border-4 border-dark-bg" />
            </div>
          </div>

          {/* Brief info dashboard card */}
          <div className="w-full max-w-sm mt-8 p-6 rounded-2xl glass-card text-left">
            <h3 className="text-base font-display font-medium text-white mb-4 border-b border-brand/10 pb-2">
              Lucas Ribeiro C. da Silva, {age}{" "}
              {lang === "EN" ? "years old" : "anos"}
            </h3>
            <div className="space-y-3 font-sans text-xs md:text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand" />
                <span>Brasil, SP</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand" />
                <a
                  href="mailto:lucasribeirosilva.dev@gmail.com"
                  className="hover:text-brand transition-colors"
                >
                  lucasribeirosilva.dev@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-brand" />
                <span>
                  {lang === "EN"
                    ? "Available for projects"
                    : "Disponível para novos projetos"}
                </span>
              </div>
            </div>

            <motion.a
              href={resume}
              download="Lucas_Ribeiro_Resume.pdf"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full cursor-pointer bg-brand/10 hover:bg-brand text-brand hover:text-dark-bg border border-brand/35 text-xs font-semibold py-3 rounded-full flex items-center justify-center gap-2 font-display transition-all duration-300"
              id="about-resume-download"
            >
              <Download className="w-4 h-4" />
              {content.resumeButton}
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
