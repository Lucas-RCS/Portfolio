import { motion } from "motion/react";
import {
  Home,
  User,
  Code,
  Layers,
  Folder,
  Mail,
  Globe,
  Waypoints,
} from "lucide-react";
import { Github } from "lucide-react";

interface NavbarProps {
  lang: "EN" | "PT";
  setLang: (l: "EN" | "PT") => void;
  activeSection: string;
}

export default function Navbar({ lang, setLang, activeSection }: NavbarProps) {
  const menuItems = [
    { id: "hero", label: lang === "EN" ? "Home" : "Início", icon: Home },
    { id: "about", label: lang === "EN" ? "About" : "Sobre", icon: User },
    {
      id: "skills",
      label: lang === "EN" ? "Skills" : "Habilidades",
      icon: Code,
    },
    {
      id: "services",
      label: lang === "EN" ? "Services" : "Serviços",
      icon: Layers,
    },
    {
      id: "projects",
      label: lang === "EN" ? "Projects" : "Projetos",
      icon: Folder,
    },
    {
      id: "experience",
      label: lang === "EN" ? "Experience" : "Experiência",
      icon: Waypoints,
    },
    { id: "contact", label: lang === "EN" ? "Contact" : "Contato", icon: Mail },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Language Toggle Bar (Awwwards Style) */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
        <div className="glass-panel text-xs rounded-full px-4 py-2 flex items-center gap-2.5 border border-brand/25 text-white shadow-lg pointer-events-auto">
          <Github className="w-3.5 h-3.5 text-brand" />
          <button
            onClick={() =>
              window.open("https://github.com/Lucas-RCS", "_blank")
            }
            className="transition-colors font-mono cursor-pointer text-gray-400 hover:text-white"
          >
            GitHub
          </button>
        </div>
        <div className="glass-panel text-xs rounded-full px-4 py-2 flex items-center gap-2.5 border border-brand/25 text-white shadow-lg pointer-events-auto">
          <Globe className="w-3.5 h-3.5 text-brand" />
          <button
            onClick={() => setLang("PT")}
            className={`transition-colors font-mono cursor-pointer ${lang === "PT" ? "text-brand font-bold" : "text-gray-400 hover:text-white"}`}
          >
            PT
          </button>
          <span className="text-gray-600">|</span>
          <button
            onClick={() => setLang("EN")}
            className={`transition-colors font-mono cursor-pointer ${lang === "EN" ? "text-brand font-bold" : "text-gray-400 hover:text-white"}`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Floating Right Navbar */}
      <nav
        className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:block"
        id="floating-navbar"
      >
        <div className="flex flex-col gap-3 items-center p-3 rounded-full glass-panel-heavy border border-brand/20 shadow-lg">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => handleScroll(item.id)}
                  className={`p-3 rounded-full transition-colors relative cursor-pointer flex items-center justify-center ${
                    isActive
                      ? "text-brand bg-brand/10"
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                  aria-label={item.label}
                  id={`nav-btn-${item.id}`}
                >
                  <Icon className="w-5 h-5" />
                  {isActive && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute inset-0 rounded-full border border-brand"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>

                {/* Tooltip */}
                <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-dark-bg border border-brand/20 text-white text-xs px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap font-display">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="fixed bottom-4 left-4 right-4 z-50 md:hidden bg-dark-bg/80 backdrop-blur-lg border border-brand/15 rounded-full p-2"
        id="mobile-navbar"
      >
        <div className="flex justify-around items-center">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className={`p-2.5 rounded-full relative ${
                  isActive ? "text-brand bg-brand/10" : "text-gray-400"
                }`}
                aria-label={item.label}
                id={`mobile-nav-${item.id}`}
              >
                <Icon className="w-5 h-5" />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
