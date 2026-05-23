import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Calendar, Clock, Send, CheckCircle, Video, X } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface ContactProps {
  lang: 'EN' | 'PT';
}

export default function Contact({ lang }: ContactProps) {
  const content = TRANSLATIONS[lang].contact;
  
  // Contact Form States
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  // Scheduler States
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [schedulerBooked, setSchedulerBooked] = useState(false);

  // Form Validation
  const validateForm = () => {
    let isValid = true;
    const tempErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      tempErrors.name = lang === 'EN' ? 'Name is required' : 'Nome é obrigatório';
      isValid = false;
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = lang === 'EN' ? 'Email is required' : 'E-mail é obrigatório';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = lang === 'EN' ? 'Valid email is required' : 'Insira um e-mail válido';
      isValid = false;
    }

    if (!formData.message.trim()) {
      tempErrors.message = lang === 'EN' ? 'Message is required' : 'Mensagem é obrigatória';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      // Reset success after 6 seconds
      setTimeout(() => setSentSuccess(false), 8000);
    }, 2000);
  };

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    setSchedulerBooked(true);
    setTimeout(() => {
      setSchedulerBooked(false);
      setIsSchedulerOpen(false);
      setSelectedDate('');
      setSelectedTime('');
    }, 3500);
  };

  const availableHours = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];

  return (
    <section id="contact" className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto text-left relative">
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* Left Info & Invitation Column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
              {lang === 'EN' ? 'VAMOS CONVERSAR?' : 'VAMOS CONVERSAR?'}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white mb-6 tracking-tight leading-tight">
              {lang === 'EN' ? "Let's build something incredible together." : 'Vamos criar algo incrível juntos?'}
            </h2>
            <p className="text-sm md:text-base text-gray-400 font-sans max-w-lg mb-12 leading-relaxed">
              {lang === 'EN'
                ? 'I am currently available for selective contract roles, UI/UX audits, high-end front-end builds, and full product consultings.'
                : 'Estou disponível para novos projetos, parcerias comerciais, mentorias e contratos de engenharia de ponta.'
              }
            </p>
          </div>

          {/* Glass info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {/* Email Card */}
            <a 
              href="mailto:contato@lucasribeiro.dev"
              className="p-5 rounded-2xl glass-card block cursor-pointer text-left"
            >
              <Mail className="w-5 h-5 text-brand mb-3" />
              <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">Email</div>
              <div className="text-xs font-semibold text-white truncate">contato@lucasribeiro.dev</div>
            </a>

            {/* Location Card */}
            <div className="p-5 rounded-2xl glass-card text-left">
              <MapPin className="w-5 h-5 text-brand mb-3" />
              <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">{lang === 'EN' ? 'Location' : 'Localização'}</div>
              <div className="text-xs font-semibold text-white">Rio de Janeiro, BR</div>
            </div>

            {/* Availability Card */}
            <div className="p-5 rounded-2xl glass-card text-left">
              <Clock className="w-5 h-5 text-brand mb-3" />
              <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mb-1">{lang === 'EN' ? 'Availability' : 'Disponibilidade'}</div>
              <div className="text-xs font-semibold text-brand font-mono">{lang === 'EN' ? 'Open for work' : 'Aberto para projetos'}</div>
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
                        if (e.target.value) setErrors({ ...errors, name: '' });
                      }}
                      placeholder={lang === 'EN' ? 'Your Name' : 'Seu Nome'}
                      className={`w-full bg-slate-bg/30 border ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-brand/50'} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans`}
                      id="contact-form-name"
                    />
                    {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name}</span>}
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
                        if (e.target.value) setErrors({ ...errors, email: '' });
                      }}
                      placeholder={lang === 'EN' ? 'your@email.com' : 'seu@email.com'}
                      className={`w-full bg-slate-bg/30 border ${errors.email ? 'border-red-500' : 'border-white/10 focus:border-brand/50'} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans`}
                      id="contact-form-email"
                    />
                    {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
                  </div>

                  {/* Message field */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                      {content.formMsg}
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (e.target.value) setErrors({ ...errors, message: '' });
                      }}
                      placeholder={lang === 'EN' ? 'Tell me about your amazing project ideas...' : 'Fale-me sobre o seu projeto...'}
                      className={`w-full bg-slate-bg/30 border ${errors.message ? 'border-red-500' : 'border-white/10 focus:border-brand/50'} text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand/30 transition-all font-sans resize-none`}
                      id="contact-form-message"
                    />
                    {errors.message && <span className="text-[10px] text-red-500 mt-1 block">{errors.message}</span>}
                  </div>

                  {/* Action row buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="cursor-pointer bg-brand hover:bg-white text-dark-bg font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 font-display text-sm w-full sm:w-1/2 neon-glow-btn transition-colors duration-300 disabled:opacity-50"
                      id="contact-form-submit"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSending ? content.formSending : content.formSend}</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setIsSchedulerOpen(true)}
                      className="cursor-pointer bg-transparent text-white border border-white/15 hover:border-brand/40 font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 font-display text-sm w-full sm:w-1/2 transition-all duration-300"
                      id="contact-meeting-schedule"
                    >
                      <Calendar className="w-4 h-4 text-brand" />
                      <span>{content.callBtn}</span>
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
                    {lang === 'EN' ? 'Message Received!' : 'Mensagem Recebida!'}
                  </h3>
                  <p className="text-sm text-gray-400 font-sans max-w-sm mx-auto leading-relaxed">
                    {content.formSuccess}
                  </p>
                  <button 
                    onClick={() => setSentSuccess(false)}
                    className="mt-8 text-xs font-mono text-brand hover:underline cursor-pointer"
                    id="contact-reset-view"
                  >
                    ← {lang === 'EN' ? 'Send another message' : 'Enviar outra mensagem'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

      {/* Cyberpunk Calendar Scheduler Modal Dialog */}
      <AnimatePresence>
        {isSchedulerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-dark-bg/95 flex items-center justify-center p-4 backdrop-blur"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-lg glass-panel p-8 rounded-[2rem] border border-brand/30 shadow-2xl relative"
            >
              
              {/* Close scheduler button */}
              <button
                onClick={() => setIsSchedulerOpen(false)}
                className="absolute top-5 right-5 p-2 bg-slate-bg/55 hover:bg-brand text-white hover:text-dark-bg rounded-all rounded-full border border-brand/10 transition-colors cursor-pointer"
                id="scheduler-close"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {!schedulerBooked ? (
                  <motion.form key="schedule-form" onSubmit={handleBookSession} className="text-left space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-brand/10 text-brand border border-brand/25 rounded-xl">
                        <Video className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold text-white">
                          {lang === 'EN' ? 'Book a 1:1 Intro Call' : 'Agendar chamada com Lucas'}
                        </h3>
                        <p className="text-xs text-gray-400">15 min Video Session • Intro & Discovery</p>
                      </div>
                    </div>

                    {/* Choose Date Input */}
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                        {lang === 'EN' ? 'Select Date' : 'Escolher data'}
                      </label>
                      <input
                        type="date"
                        required
                        min="2026-05-24"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full bg-slate-bg/30 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand/35 font-mono"
                        id="scheduler-date-input"
                      />
                    </div>

                    {/* Grid Hours */}
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase mb-2">
                        {lang === 'EN' ? 'Available Slots (UTC)' : 'Horários disponíveis'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {availableHours.map((hour) => {
                          const isSel = selectedTime === hour;
                          return (
                            <button
                              key={hour}
                              type="button"
                              onClick={() => setSelectedTime(hour)}
                              className={`py-2 px-3 hover:border-brand/50 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer text-center border ${
                                isSel ? 'bg-brand text-dark-bg font-bold border-brand' : 'bg-slate-bg/20 text-gray-300 border-white/5'
                              }`}
                              id={`slot-${hour.replace(/\s+/g, '-')}`}
                            >
                              {hour}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Book Action */}
                    <button
                      type="submit"
                      disabled={!selectedDate || !selectedTime}
                      className="cursor-pointer bg-brand hover:bg-white text-dark-bg font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2 font-display text-sm w-full neon-glow-btn transition-colors disabled:opacity-50"
                      id="scheduler-confirm"
                    >
                      <Video className="w-4 h-4" />
                      <span>{lang === 'EN' ? 'Confirm Meeting Slots' : 'Confirmar Conversa'}</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div key="schedule-success" className="py-8 text-center">
                    <div className="w-16 h-16 bg-brand/10 border border-brand/30 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-brand animate-bounce" />
                    </div>
                    <h3 className="text-xl font-display font-medium text-white mb-2">
                      {lang === 'EN' ? 'Meeting Confirmed!' : 'Reunião Confirmada!'}
                    </h3>
                    <p className="text-sm text-gray-400 font-sans max-w-sm mx-auto leading-relaxed">
                      {lang === 'EN' 
                        ? `A Calendar link and a Google Meet link has been successfully issued for ${selectedDate} at ${selectedTime}.`
                        : `O convite do calendário para o dia ${selectedDate} às ${selectedTime} foi enviado com sucesso para o seu e-mail.`
                      }
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
