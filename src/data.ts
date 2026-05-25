import { Project, Skill, Service, TimelineStep } from "./types";

// Skill definition with custom neon colors
export const SKILLS: Skill[] = [
  { name: "HTML5", category: "frontend", iconName: "HTML", color: "#e34f26" },
  { name: "CSS3", category: "frontend", iconName: "CSS", color: "#264de4" },
  {
    name: "JavaScript",
    category: "frontend",
    iconName: "JS",
    color: "#f0db4f",
  },
  {
    name: "TypeScript",
    category: "frontend",
    iconName: "TS",
    color: "#3178c6",
  },
  { name: "React", category: "frontend", iconName: "React", color: "#61dafb" },
  {
    name: "React Native",
    category: "frontend",
    iconName: "Native",
    color: "#61bdfb",
  },
  { name: "Vite", category: "frontend", iconName: "Vite", color: "#646cff" },
  { name: "Sass", category: "frontend", iconName: "Sass", color: "#cc6699" },
  {
    name: "Bootstrap",
    category: "frontend",
    iconName: "Bootstrap",
    color: "#7856ac",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    iconName: "Tailwind",
    color: "#38bdf8",
  },
  {
    name: "Laravel",
    category: "frontend",
    iconName: "Laravel",
    color: "#ff2d20",
  },
  { name: "MySQL", category: "database", iconName: "Mysql", color: "#00758f" },
  { name: "GitHub", category: "tools", iconName: "Github", color: "#fff" },
  { name: "Figma", category: "design", iconName: "Figma", color: "#A259FF" },
  { name: "VS Code", category: "tools", iconName: "VScode", color: "#007acc" },
  { name: "Discord", category: "tools", iconName: "Discord", color: "#7289da" },
  { name: "ClickUp", category: "tools", iconName: "ClickUp", color: "#7b68ee" },
  { name: "", category: "", iconName: "Default", color: "#a98aff" },
];

export const PROJECTS_EN: Project[] = [
  {
    id: "solutionpets",
    title: "SolutionPets",
    subtitle: "Web Application",
    description:
      "Complete platform for appointment scheduling and veterinary care management, seamlessly connecting pet owners and veterinary clinics.",
    longDescription:
      "SolutionPets is a next-generation platform that aggregates specialized health, aesthetic, and boarding schedules for pets. It includes digital records, medication notifications, and interactive real-time tracking of treatment procedures, with high-performance dashboard analytics for clinic owners.",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
    ],
    category: "app",
    image: "/src/assets/images/solutionpets_mockup_1779539406777.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+12k active pets",
      "99.8% booking success rate",
      "4.9 App Store Rating",
    ],
  },
  {
    id: "projectultron",
    title: "Project Ultron VI",
    subtitle: "Academic Project",
    description:
      "A sophisticated graph theory explorer built for visually interpreting complex optimization search algorithms.",
    longDescription:
      "Ultron VI visualizes classical path-finding algorithms such as Dijkstra, A*, and BFS/DFS on dynamic user-drawn graphs. It provides frame-by-frame debug states, space-time complexity analysis, and interactive weight configurations to easily analyze algorithm behavior.",
    techStack: ["HTML5", "CSS3", "JavaScript", "D3.js", "Algorithms"],
    category: "website",
    image: "/src/assets/images/ultron_mockup_1779539421534.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    metrics: [
      "O(V+E) optimization runtime",
      "10+ pathfinding algorithms",
      "Perfect score in university thesis",
    ],
  },
  {
    id: "dashboardfinanceiro",
    title: "Dashboard Financeiro",
    subtitle: "Web Application",
    description:
      "Premium personal and enterprise financial control panel featuring real-time transaction tracking and rich predictions.",
    longDescription:
      "A comprehensive visual financial platform incorporating modern micro-frontend architecture. Features automated categorizations, smart recursive bill reminders, custom interactive Recharts graphics, balance forecast modeling, and encrypted data safety routines.",
    techStack: ["Next.js", "Chart.js", "Prisma", "Tailwind", "Recharts"],
    category: "app",
    image: "/src/assets/images/dashboard_mockup_1779539436219.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+45% planning accuracy",
      "99.9% bank-level secure sync",
      "< 100ms API response",
    ],
  },
  {
    id: "projectinclude",
    title: "Project Include",
    subtitle: "Social Platform",
    description:
      "Inclusive tech-focused social ecosystem crafted with Electron, enabling devs to share, co-work, and receive active mentoring.",
    longDescription:
      "Project Include bridges early-stage minority developers with industry leaders. It integrates real-time collaboration chats, paired visual markdown editors, task boards, automated peer-review modules, and interactive developer roadmaps.",
    techStack: ["Electron", "React", "Node.js", "Socket.IO", "Express"],
    category: "uiux",
    image: "/src/assets/images/project_include_mockup_1779539451503.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+5k tech mentors",
      "+15k projects curated",
      "Open Source Contribution",
    ],
  },
];

