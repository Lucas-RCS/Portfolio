import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Lock,
  ShieldAlert,
  Key,
  Plus,
  Trash2,
  Check,
  FolderPlus,
  LayoutGrid,
  AlertCircle,
  Edit2,
  ArrowLeft,
  RefreshCw,
  LogOut,
} from "lucide-react";
import { Project } from "../types";
import { PROJECTS_EN, PROJECTS_PT } from "../data";

interface AdminPanelProps {
  lang: "EN" | "PT";
  projectsEN: Project[];
  projectsPT: Project[];
  setProjectsEN: (projects: Project[]) => void;
  setProjectsPT: (projects: Project[]) => void;
}

export default function AdminPanel({
  lang,
  projectsEN,
  projectsPT,
  setProjectsEN,
  setProjectsPT,
}: AdminPanelProps) {
  // Authentication states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("admin_auth") === "true";
  });
  const [authError, setAuthError] = useState("");

  // Active Management tab
  const [activeTab, setActiveTab] = useState<"list" | "add">("list");

  // Unified Bilingual Project Form States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [idSlug, setIdSlug] = useState("");
  const [category, setCategory] = useState<"all" | "development" | "uiux">(
    "development",
  );
  const [image, setImage] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [featured, setFeatured] = useState(false);
  const [techStackInput, setTechStackInput] = useState(""); // comma-separated

  // Portuguese Translation Inputs
  const [titlePT, setTitlePT] = useState("");
  const [subtitlePT, setSubtitlePT] = useState("");
  const [descPT, setDescPT] = useState("");
  const [longDescPT, setLongDescPT] = useState("");
  const [metricsPTInput, setMetricsPTInput] = useState(""); // comma-separated

  // English Translation Inputs
  const [titleEN, setTitleEN] = useState("");
  const [subtitleEN, setSubtitleEN] = useState("");
  const [descEN, setDescEN] = useState("");
  const [longDescEN, setLongDescEN] = useState("");
  const [metricsENInput, setMetricsENInput] = useState(""); // comma-separated

  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Deletion confirmation state
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmInputText, setConfirmInputText] = useState("");

  // Go back to the portfolio site
  const handleBackToSite = () => {
    window.location.href = "/";
  };

  // Handle Log-in Authenticating
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const validUser = username === import.meta.env.VITE_ADMIN_USER;
    const validPass = hashHex === import.meta.env.VITE_ADMIN_HASH;

    if (validUser && validPass) {
      sessionStorage.setItem("admin_auth", "true");
      setIsLoggedIn(true);
      setAuthError("");
    } else {
      setAuthError(
        lang === "EN" ? "Invalid credentials." : "Credenciais inválidas.",
      );
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    setIsLoggedIn(false);
    window.location.href = "/";
  };

  // Sync state with server JSON database
  const syncWithDatabase = async (
    updatedEN: Project[],
    updatedPT: Project[],
  ) => {
    setIsSaving(true);
    try {
      localStorage.setItem("lucas_projects_en", JSON.stringify(updatedEN));
      localStorage.setItem("lucas_projects_pt", JSON.stringify(updatedPT));
      setProjectsEN(updatedEN);
      setProjectsPT(updatedPT);
    } finally {
      setIsSaving(false);
    }
  };

  // Initiate project editing
  const handleStartEdit = (projectId: string) => {
    const projEN = projectsEN.find((p) => p.id === projectId);
    const projPT = projectsPT.find((p) => p.id === projectId);

    if (!projEN || !projPT) return;

    setEditingId(projectId);
    setIdSlug(projEN.id);
    setCategory(projEN.category);
    setImage(projEN.image || "");
    setDemoUrl(projEN.demoUrl || "");
    setGithubUrl(projEN.githubUrl || "");
    setFeatured(projEN.featured || false);
    setTechStackInput(projEN.techStack.join(", "));

    // English setup
    setTitleEN(projEN.title);
    setSubtitleEN(projEN.subtitle || "");
    setDescEN(projEN.description || "");
    setLongDescEN(projEN.longDescription || "");
    setMetricsENInput((projEN.metrics || []).join(", "));

    // Portuguese setup
    setTitlePT(projPT.title);
    setSubtitlePT(projPT.subtitle || "");
    setDescPT(projPT.description || "");
    setLongDescPT(projPT.longDescription || "");
    setMetricsPTInput((projPT.metrics || []).join(", "));

    setFormError("");
    setFormSuccess(false);
    setActiveTab("add"); // Switch to editor template tab
  };

  // Cancel edit mode
  const handleCancelForm = () => {
    setEditingId(null);
    clearFormFields();
    setActiveTab("list");
  };

  // Reset form inputs helper
  const clearFormFields = () => {
    setIdSlug("");
    setCategory("development");
    setImage("");
    setDemoUrl("");
    setGithubUrl("");
    setFeatured(false);
    setTechStackInput("");

    setTitlePT("");
    setSubtitlePT("");
    setDescPT("");
    setLongDescPT("");
    setMetricsPTInput("");

    setTitleEN("");
    setSubtitleEN("");
    setDescEN("");
    setLongDescEN("");
    setMetricsENInput("");
  };

  // Trigger Safe Projects Deletion (after written verification matches)
  const handleVerifyAndDelete = async (projectId: string) => {
    const textStr = confirmInputText.trim().toUpperCase();
    if (textStr !== "DELETE" && textStr !== "DELETAR") return;

    const updatedEN = projectsEN.filter((p) => p.id !== projectId);
    const updatedPT = projectsPT.filter((p) => p.id !== projectId);

    await syncWithDatabase(updatedEN, updatedPT);

    setConfirmDeleteId(null);
    setConfirmInputText("");
  };

  // Revert and repair JSON database manually back to baseline models
  const handleResetDatabase = async () => {
    const confirmMessage =
      lang === "EN"
        ? "Are you sure you want to restore the repository database back to its original default projects?"
        : "Tem certeza que deseja restaurar o banco de dados de volta para os projetos originais?";

    if (!window.confirm(confirmMessage)) return;

    await syncWithDatabase(PROJECTS_EN, PROJECTS_PT);
    setFormSuccess(true);
    setActiveTab("list");
  };

  // Create or Update Form submission handler
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess(false);

    // Dynamic validations
    if (!idSlug) {
      setFormError(
        lang === "EN"
          ? "Please supply a unique Project ID slug."
          : "Insira um identificador único de slug.",
      );
      return;
    }
    if (!titlePT || !titleEN) {
      setFormError(
        lang === "EN"
          ? "Please fill out both English and Portuguese project titles."
          : "Preencha o título do projeto em ambos os idiomas.",
      );
      return;
    }

    const finalSlug = idSlug.toLowerCase().replace(/[^a-z0-9-]/g, "-");

    // Duplicate ID checks (only when creating a new project, not when editing)
    if (!editingId && projectsEN.some((p) => p.id === finalSlug)) {
      setFormError(
        lang === "EN"
          ? "A project with this ID slug already exists."
          : "Um projeto com este ID slug já existe.",
      );
      return;
    }

    const techStack = techStackInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const metricsEN = metricsENInput
      .split(",")
      .map((m) => m.trim())
      .filter((m) => m.length > 0);

    const metricsPT = metricsPTInput
      .split(",")
      .map((m) => m.trim())
      .filter((m) => m.length > 0);

    const defaultImage =
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";

    const cleanImage = image.trim() || defaultImage;

    const newProjectEN: Project = {
      id: editingId ? editingId : finalSlug,
      title: titleEN,
      subtitle:
        subtitleEN ||
        (category === "development"
          ? "Web Application"
          : category === "uiux"
            ? "UI/UX Design"
            : "Figma Prototype"),
      description: descEN,
      longDescription: longDescEN,
      techStack,
      category,
      image: cleanImage,
      demoUrl: demoUrl.trim() || "#",
      githubUrl: githubUrl.trim() || "#",
      featured,
      metrics: metricsEN,
    };

    const newProjectPT: Project = {
      id: editingId ? editingId : finalSlug,
      title: titlePT,
      subtitle:
        subtitlePT ||
        (category === "development"
          ? "Aplicação Web"
          : category === "uiux"
            ? "UI/UX Design"
            : "Prototype Figma"),
      description: descPT,
      longDescription: longDescPT,
      techStack,
      category,
      image: cleanImage,
      demoUrl: demoUrl.trim() || "#",
      githubUrl: githubUrl.trim() || "#",
      featured,
      metrics: metricsPT,
    };

    let updatedEN: Project[];
    let updatedPT: Project[];

    if (editingId) {
      // Edit mode
      updatedEN = projectsEN.map((p) =>
        p.id === editingId ? newProjectEN : p,
      );
      updatedPT = projectsPT.map((p) =>
        p.id === editingId ? newProjectPT : p,
      );
    } else {
      // Create mode
      updatedEN = [...projectsEN, newProjectEN];
      updatedPT = [...projectsPT, newProjectPT];
    }

    await syncWithDatabase(updatedEN, updatedPT);

    setEditingId(null);
    clearFormFields();
    setFormSuccess(true);
    setActiveTab("list");
  };

  return (
    <div className="w-full min-h-screen bg-[#0e0e11] text-[#e2e2e5] font-sans selection:bg-brand/35 selection:text-white relative">
      {/* Dynamic star grid background */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-15">
        <div className="absolute inset-0 bg-[#000000]/70" />
        <div className="w-full h-full bg-[linear-gradient(rgba(169,138,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(169,138,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-20 flex flex-col justify-start min-h-screen">
        {/* Top Control Back buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12 border-b border-white/5 pb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBackToSite}
              className="px-4 py-2 bg-white/5 hover:bg-brand/10 border border-white/10 hover:border-brand/40 text-xs text-gray-300 hover:text-brand rounded-full transition-all flex items-center gap-2 font-mono cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                {lang === "EN" ? "Portfolio Website" : "Voltar ao Portfólio"}
              </span>
            </button>

            {isLoggedIn && (
              <span className="text-xs px-3 py-1 bg-brand/10 border border-brand/20 text-brand rounded-full font-mono uppercase tracking-widest font-bold">
                {lang === "EN" ? "Identity verified" : "Modo Operador"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center">
              <Lock className="w-4 h-4 text-brand" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-display font-medium text-white tracking-wide">
                Painel
              </h1>
              <span className="text-[10px] font-mono text-gray-500 uppercase block">
                {lang === "EN"
                  ? "PROJECT MANAGEMENT TERMINAL v2.5"
                  : "CONSOLE DE ADMINISTRAÇÃO v2.5"}
              </span>
            </div>
          </div>
        </div>

        {/* Authentication Wall Screen */}
        {!isLoggedIn ? (
          <div className="max-w-md w-full mx-auto my-auto p-8 bg-[#16161a] border border-white/5 hover:border-brand/20 rounded-[2.5rem] shadow-2xl relative text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center">
              <Key className="w-6 h-6 text-brand" />
            </div>

            <h2 className="text-2xl font-display font-medium text-white mb-2 mt-4">
              {lang === "EN" ? "Database Console" : "Acesso Administrador"}
            </h2>

            {authError && (
              <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-start gap-2 text-left">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                  {lang === "EN" ? "Username" : "Usuário"}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="user"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand transition-all font-mono"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                  {lang === "EN" ? "Password" : "Senha"}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand transition-all font-mono"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-4 bg-brand hover:bg-white text-dark-bg font-bold rounded-xl text-xs md:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer font-display"
              >
                <Lock className="w-4 h-4" />
                <span>
                  {lang === "EN" ? "Authorize Gateway" : "Validar Identidade"}
                </span>
              </button>
            </form>
          </div>
        ) : (
          /* ================= ACTIVE MANAGEMENT WORKSPACE ================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Controls tab */}
            <div className="lg:col-span-3 bg-[#131316] border border-white/5 rounded-[2rem] p-5 space-y-3">
              <button
                onClick={() => {
                  setActiveTab("list");
                  setFormError("");
                }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-xs md:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === "list"
                    ? "bg-brand/10 text-brand border border-brand/20 font-bold"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>
                  {lang === "EN"
                    ? "Active Digital Works"
                    : "Projetos Registrados"}
                </span>
                <span className="ml-auto text-xs px-2 py-0.5 rounded bg-white/5 font-mono">
                  {projectsEN.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("add");
                  setEditingId(null);
                  clearFormFields();
                  setFormError("");
                }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 text-xs md:text-sm font-medium transition-all cursor-pointer ${
                  activeTab === "add" && !editingId
                    ? "bg-brand/10 text-brand border border-brand/20 font-bold"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <FolderPlus className="w-4 h-4" />
                <span>
                  {lang === "EN" ? "Create New Project" : "Adicionar Módulo"}
                </span>
              </button>

              {editingId && (
                <div className="p-3 bg-brand/5 border border-brand/20 text-xs text-brand rounded-xl font-mono flex items-center gap-2">
                  <Edit2 className="w-3.5 h-3.5 animate-pulse" />
                  <span>
                    {lang === "EN" ? "Currently Editing" : "Modo Edição Ativo"}
                  </span>
                </div>
              )}

              {/* Informative server metrics logs */}
              <div className="pt-4 border-t border-white/5 p-2 space-y-2 mt-6">
                <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-wider">
                  Server Databases Feed
                </span>
                <div className="flex justify-between text-[11px] font-mono text-gray-400 font-sans">
                  <span>Connection:</span>
                  <span className="text-green-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 block animate-pulse" />
                    ONLINE
                  </span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-gray-400 font-sans">
                  <span>Total Nodes:</span>
                  <span className="text-brand">
                    {projectsEN.length * 2} nodes
                  </span>
                </div>

                {/* <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleResetDatabase}
                    className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/15 hover:border-red-500/30 text-[10px] font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer font-bold flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>
                      {lang === "EN"
                        ? "Restore Default Projects"
                        : "Restaurar Padrões"}
                    </span>
                  </button>
                </div> */}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/15 hover:border-red-500/30 text-[10px] font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer font-bold flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{lang === "EN" ? "Logout" : "Sair"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Main Action Work Canvas */}
            <div className="lg:col-span-9 bg-[#131316] border border-white/5 rounded-[2rem] p-6 md:p-8 min-h-[500px]">
              {/* Tab 1: List Projects with Edit and Secure Delete features */}
              {activeTab === "list" && (
                <div className="space-y-6 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-display font-medium text-white mb-2">
                        {lang === "EN"
                          ? "Master Projects Directory"
                          : "Diretório de Projetos Ativos"}
                      </h3>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed">
                        {lang === "EN"
                          ? "This list parses active portfolios across EN/PT views. Use options below to edit codes or delete records."
                          : "Projetos sincronizados com o banco em nuvem da página principal. Modifique ou exclua permanentemente."}
                      </p>
                    </div>

                    {isSaving && (
                      <div className="text-xs text-brand font-mono flex items-center gap-1.5 animate-pulse shrink-0 bg-brand/10 px-3 py-1.5 rounded-full">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>
                          {lang === "EN" ? "Syncing..." : "Salvando..."}
                        </span>
                      </div>
                    )}
                  </div>

                  {formSuccess && (
                    <div className="p-4 bg-green-500/10 border border-green-500/20 text-xs text-green-400 rounded-2xl flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>
                        {lang === "EN"
                          ? "Database status successfully updated!"
                          : "Alterações gravadas no servidor com sucesso!"}
                      </span>
                    </div>
                  )}

                  {/* Render Projects List */}
                  <div className="space-y-3.5">
                    {projectsEN.map((projectEN) => {
                      const projectPT =
                        projectsPT.find((p) => p.id === projectEN.id) ||
                        projectEN;
                      const isConfirmingDelete =
                        confirmDeleteId === projectEN.id;

                      return (
                        <div
                          key={projectEN.id}
                          className="p-4 rounded-2xl bg-black/30 border border-white/5 flex flex-col gap-4 hover:border-white/10 transition-all"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                              <img
                                src={projectEN.image}
                                alt="thumbnail"
                                className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=60&q=60";
                                }}
                              />
                              <div className="min-w-0">
                                <span className="text-[9px] font-mono text-brand font-bold bg-brand/5 px-2 py-0.5 rounded uppercase tracking-wider">
                                  {projectEN.category}
                                </span>
                                <h4 className="text-sm font-semibold text-white truncate mt-1">
                                  {projectEN.title}{" "}
                                  <span className="text-gray-500">
                                    / {projectPT.title}
                                  </span>
                                </h4>
                                <p className="text-[10px] font-mono text-gray-500 truncate">
                                  ID: {projectEN.id}
                                </p>
                              </div>
                            </div>

                            {/* Options Row */}
                            <div className="flex items-center gap-2 shrink-0">
                              {projectEN.featured && (
                                <span className="hidden sm:inline-block text-[9px] font-mono bg-brand/10 text-brand px-2 py-0.5 rounded border border-brand/20 uppercase font-bold">
                                  FEATURED
                                </span>
                              )}

                              {/* Edit triggers button */}
                              <button
                                onClick={() => handleStartEdit(projectEN.id)}
                                className="p-2 sm:px-3 sm:py-1.5 bg-white/5 hover:bg-brand hover:text-dark-bg text-gray-300 rounded-xl transition-all cursor-pointer text-xs font-mono flex items-center gap-1.5"
                                title="Edit properties"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Edit</span>
                              </button>

                              {/* Trigger Confirmation panel */}
                              {!isConfirmingDelete && (
                                <button
                                  onClick={() => {
                                    setConfirmDeleteId(projectEN.id);
                                    setConfirmInputText("");
                                  }}
                                  className="p-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl border border-red-500/20 transition-all cursor-pointer"
                                  title="Delete Project"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Interactive deletion confirmation screen */}
                          {isConfirmingDelete && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="p-4 bg-red-950/20 border border-red-500/20 rounded-xl text-left space-y-3"
                            >
                              <div className="flex items-center gap-2 text-xs text-red-400 font-mono">
                                <ShieldAlert className="w-4 h-4 shrink-0" />
                                <span>
                                  {lang === "EN"
                                    ? `Type "DELETE" to permanently erase this project database node`
                                    : `Digite "DELETAR" para confirmar a exclusão definitiva de todo o histórico.`}
                                </span>
                              </div>

                              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                <input
                                  type="text"
                                  placeholder={
                                    lang === "EN"
                                      ? "Type DELETE to verify"
                                      : "Digite DELETAR para autorizar"
                                  }
                                  value={confirmInputText}
                                  onChange={(e) =>
                                    setConfirmInputText(e.target.value)
                                  }
                                  className="bg-black/40 border border-red-500/30 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono flex-grow"
                                />

                                <div className="flex gap-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-3.5 py-2 bg-white/5 border border-white/15 text-xs text-gray-400 hover:text-white rounded-xl cursor-pointer"
                                  >
                                    {lang === "EN" ? "Cancel" : "Voltar"}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={(() => {
                                      const text = confirmInputText
                                        .trim()
                                        .toUpperCase();
                                      return (
                                        text !== "DELETE" && text !== "DELETAR"
                                      );
                                    })()}
                                    onClick={() =>
                                      handleVerifyAndDelete(projectEN.id)
                                    }
                                    className="px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:hover:bg-red-600 text-white font-mono text-xs font-bold rounded-xl transition-opacity flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Erase Permanent</span>
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      );
                    })}

                    {projectsEN.length === 0 && (
                      <div className="text-center py-16 bg-white/[0.01] rounded-[2rem] border border-dashed border-white/5">
                        <p className="text-xs font-mono text-gray-500">
                          {lang === "EN"
                            ? "No projects loaded in DB directory. Click Add New to start."
                            : "Nenhum projeto cadastrado no banco. Clique na aba ao lado para começar."}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 2: Add or Edit Form Fields */}
              {activeTab === "add" && (
                <form
                  onSubmit={handleProjectSubmit}
                  className="space-y-6 text-left"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <h4 className="text-lg font-display font-medium text-white">
                        {editingId
                          ? lang === "EN"
                            ? `Edit Project: ${editingId}`
                            : `Editar Projeto: ${editingId}`
                          : lang === "EN"
                            ? "Configure New Digital Work"
                            : "Cadastrar Novo Módulo"}
                      </h4>
                      <p className="text-xs text-gray-400 font-sans mt-1">
                        {lang === "EN"
                          ? "This panel registers parameters for both Portuguese and English views instantly."
                          : "Este formulário popula simultaneamente as páginas de português e inglês."}
                      </p>
                    </div>

                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancelForm}
                        className="px-3 py-1.5 bg-white/5 border border-white/10 hover:border-brand text-[10px] text-gray-400 hover:text-brand font-mono uppercase rounded-lg cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  {formError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-xs text-red-400 rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* 1. Global Technical details box */}
                  <div className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl space-y-4">
                    <span className="text-[10px] font-mono text-brand uppercase tracking-wider block font-bold">
                      Section 1: Technical Configurations
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Project ID Slug (Unique, lowercase, hyphens only) *
                        </label>
                        <input
                          type="text"
                          required
                          disabled={!!editingId} // Disable slug rewriting under edit mode
                          value={idSlug}
                          onChange={(e) =>
                            setIdSlug(
                              e.target.value
                                .toLowerCase()
                                .replace(/[^a-z0-9-]/g, "-"),
                            )
                          }
                          placeholder="e.g. lucas-recharts-dashboard"
                          className="w-full bg-black/40 border border-white/10 disabled:opacity-40 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Category Type *
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value as any)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        >
                          <option value="app">
                            {lang === "EN"
                              ? "Web Application"
                              : "Aplicação Web"}
                          </option>
                          <option value="website">
                            {lang === "EN"
                              ? "Specialist Website"
                              : "Website / Landing"}
                          </option>
                          <option value="uiux">
                            {lang === "EN"
                              ? "UI/UX Design"
                              : "Protótipo / UX Design"}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Image Asset URL (Unsplash, etc.)
                        </label>
                        <input
                          type="text"
                          value={image}
                          onChange={(e) => setImage(e.target.value)}
                          placeholder="Leave empty for default visual asset or paste URL"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Deploy tech tags (Comma-separated)
                        </label>
                        <input
                          type="text"
                          value={techStackInput}
                          onChange={(e) => setTechStackInput(e.target.value)}
                          placeholder="React, Next.js, Recharts, Tailwind CSS"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Active Demo URL
                        </label>
                        <input
                          type="text"
                          value={demoUrl}
                          onChange={(e) => setDemoUrl(e.target.value)}
                          placeholder="e.g. https://demo.lucasribeiro.dev.br"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Github Code Link
                        </label>
                        <input
                          type="text"
                          value={githubUrl}
                          onChange={(e) => setGithubUrl(e.target.value)}
                          placeholder="https://github.com/username/project"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={featured}
                        onChange={(e) => setFeatured(e.target.checked)}
                        className="w-4 h-4 rounded border-white/10 text-brand focus:ring-brand bg-black/40 cursor-pointer"
                      />
                      <label
                        htmlFor="featured"
                        className="text-xs text-gray-350 select-none cursor-pointer"
                      >
                        {lang === "EN"
                          ? "Mark as FEATURED PROJECT on homepage"
                          : "Marcar como PROJETO EM DESTAQUE na home"}
                      </label>
                    </div>
                  </div>

                  {/* 2. Double Translation values column */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* PORTUGUESE */}
                    <div className="p-5 bg-brand/[0.01] border border-brand/5 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] px-2 py-0.5 rounded bg-brand/10 text-brand font-mono font-bold">
                          PT
                        </span>
                        <span className="text-xs font-semibold text-gray-200">
                          {lang === "EN"
                            ? "Portuguese Content"
                            : "Versão em Português"}
                        </span>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Título do Projeto *
                        </label>
                        <input
                          type="text"
                          value={titlePT}
                          onChange={(e) => setTitlePT(e.target.value)}
                          placeholder="e.g. Solução de Vendas"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Subtítulo do Cartão
                        </label>
                        <input
                          type="text"
                          value={subtitlePT}
                          onChange={(e) => setSubtitlePT(e.target.value)}
                          placeholder="e.g. Aplicação Web / Website"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Descrição Curta (Grid)
                        </label>
                        <textarea
                          rows={2}
                          value={descPT}
                          onChange={(e) => setDescPT(e.target.value)}
                          placeholder="Descrição rápida de duas linhas para exibição no card de projetos"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Descrição Longa (Modal Detalhado)
                        </label>
                        <textarea
                          rows={4}
                          value={longDescPT}
                          onChange={(e) => setLongDescPT(e.target.value)}
                          placeholder="Descreva metas de negócios, desafios de design, etc."
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-sans"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Métricas de Sucesso (Separadas por vírgula)
                        </label>
                        <input
                          type="text"
                          value={metricsPTInput}
                          onChange={(e) => setMetricsPTInput(e.target.value)}
                          placeholder="Projetado para 5k usuários, +150% de engajamento"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>
                    </div>

                    {/* ENGLISH */}
                    <div className="p-5 bg-blue-500/[0.01] border border-blue-500/5 rounded-2xl space-y-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-450 font-mono font-bold">
                          EN
                        </span>
                        <span className="text-xs font-semibold text-gray-200">
                          English Content Version
                        </span>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Project Title *
                        </label>
                        <input
                          type="text"
                          value={titleEN}
                          onChange={(e) => setTitleEN(e.target.value)}
                          placeholder="e.g. Sales Optimizer"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Card Subtitle
                        </label>
                        <input
                          type="text"
                          value={subtitleEN}
                          onChange={(e) => setSubtitleEN(e.target.value)}
                          placeholder="e.g. Web Application / Website Prototype"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Short Description (Grid Card)
                        </label>
                        <textarea
                          rows={2}
                          value={descEN}
                          onChange={(e) => setDescEN(e.target.value)}
                          placeholder="Brief description showing on the dynamic grid layout space"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Long Description (Detailed Modal View)
                        </label>
                        <textarea
                          rows={4}
                          value={longDescEN}
                          onChange={(e) => setLongDescEN(e.target.value)}
                          placeholder="Elaborate details (benchmarks, performance metrics, client results...)"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand font-sans"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 block">
                          Performance Metrics (Comma-separated)
                        </label>
                        <input
                          type="text"
                          value={metricsENInput}
                          onChange={(e) => setMetricsENInput(e.target.value)}
                          placeholder="99.9% uptime validation, <50ms load time"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs md:text-sm text-white focus:outline-none focus:border-brand"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit controls row */}
                  <div className="flex items-center gap-4 pt-6 border-t border-white/5 justify-end">
                    <button
                      type="button"
                      onClick={handleCancelForm}
                      className="cursor-pointer text-xs md:text-sm font-semibold text-gray-400 hover:text-white px-6 py-2.5 bg-transparent border border-white/10 rounded-xl transition-all"
                    >
                      {lang === "EN" ? "Cancel" : "Cancelar"}
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="cursor-pointer text-xs md:text-sm font-semibold text-dark-bg bg-brand hover:bg-white px-8 py-2.5 rounded-xl font-display transition-all shadow-md flex items-center gap-2 disabled:opacity-55"
                    >
                      {isSaving ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>
                            {lang === "EN"
                              ? "Syncing..."
                              : "Gravando no Banco..."}
                          </span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>
                            {editingId
                              ? lang === "EN"
                                ? "Save Project Details"
                                : "Salvar Alterações"
                              : lang === "EN"
                                ? "Publish Project Module"
                                : "Publicar e Salvar"}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
