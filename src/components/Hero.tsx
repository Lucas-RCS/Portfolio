import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Award, Briefcase, ChevronRight } from "lucide-react";
import { TRANSLATIONS } from "../data";
import logo from "../assets/images/logos/Logo-Duotone-Primary.svg";

interface HeroProps {
  lang: "EN" | "PT";
  onViewProjects: () => void;
  onContact: () => void;
}

export default function Hero({ lang, onViewProjects, onContact }: HeroProps) {
  const content = TRANSLATIONS[lang].hero;
  const [typedTitle, setTypedTitle] = useState("");
  const fullTitle = "Lucas Ribeiro";

  // Mouse tracking para o efeito 3D
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), {
    stiffness: 140,
    damping: 14,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), {
    stiffness: 140,
    damping: 14,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Smoother typing & erasing effect
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const tick = () => {
      const currentWord = fullTitle;
      if (isDeleting) {
        setTypedTitle(currentWord.substring(0, index));
        index--;
      } else {
        setTypedTitle(currentWord.substring(0, index));
        index++;
      }

      let speed = isDeleting ? 60 : 120;

      if (!isDeleting && index > currentWord.length) {
        // Full word written: pause
        speed = 2500;
        isDeleting = true;
      } else if (isDeleting && index < 0) {
        // Word erased: transition to status
        isDeleting = false;
        index = 0;
        speed = 500;
      }

      timeoutId = setTimeout(tick, speed);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section
      id="hero"
      className="w-full min-h-screen py-8 md:py-16 px-4 sm:px-6 max-w-[90rem] mx-auto flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="w-full relative glass-panel rounded-[2rem] p-6 sm:p-8 md:p-20 overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-8 neon-shadow">
        {/* Futuristic Background Scanning Lines & Lights */}
        <div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand to-transparent opacity-80 animate-scanline"
          style={{ animationDuration: "4s" }}
        />
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-brand/10 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-brand/15 rounded-full filter blur-[100px] pointer-events-none" />

        {/* Left Content Column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1 relative z-10 text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6 self-start"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand"></span>
            </span>
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase bg-brand/10 px-4 py-1 rounded-full border border-brand/20 font-medium">
              {content.badge}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium tracking-tight text-white leading-tight">
              {content.greeting} <br />
              <span className="text-brand text-neon-glow-strong font-bold">
                {typedTitle}
                <span className="animate-pulse text-white pl-1">|</span>
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl font-display font-medium text-gray-300 mb-6"
          >
            {content.role}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-base text-gray-400 font-sans leading-relaxed max-w-lg mb-8"
          >
            {content.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button
              onClick={onViewProjects}
              className="bg-brand text-dark-bg cursor-pointer hover:bg-white text-xs md:text-sm font-semibold px-6 py-3 rounded-full flex items-center gap-2 font-display neon-glow-btn transition-colors duration-300"
              id="hero-view-projects"
            >
              {content.ctaViewProjects}
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onContact}
              className="bg-transparent text-white cursor-pointer hover:bg-white/5 border border-white/20 hover:border-brand/40 text-xs md:text-sm font-semibold px-6 py-3 rounded-full flex items-center gap-2 font-display transition-all duration-300"
              id="hero-contact-me"
            >
              {content.ctaContact}
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Indicators / Metrics Underneath */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-2 gap-6 sm:gap-12 border-t border-brand/10 pt-8"
          >
            {/* Metric 1 */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand/5 border border-brand/20 rounded-xl">
                <Award className="w-5 h-5 text-brand" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  5+
                </div>
                <div className="text-xs text-gray-400 font-sans">
                  {content.metricsCompleted}
                </div>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand/5 border border-brand/20 rounded-xl">
                <Briefcase className="w-5 h-5 text-brand" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  2+
                </div>
                <div className="text-xs text-gray-400 font-sans">
                  {content.metricsExp}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Art/Logo Column */}
        <div className="w-full lg:w-1/2 min-h-[200px] md:min-h-[450px] relative flex items-center justify-center order-1 lg:order-2">
          {/* Perspective grid floor */}
          <div className="absolute inset-0 perspective-container pointer-events-none opacity-40">
            <div className="w-full h-full perspective-grid animate-grid-scroll" />
          </div>

          {/* Logo flutuante com efeito 3D */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformPerspective: 800,
              transformStyle: "preserve-3d",
            }}
            className="relative z-10"
          >
            <motion.img
              src={logo}
              alt="Lucas Ribeiro Logo"
              className="w-36 sm:w-48 md:w-64 lg:w-72 drop-shadow-[0_0_30px_rgba(189,160,255,0.4)]"
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