export const PROJECTS_PT: Project[] = [
  {
    id: "solutionpets",
    title: "SolutionPets",
    subtitle: "Aplicação Web",
    description:
      "Plataforma completa para agendamento e gestão de cuidados para pets, integrando tutores e profissionais.",
    longDescription:
      "SolutionPets é uma plataforma de última geração que agrega agendamentos especializados de saúde, estética e hospedagem para pets. Conta com prontuários digitais, alertas de medicamentos no celular, acompanhamento interativo de exames e um painel robusto para gestores de clínicas.",
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
    ],
    category: "app",
    image: "/src/assets/images/solutionpets_mockup_1779539406777.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+12k pets cadastrados",
      "99.8% de agendamentos bem-sucedidos",
      "Nota 4.9 na Apple Store",
    ],
  },
  {
    id: "projectultron",
    title: "Project Ultron VI",
    subtitle: "Projeto Acadêmico",
    description:
      "Explorador avançado de teoria dos grafos construído para interpretar visualmente algoritmos complexos de otimização de caminhos.",
    longDescription:
      "A sexta iteração da ferramenta Ultron simula algoritmos clássicos como Dijkstra, A* e BFS/DFS em grafos manipuláveis. Oferece visualização de estados passo a passo, análises de complexidade temporal integrada e redefinição interativa de pesos.",
    techStack: ["HTML5", "CSS3", "JavaScript", "D3.js", "Algoritmos"],
    category: "website",
    image: "/src/assets/images/ultron_mockup_1779539421534.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    metrics: [
      "Execução O(V+E) otimizada",
      "10+ algoritmos mapeados",
      "Nota máxima no TCC acadêmico",
    ],
  },
  {
    id: "dashboardfinanceiro",
    title: "Dashboard Financeiro",
    subtitle: "Aplicação Web",
    description:
      "Painel premium de controle de finanças pessoais e empresariais com relatórios dinâmicos e previsões inteligentes de caixa.",
    longDescription:
      "Completa aplicação que organiza finanças complexas de maneira elegante. Possui filtros inteligentes de despesas, alertas automatizados, projeções gráficas dinâmicas com Recharts e infraestrutura protegida com alto nível de integridade.",
    techStack: ["Next.js", "Chart.js", "Prisma", "Tailwind", "Recharts"],
    category: "app",
    image: "/src/assets/images/dashboard_mockup_1779539436219.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+45% precisão em planejamento",
      "Sincronização segura criptografada",
      "< 100ms tempo de resposta",
    ],
  },
  {
    id: "projectinclude",
    title: "Project Include",
    subtitle: "Rede Social",
    description:
      "Rede social voltada a desenvolvedores com foco em diversidade tecnológica, construída sob tecnologia Electron.",
    longDescription:
      "Project Include aproxima profissionais sêniores de desenvolvedores novatos pertencentes a grupos minoritários. Oferece chat ao vivo, editores colaborativos com suporte a markdown, quadro de vagas, revisão espontânea de códigos e trilhas de mentoria.",
    techStack: ["Electron", "React", "Node.js", "Socket.IO", "Express"],
    category: "uiux",
    image: "/src/assets/images/project_include_mockup_1779539451503.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    metrics: [
      "+5k mentores voluntários",
      "+15k projetos compartilhados",
      "Ecosistema 100% open source",
    ],
  },
];

