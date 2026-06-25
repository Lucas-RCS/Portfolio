import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  X,
  Flame,
  Figma,
} from "lucide-react";
import { TRANSLATIONS } from "../data";
import { Project } from "../types";

interface ProjectsProps {
  lang: "EN" | "PT";
  projects: Project[];
}

export default function Projects({ lang, projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "development" | "uiux"
  >("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const content = TRANSLATIONS[lang].projects;

  const filters = [
    { id: "all", label: content.filterAll },
    { id: "development", label: content.filterDevelopment },
    { id: "uiux", label: content.filterUIUX },
  ] as const;

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="w-full py-24 px-4 md:px-8 max-w-7xl mx-auto text-left relative"
    >
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Title & Static Details */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-[10px] md:text-xs font-mono tracking-widest text-brand uppercase mb-3 block">
            {lang === "EN" ? "PROJECTS" : "PROJETOS"}
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
            {content.sectionSubtitle}
          </h2>
        </div>

        {/* Dynamic Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-slate-bg/30 p-1.5 rounded-full border border-white/5 backdrop-blur">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs md:text-sm font-medium font-display cursor-pointer transition-colors duration-300 ${
                  isActive
                    ? "text-dark-bg z-10 font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
                id={`filter-tab-${filter.id}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterBg"
                    className="absolute inset-0 bg-brand rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Refined Uniform Compact Grid Layout */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-slate-bg/10 rounded-[2rem] border border-white/5">
          <p className="text-sm font-mono text-gray-500">
            {lang === "EN"
              ? "No projects loaded in this category."
              : "Nenhum projeto cadastrado nesta categoria."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="rounded-[2rem] overflow-hidden glass-card flex flex-col group relative border border-white/5 hover:border-brand/20 transition-all duration-300"
                id={`project-card-${project.id}`}
              >
                {/* Visual Cover/Mockup Box - Compact Height */}
                <div className="w-full h-48 sm:h-52 overflow-hidden relative bg-slate-bg/20">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-transparent to-transparent z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-500" />

                  {/* Image wrapper refererPolicy */}
                  <img
                    src={
                      project.image ||
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={project.title}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  {/* Category Status pill */}
                  <span className="absolute top-4 left-4 z-20 text-[9px] uppercase font-mono tracking-widest bg-brand text-dark-bg px-2.5 py-0.5 rounded-md font-bold shadow-md">
                    {project.subtitle}
                  </span>
                </div>

                {/* Details Container - Balanced Interior Padding */}
                <div className="p-6 flex flex-col justify-between flex-grow text-left">
                  <div>
                    <h3 className="text-xl font-display font-medium text-white mb-2 group-hover:text-brand transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] font-mono text-gray-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-brand/5 mt-auto">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer bg-brand/10 hover:bg-brand text-brand hover:text-dark-bg border border-brand/20 text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1 font-display transition-all duration-300"
                      id={`project-details-${project.id}`}
                    >
                      <span>{content.detailsLabel}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    {project.demoUrl && project.demoUrl !== "#" && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-gray-400 hover:text-white text-xs font-medium font-display flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>
                          {lang === "EN" ? "Open Project" : "Acessar Projeto"}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Cyberpunk Immersive Details Modal Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-dark-bg/95 flex items-center justify-center p-4 md:p-8 backdrop-blur"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="w-full max-w-4xl glass-panel-heavy rounded-[2.5rem] border border-brand/20 overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-30 p-2.5 bg-dark-bg/80 hover:bg-brand text-white hover:text-dark-bg rounded-full border border-brand/10 transition-all cursor-pointer"
                id="modal-close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 max-h-[85vh] overflow-y-auto">
                {/* Left Side: Image */}
                <div className="h-48 sm:h-72 lg:h-full relative bg-slate-bg/30">
                  <img
                    src={
                      selectedProject.image ||
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-dark-bg via-transparent to-transparent opacity-95 pointer-events-none" />
                </div>

                {/* Right Side: High-tech descriptive details */}
                <div className="p-6 sm:p-10 text-left flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-brand tracking-widest uppercase mb-2 block">
                      {selectedProject.subtitle}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4">
                      {selectedProject.title}
                    </h3>

                    <p className="text-xs md:text-sm text-gray-300 font-sans leading-relaxed mb-6">
                      {selectedProject.longDescription}
                    </p>

                    {/* Stats/Metrics boxes */}
                    {selectedProject.metrics &&
                      selectedProject.metrics.length > 0 && (
                        <div className="mb-6 p-4 bg-brand/5 rounded-2xl border border-brand/10">
                          <span className="text-[9px] font-mono tracking-widest uppercase text-brand mb-2 block font-bold">
                            {lang === "EN"
                              ? "Core Features"
                              : "Principais Funcionalidades"}
                          </span>
                          <div className="space-y-1.5">
                            {selectedProject.metrics.map((metric, mIdx) => (
                              <div
                                key={mIdx}
                                className="flex items-center gap-1.5 text-xs text-gray-200"
                              >
                                <Flame className="w-3 h-3 text-brand" />
                                <span className="font-mono text-[11px]">
                                  {metric}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Tech Stacks */}
                    <div className="mb-6">
                      <span className="text-[9px] font-mono tracking-widest uppercase text-gray-500 mb-2 block">
                        Technologies Deployed
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] font-mono text-white bg-white/5 border border-white/10 px-2 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                    {selectedProject.demoUrl &&
                      selectedProject.demoUrl !== "#" && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-pointer bg-brand hover:bg-white text-dark-bg text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5 font-display transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>{content.visitLabel}</span>
                        </a>
                      )}
                    {selectedProject.githubUrl &&
                      selectedProject.githubUrl !== "#" && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-pointer bg-transparent text-white hover:bg-white/5 border border-white/10 hover:border-brand/40 text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5 font-display transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code Source</span>
                        </a>
                      )}
                    {selectedProject.figmaUrl &&
                      selectedProject.figmaUrl !== "#" && (
                        <a
                          href={selectedProject.figmaUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-pointer bg-transparent text-white hover:bg-white/5 border border-white/10 hover:border-brand/40 text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5 font-display transition-colors"
                        >
                          <Figma className="w-3.5 h-3.5" />
                          <span>Figma Design</span>
                        </a>
                      )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
