import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import IntroLoader from "./components/IntroLoader";
import { Project } from "./types";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [lang, setLang] = useState<"EN" | "PT">("PT");
  const [activeSection, setActiveSection] = useState("hero");

  const [projectsEN, setProjectsEN] = useState<Project[]>([]);
  const [projectsPT, setProjectsPT] = useState<Project[]>([]);

  const projectsUrl = "/projects.json";

  // Load projects from static JSON file (generated at build time)
  useEffect(() => {
    fetch(projectsUrl, { cache: "no-cache" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.projectsEN)) setProjectsEN(data.projectsEN);
        if (Array.isArray(data.projectsPT)) setProjectsPT(data.projectsPT);
      })
      .catch((err) => console.error("Failed to load projects:", err));
  }, [projectsUrl]);

  // Interactive Intersection Observer to update Navbar as user scrolls
  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "skills",
      "services",
      "projects",
      "experience",
      "contact",
    ];
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // trigger active when section is in the middle of page
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
    {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}
    <div inert={showIntro} className="min-h-screen bg-[#222222] text-[#e2e2e5] relative selection:bg-brand/30 selection:text-white">
      {/* Background Cyber HUD matrix effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03]">
        <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-brand to-transparent" />
        <div className="w-full h-full bg-[linear-gradient(rgba(189,160,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(189,160,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Language toggle and floating Navbars */}
      <Navbar lang={lang} setLang={setLang} activeSection={activeSection} />

      {/* Main Presentation Layout Content */}
      <main className="relative z-10 space-y-20">
        <Hero
          lang={lang}
          onViewProjects={() => handleScrollToSection("projects")}
          onContact={() => handleScrollToSection("contact")}
        />

        <About lang={lang} />

        <Skills lang={lang} />

        <Services lang={lang} />

        <Projects
          lang={lang}
          projects={lang === "EN" ? projectsEN : projectsPT}
        />

        <Timeline lang={lang} />

        <Contact lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
    </>
  );
}