export const SERVICES_EN: Service[] = [
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Design of intuitive interfaces and immersive digital experiences focused on usability, visual consistency, and meaningful interactions between brands and users.",
    iconName: "Compass",
    features: [
      "High-fidelity prototypes focused on modern user experiences",
      "Smart information architecture and user flow mapping",
      "Usability analysis and heuristic testing for interface optimization",
    ],
    gradient: "from-[#F472B6]/10 to-[#F472B6]/20",
    color: "#F472B6",
  },
  {
    id: "frontend",
    title: "Web Development",
    description:
      "Creation of modern platforms, websites, and web applications focused on performance, user experience, responsiveness, and high-impact fluid interfaces.",
    iconName: "Code",
    features: [
      "Modern applications built with React, Next.js, and TypeScript",
      "Advanced animations and interactive experiences using Framer Motion",
      "Scalable architecture optimized for SEO, semantics, and performance",
    ],
    gradient: "from-[#5eead4]/10 to-[#5eead4]/20",
    color: "#5eead4",
  },
  {
    id: "designsystems",
    title: "Design Systems",
    description:
      "Creating comprehensive token architectures and reusable, accessible component libraries that align both design and code environments.",
    iconName: "Layers",
    features: [
      "Figma-to-React atomic design foundations",
      "Cross-platform strict typography tokens",
      "Stark visual accessibility checks",
    ],
    gradient: "from-[#fdba74]/10 to-[#fdba74]/20",
    color: "#fdba74",
  },
  {
    id: "octasystem",
    title: "OctaSystem",
    description:
      "Structured construction of scalable visual and modular components to seamlessly unify design and engineering teams.",
    iconName: "OctaSystem",
    features: [
      "Custom web and mobile application development",
      "Smart integrations and custom APIs",
      "Modern architecture focused on performance and scalability",
    ],
    gradient: "from-[#2976D8]/10 to-[#7C4DFF]/20",
    color: "#2976D8",
  },
];

export const SERVICES_PT: Service[] = [
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Design de interfaces intuitivas e experiências digitais imersivas, com foco em usabilidade, consistência visual e interações que conectam marcas e usuários.",
    iconName: "Compass",
    features: [
      "Protótipos de alta fidelidade voltados para experiências modernas",
      "Arquitetura de informação inteligente e mapeamento de fluxos",
      "Análises de usabilidade e testes heurísticos para otimização de interfaces",
    ],
    gradient: "from-[#F472B6]/10 to-[#F472B6]/20",
    color: "#F472B6",
  },
  {
    id: "frontend",
    title: "Desenvolvimento Web",
    description:
      "Criação de plataformas, sites e aplicações web modernas com foco em performance, experiência do usuário, responsividade e interfaces fluidas de alto impacto visual.",
    iconName: "Code",
    features: [
      "Aplicações modernas com React, Vite.js e TypeScript",
      "Animações avançadas e experiências interativas com Framer Motion",
      "Arquitetura escalável, semântica e otimizada para SEO e performance",
    ],
    gradient: "from-[#5eead4]/10 to-[#5eead4]/20",
    color: "#5eead4",
  },
  {
    id: "designsystems",
    title: "Sistemas de Design",
    description:
      "Construção estruturada de componentes visuais e modulares escaláveis para unificar perfeitamente equipes de design e engenharia.",
    iconName: "Layers",
    features: [
      "Fundamentos atômicos mapeados do Figma ao React",
      "Manutenibilidade simples através de tokens globais",
      "Suporte total a múltiplas interfaces dinâmicas",
    ],
    gradient: "from-[#fdba74]/10 to-[#fdba74]/20",
    color: "#fdba74",
  },
  {
    id: "octasystem",
    title: "OctaSystem",
    description:
      "Desenvolvimento de sistemas sob demanda, plataformas web, aplicações mobile e integrações inteligentes para empresas que buscam escalabilidade, performance e inovação digital.",
    iconName: "OctaSystem",
    features: [
      "Desenvolvimento de sistemas web e mobile",
      "Integrações e APIs personalizadas",
      "Arquitetura moderna focada em performance e escalabilidade",
    ],
    gradient: "from-[#2976D8]/10 to-[#7C4DFF]/20",
    color: "#2976D8",
  },
];

