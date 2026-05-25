import React from "react";
import { motion } from "motion/react";
import {
  Compass,
  Code,
  Layers,
  Check,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import { OctaSystem } from "../assets/images/icons/Icons";
import { SERVICES_EN, SERVICES_PT } from "../data";

interface ServicesProps {
  lang: "EN" | "PT";
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Compass: Compass,
  Code: Code,
  Layers: Layers,
  OctaSystem: OctaSystem,
};

export default function Services({ lang }: ServicesProps) {
  const services = lang === "EN" ? SERVICES_EN : SERVICES_PT;

  return (
    <section
      id="services"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto relative"
    >
      {/* Decorative top lights */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#a98aff]/5 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Header section as seen in reference */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left">
        <div>
          <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
            {lang === "EN" ? "SERVICES" : "SERVIÇOS"}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
            {lang === "EN" ? "How can I assist you" : "Como posso te ajudar"}
          </h2>
        </div>
        <a
          href="#contact"
          className={`mt-4 md:mt-0 text-xs font-mono text-brand hover:text-white flex items-center gap-2 border-b border-brand/20 pb-1 transition-colors group`}
        >
          {lang === "EN"
            ? "Let’s create something amazing together"
            : "Vamos criar algo incrível juntos"}
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* List / Card Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service, idx) => {
          const IconComponent = iconMap[service.iconName] || Code;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.01,
                boxShadow: "none",
                borderColor: `${service.color}33`,
              }}
              className={`group p-8 rounded-3xl glass-card relative overflow-hidden flex flex-col justify-between text-left`}
              id={`service-card-${service.id}`}
            >
              {/* Neon corner background accent glow */}
              <div
                className={`absolute top-0 right-0 w-44 h-44 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none`}
              />

              <div>
                {/* Header section: Icon with title */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`p-3.5 border rounded-2xl text-neon-glow`}
                    style={{
                      backgroundColor: `${service.color}1A`,
                      borderColor: `${service.color}33`,
                      color: service.color,
                    }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3
                    className={`text-xl md:text-2xl font-display font-medium text-white tracking-tight group-hover:text-brand transition-colors`}
                    style={
                      {
                        "--color-brand": service.color,
                      } as React.CSSProperties
                    }
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Service description */}
                <p className="text-sm md:text-base text-gray-400 font-sans leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Sub features bullets */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feat, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-3 text-xs md:text-sm text-gray-300"
                    >
                      <div className="mt-1 flex-shrink-0 text-brand">
                        <Check
                          className={`w-3.5 h-3.5`}
                          style={{ color: service.color }}
                        />
                      </div>
                      <span className="font-sans font-light">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card visual footer */}
              <div
                className={`mt-auto pt-4 border-t flex items-center justify-between text-xs font-mono text-gray-500 group-hover:text-white transition-colors`}
                style={{ borderColor: `${service.color}1A` }}
              >
                <span>{service.title}</span>
                {service.id === "octasystem" ? (
                  <a
                    href={"https://octasystem.com.br/"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 text-[#2976D8] transform group-hover:translate-x-1.5 transition-transform" />
                  </a>
                ) : (
                  <ArrowRight
                    className="w-4 h-4  transform group-hover:translate-x-1.5 transition-transform"
                    style={{ color: service.color }}
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
