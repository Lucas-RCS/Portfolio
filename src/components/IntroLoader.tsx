import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import logo from "../assets/logos/Logo-Duotone-Primary.svg";
import "./IntroLoader.css";

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    document.documentElement.classList.add("intro-active");
    return () => document.documentElement.classList.remove("intro-active");
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="intro-loader"
          role="status"
          aria-label="Ideias ganhando forma!"
          lang="pt-BR"
          initial={reduceMotion ? false : { opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35 }}
        >
          <div className="intro-loader__grid" aria-hidden="true" />
          <div className="intro-loader__content">
            <motion.img
              className="intro-loader__logo"
              src={logo}
              alt=""
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
            />
            <motion.p
              className="intro-loader__greeting"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.25 }}
            >
              Ideias ganhando forma!
            </motion.p>
            <div className="intro-loader__track" aria-hidden="true">
              <div className="intro-loader__progress" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