export const TIMELINE_EN: TimelineStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "In-depth problem identification, stakeholder interviews, competitor benchmarking, and defining the core target audience.",
    iconName: "Eye",
    details: [
      "User personas matching",
      "Scope boundaries defining",
      "Competitive audit matrices",
    ],
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Drafting structure sitemaps, information flow architectures, technology choices, and creating visual wireframe layouts.",
    iconName: "Map",
    details: [
      "Structural wireframing",
      "Tech-stack configurations",
      "Milestones setup mapping",
    ],
  },
  {
    number: "03",
    title: "Design",
    description:
      "Creating high-fidelity interactive user interfaces, visual design guidelines, animations modeling, and validating with clients.",
    iconName: "Feather",
    details: [
      "Visual layout production",
      "Design token generation",
      "Prototype link delivery",
    ],
  },
  {
    number: "04",
    title: "Development",
    description:
      "Writing semantic React typescript modules, styling with Tailwind CSS utilities, and setting up motion states.",
    iconName: "Cpu",
    details: [
      "Responsive module building",
      "Framer motion layout loops",
      "Type-safe state hook engines",
    ],
  },
  {
    number: "05",
    title: "Tests & Delivery",
    description:
      "Carrying out cross-device visual test cycles, Lighthouse performance tuning, setting up build actions, and final launch.",
    iconName: "Rocket",
    details: [
      "Lighthouse 100/100 audits",
      "Browser compatibility trials",
      "Production-ready handoff",
    ],
  },
];

export const TIMELINE_PT: TimelineStep[] = [
  {
    number: "01",
    title: "Descoberta",
    description:
      "Entendimento detalhado e mapeamento do problema, entrevistas com stakeholders, benchmarking e definição exata do público alvo.",
    iconName: "Eye",
    details: [
      "Mapeamento de personas",
      "Definição de escopo comercial",
      "Análise de concorrentes direta",
    ],
  },
  {
    number: "02",
    title: "Planejamento",
    description:
      "Estruturação de sitemaps, fluxogramas de informação, definição da tecnologia de ponta e desenvolvimento de wireframes rápidos.",
    iconName: "Map",
    details: [
      "Arquitetura de fluxos principais",
      "Decisões arquitetônicas de front-end",
      "Definição de cronograma interativo",
    ],
  },
  {
    number: "03",
    title: "Design",
    description:
      "Criação de interfaces de altíssimo contato visual, protótipos navegáveis, transições animadas planejadas e validação heurística.",
    iconName: "Feather",
    details: [
      "Visual de alta fidelidade no Figma",
      "Implementação de biblioteca de tokens",
      "Aprovações rápidas de protótipos",
    ],
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "Escrita de código limpo com React + TypeScript e estilização rigorosa em Tailwind, garantindo modularidade de ponta.",
    iconName: "Cpu",
    details: [
      "Desenvolvimento mobile-first fluido",
      "Animações com Framer Motion",
      "Controle com types estritos",
    ],
  },
  {
    number: "05",
    title: "Testes & Entrega",
    description:
      "Testes rigorosos de responsividade, otimizações extremas de velocidade no Lighthouse, implantações CI/CD e lançamento em produção.",
    iconName: "Rocket",
    details: [
      "Ajuste total de métricas Core Web Vitals",
      "Verificações minuciosas em múltiplos browsers",
      "Configurações de infraestrutura final",
    ],
  },
];

