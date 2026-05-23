import React from "react";
import { Github, Linkedin, Instagram, Mail, ArrowUp } from "lucide-react";
import logo from "../assets/images/logos/Logo-Fill-Primary.svg";

interface FooterProps {
  lang: "EN" | "PT";
  onAdminOpen: () => void;
}

export default function Footer({ lang, onAdminOpen }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-dark-bg border-t border-brand/5 pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 text-left">
        {/* Left Column: Brand Column */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-3">
            {/* Outlined tiny LR symbol logo */}
            <div className="w-10 h-10 rounded-xl border border-brand/30 flex items-center justify-center text-brand text-xs font-mono font-bold hover:shadow-[0_0_10px_rgba(169,138,255,0.4)] transition-all">
              <img src={logo} alt="Logo" className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-medium text-white tracking-wider text-sm block">
                Lucas Ribeiro
              </span>
              <span className="text-[10px] font-mono text-gray-500 block uppercase">
                {lang === "EN"
                  ? "Front-end & UI/UX Designer"
                  : "Desenvolvedor & Designer UI/UX"}
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-500 font-sans max-w-xs leading-relaxed">
            {lang === "EN"
              ? "Designing and building next-generation digital interfaces, pixel-perfect products, and modular design systems."
              : "Projetando e desenvolvendo interfaces digitais da próxima geração, produtos altamente polidos e sistemas de design modulares."}
          </p>

          {/* Social Icons row */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-bg/30 text-gray-400 hover:text-brand hover:border-brand/40 border border-white/5 rounded-full transition-all"
              id="social-github"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-bg/30 text-gray-400 hover:text-brand hover:border-brand/40 border border-white/5 rounded-full transition-all"
              id="social-linkedin"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-slate-bg/30 text-gray-400 hover:text-brand hover:border-brand/40 border border-white/5 rounded-full transition-all"
              id="social-instagram"
              aria-label="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="mailto:contato@lucasribeiro.dev"
              className="p-2 bg-slate-bg/30 text-gray-400 hover:text-brand hover:border-brand/40 border border-white/5 rounded-full transition-all"
              id="social-mail"
              aria-label="Direct Mail"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-mono text-white tracking-widest uppercase">
            {lang === "EN" ? "Navigation" : "Navegação"}
          </h4>
          <ul className="space-y-2 text-xs text-gray-400 font-sans font-light">
            <li>
              <a href="#hero" className="hover:text-brand transition-colors">
                {lang === "EN" ? "Home" : "Início"}
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-brand transition-colors">
                {lang === "EN" ? "About me" : "Sobre mim"}
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-brand transition-colors">
                {lang === "EN" ? "Skills" : "Habilidades"}
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-brand transition-colors"
              >
                {lang === "EN" ? "Services" : "Serviços"}
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-brand transition-colors"
              >
                {lang === "EN" ? "Projects" : "Projetos"}
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-brand transition-colors">
                {lang === "EN" ? "Contact" : "Contato"}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Services Summary */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-mono text-white tracking-widest uppercase">
            {lang === "EN" ? "Services Offered" : "Serviços"}
          </h4>
          <ul className="space-y-2 text-xs text-gray-400 font-sans font-light">
            <li>
              <a
                href="#services"
                className="hover:text-brand transition-colors"
              >
                UI/UX Design
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-brand transition-colors"
              >
                {lang === "EN" ? "Development" : "Desenvolvimento Web"}
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-brand transition-colors"
              >
                {lang === "EN" ? "Design Systems" : "Identidade Visual"}
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-brand transition-colors"
              >
                {lang === "EN" ? "Consulting" : "Consultoria"}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Back to top / Trigger */}
        <div className="md:col-span-2 flex flex-col items-start md:items-end justify-between gap-6">
          <div className="text-[10px] font-mono text-gray-500 uppercase text-left md:text-right">
            <span>Core Version</span>
            <span className="text-brand block font-bold">
              V3.0.26 // Production
            </span>

            {/* <button 
              onClick={onAdminOpen}
              className="mt-3 text-[9px] hover:text-brand text-gray-500 transition-colors font-mono uppercase tracking-widest flex items-center gap-1.5 cursor-pointer ml-auto-md"
              title="Identity authentication console"
            >
              <Lock className="w-3 h-3 text-brand" />
              <span>{lang === 'EN' ? 'Owner Lounge' : 'Terminal Privado'}</span>
            </button> */}
          </div>

          <button
            onClick={handleScrollTop}
            className="p-3 rounded-xl bg-slate-bg/30 text-gray-400 hover:text-white border border-white/5 hover:border-brand/40 transition-colors flex items-center justify-center gap-2 font-mono text-xs cursor-pointer"
            id="footer-back-to-top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-brand" />
          </button>
        </div>
      </div>

      {/* Extreme Bottom details */}
      <div className="pt-8 border-t border-brand/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-gray-500">
        <span>
          &copy; {currentYear} Lucas Ribeiro.{" "}
          {lang === "EN"
            ? "All rights reserved."
            : "Todos os direitos reservados."}
        </span>
      </div>
    </footer>
  );
}
