import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { TRANSLATIONS } from "../data";
import emailjs from "@emailjs/browser";

interface ContactProps {
  lang: "EN" | "PT";
}

export default function Contact({ lang }: ContactProps) {
  const content = TRANSLATIONS[lang].contact;

  // Contact Form States
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  // Form Validation
  const validateForm = () => {
    let isValid = true;
    const tempErrors = { name: "", email: "", message: "" };

    if (honeypot) return false;

    if (!formData.name.trim()) {
      tempErrors.name =
        lang === "EN" ? "Name is required" : "Nome é obrigatório";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email =
        lang === "EN" ? "Email is required" : "E-mail é obrigatório";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email =
        lang === "EN" ? "Valid email is required" : "Insira um e-mail válido";
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message =
        lang === "EN" ? "Message is required" : "Mensagem é obrigatória";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "lucasribeirosilva.dev@gmail.com",
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setIsSending(false);
        setSentSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSentSuccess(false), 8000);
      })
      .catch((error) => {
        console.error("Erro ao enviar email:", error);
        setIsSending(false);
        setErrors({
          ...errors,
          message:
            lang === "EN"
              ? "Failed to send. Try again later."
              : "Falha ao enviar. Tente novamente mais tarde.",
        });
      });
  };

  return (
    <section
      id="contact"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto text-left relative"
    >
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        {/* Left Info & Invitation Column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between gap-4">
          <div>
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
              {lang === "EN" ? "LET'S TALK?" : "VAMOS CONVERSAR?"}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white mb-6 tracking-tight leading-tight">
              {lang === "EN"
                ? "Let's build something incredible together."
                : "Vamos criar algo incrível juntos?"}
            </h2>
            <p className="text-sm md:text-base text-gray-400 font-sans max-w-lg mb-12 leading-relaxed">
              {lang === "EN"
                ? "Currently available for new projects, freelance contracts, and modern web application development focused on performance and user experience."
                : "Atualmente disponível para novos projetos, contratos freelance e desenvolvimento de aplicações web modernas com foco em performance e experiência do usuário."}
            </p>
          </div>
          {/* Email Card */}
          <a
            href="mailto:lucasribeirosilva.dev@gmail.com"
            className="p-5 rounded-2xl glass-card block cursor-pointer text-left"
          >
            <Mail className="w-5 h-5 text-brand mb-3" />
            <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">
              Email
            </div>
            <div className="text-xs font-semibold text-white truncate">
              lucasribeirosilva.dev@gmail.com
            </div>
          </a>
          {/* Glass info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {/* Location Card */}
            <div className="p-5 rounded-2xl glass-card text-left">
              <MapPin className="w-5 h-5 text-brand mb-3" />
              <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">
                {lang === "EN" ? "Location" : "Localização"}
              </div>
              <div className="text-xs font-semibold text-white">
                São Paulo, BR
              </div>
            </div>

            {/* Availability Card */}
            <div className="p-5 rounded-2xl glass-card text-left">
              <Clock className="w-5 h-5 text-brand mb-3" />
              <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">
                {lang === "EN" ? "Availability" : "Disponibilidade"}
              </div>
              <div className="text-xs font-semibold text-brand font-mono">
                {lang === "EN" ? "Open for work" : "Aberto para projetos"}
              </div>
            </div>
          </div>
        </div>

        {/* Right Active Interactive Form Column */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-3xl glass-panel p-8 md:p-10 border border-brand/20 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!sentSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  <input
                    type="text"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                      {content.formName}
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (e.target.value) setErrors({ ...errors, name: "" });
                      }}
                      placeholder={lang === "EN" ? "Your Name" : "Seu Nome"}
                      className={`w-full bg-slate-bg/30 border ${errors.name ? "border-red-500" : "border-white/10 focus:border-brand/50"} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans`}
                      id="contact-form-name"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-500 mt-1 block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                      {content.formEmail}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (e.target.value) setErrors({ ...errors, email: "" });
                      }}
                      placeholder={
                        lang === "EN" ? "your@email.com" : "seu@email.com"
                      }
                      className={`w-full bg-slate-bg/30 border ${errors.email ? "border-red-500" : "border-white/10 focus:border-brand/50"} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans`}
                      id="contact-form-email"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-500 mt-1 block">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Message field */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                      {content.formMsg}
                    </label>
                    <textarea
                      rows={7}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (e.target.value)
                          setErrors({ ...errors, message: "" });
                      }}
                      placeholder={
                        lang === "EN"
                          ? "Tell me about your amazing project ideas..."
                          : "Fale-me sobre o seu projeto..."
                      }
                      className={`w-full bg-slate-bg/30 border ${errors.message ? "border-red-500" : "border-white/10 focus:border-brand/50"} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans resize-none`}
                      id="contact-form-message"
                    />
                    {errors.message && (
                      <span className="text-[10px] text-red-500 mt-1 block">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Action row buttons */}
                  <div className="flex flex-col justify-end sm:flex-row gap-4 pt-4">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="cursor-pointer bg-brand hover:bg-white text-dark-bg font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 font-display text-sm w-full sm:w-1/2 neon-glow-btn transition-colors duration-300 disabled:opacity-50"
                      id="contact-form-submit"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {isSending ? content.formSending : content.formSend}
                      </span>
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 bg-brand/15 rounded-full flex items-center justify-center mx-auto mb-6 border border-brand/40 text-brand">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-4">
                    {lang === "EN" ? "Message Received!" : "Mensagem Recebida!"}
                  </h3>
                  <p className="text-sm text-gray-400 font-sans max-w-sm mx-auto leading-relaxed">
                    {content.formSuccess}
                  </p>
                  <button
                    onClick={() => setSentSuccess(false)}
                    className="mt-8 text-xs font-mono text-brand hover:underline cursor-pointer"
                    id="contact-reset-view"
                  >
                    ←{" "}
                    {lang === "EN"
                      ? "Send another message"
                      : "Enviar outra mensagem"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