export const TRANSLATIONS = {
  EN: {
    hero: {
      badge: "UI/UX DESIGNER & DEV",
      greeting: "Hello, I am",
      role: "Front-end Developer & UI/UX Designer",
      description:
        "Specialist in crafting premium, highly intuitive, and aesthetically stunning modern web experiences that seamlessly align user narrative with business goals.",
      ctaViewProjects: "View Projects",
      ctaContact: "Contact Me",
      metricsCompleted: "Projects Delivered",
      metricsExp: "Years Experience",
    },
    about: {
      sectionTitle: "About Me",
      bgTitle: "ABOUT",
      question: "Who is Lucas Ribeiro?",
      text1:
        "I am a specialized Front-end Engineer and UI/UX Designer passionate about turning concepts into premium interactive digital masterworks. By combining robust code, responsive designs, and beautiful visual balance, my works present seamless performance and premium brand value.",
      text2:
        "I work on web application development, API integrations, and system maintenance, collaborating closely with teams to build scalable, intuitive, and efficient solutions focused on performance and user experience.",
      tags: [
        "Focus on performance",
        "User-centered design",
        "Clean & scalable code",
        "Experience that converts",
      ],
      roleTitle: "UI/UX Designer & Front-end Developer",
      locationLabel: "Location",
      emailLabel: "Email",
      resumeButton: "Download Resume",
    },
    services: {
      sectionTitle: "What I Do",
      sectionSubtitle: "How I can help you scale",
      viewAll: "See all services",
    },
    projects: {
      sectionTitle: "Featured Projects",
      sectionSubtitle: "Creations I'm proud of",
      viewAll: "View all projects",
      filterAll: "All",
      filterWebsites: "Websites",
      filterApps: "Apps",
      filterUIUX: "UI/UX",
      detailsLabel: "View details",
      visitLabel: "Launch app",
    },
    process: {
      sectionTitle: "My Work Process",
      sectionSubtitle: "How we turn ideas into reality",
    },
    contact: {
      sectionTitle: "Let's Talk",
      sectionSubtitle: "Let's build something incredible together.",
      formName: "Name",
      formEmail: "Email Address",
      formMsg: "Message",
      formSend: "Send Message",
      formSending: "Sending email...",
      formSuccess:
        "Thank you! Your message was sent successfully. Lucas will get in touch shortly.",
      callBtn: "Schedule a Call",
      emailLabel: "Email",
      locationLabel: "Location",
      availLabel: "Availability",
      availStatus: "Ready for new challenges",
    },
    footer: {
      tagline: "Crafting the next wave of modern interfaces.",
      navHome: "Home",
      navAbout: "About",
      navSkills: "Skills",
      navServices: "Services",
      navProjects: "Projects",
      navContact: "Contact",
      copyright: "All rights reserved.",
    },
  },
  PT: {
    hero: {
      badge: "DESIGNER UI/UX & DEV",
      greeting: "Olá, eu sou",
      role: "Desenvolvedor Front-end & UI/UX Designer",
      description:
        "Especialista em criar interfaces modernas, intuitivas e experiências que conectam marcas e pessoas por meio de animações fluidas e código estruturado.",
      ctaViewProjects: "Ver projetos",
      ctaContact: "Entrar em contato",
      metricsCompleted: "Projetos concluídos",
      metricsExp: "Anos de experiência",
    },
    about: {
      sectionTitle: "Sobre mim",
      bgTitle: "SOBRE",
      question: "Quem é Lucas Ribeiro?",
      text1:
        "Sou um desenvolvedor Front-end apaixonado por transformar ideias em interfaces incríveis. Combinando design sofisticado, tecnologia de ponto e estratégia corporativa, dou vida a produtos digitais que entregam valor real aos usuários.",
      text2:
        "Atuo no desenvolvimento de aplicações web, integrações com APIs e manutenção de sistemas, trabalhando em colaboração com equipes para criar soluções escaláveis, intuitivas e eficientes, com foco em performance e experiência do usuário.",
      tags: [
        "Foco em performance",
        "Design centrado no usuário",
        "Código limpo e escalável",
        "Experiência que converte",
      ],
      roleTitle: "UI/UX Designer & Front-end Developer",
      locationLabel: "Localização",
      emailLabel: "Fale comigo",
      resumeButton: "Baixar currículo",
    },
    services: {
      sectionTitle: "Serviços",
      sectionSubtitle: "Como posso te ajudar",
      viewAll: "Ver todos os serviços",
    },
    projects: {
      sectionTitle: "Projetos em Destaque",
      sectionSubtitle: "Projetos que me orgulham",
      viewAll: "Ver todos os projetos",
      filterAll: "Todos",
      filterWebsites: "Websites",
      filterApps: "Aplicações",
      filterUIUX: "UI/UX",
      detailsLabel: "Ver projeto",
      visitLabel: "Acessar projeto",
    },
    process: {
      sectionTitle: "Meu Processo",
      sectionSubtitle: "Como trabalho do início ao fim",
    },
    contact: {
      sectionTitle: "Parcerias",
      sectionSubtitle: "Vamos criar algo incrível juntos?",
      formName: "Nome",
      formEmail: "Seu E-mail",
      formMsg: "Mensagem",
      formSend: "Enviar mensagem",
      formSending: "Enviando e-mail...",
      formSuccess:
        "Obrigado! Sua mensagem foi recebida com sucesso. Retornarei muito em breve!",
      callBtn: "Agendar uma call",
      emailLabel: "E-mail",
      locationLabel: "Localização",
      availLabel: "Disponibilidade",
      availStatus: "Aberto para novos projetos",
    },
    footer: {
      tagline: "Criando a próxima onda de interfaces digitais.",
      navHome: "Início",
      navAbout: "Sobre",
      navSkills: "Habilidades",
      navServices: "Serviços",
      navProjects: "Projetos",
      navContact: "Contato",
      copyright: "Todos os direitos reservados.",
    },
  },
};
