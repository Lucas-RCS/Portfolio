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
  { name: "Figma", category: "design", iconName: "Figma", color: "#A259FF" },
  { name: "GitHub", category: "tools", iconName: "Github", color: "#fff" },
  { name: "VS Code", category: "tools", iconName: "VScode", color: "#007acc" },
  { name: "Discord", category: "tools", iconName: "Discord", color: "#7289da" },
  { name: "ClickUp", category: "tools", iconName: "ClickUp", color: "#7b68ee" },
  { name: "", category: "", iconName: "Default", color: "#a98aff" },
];

export const PROJECTS_EN: Project[] = [
  {
    id: "solutionpets",
    title: "Solution Pets",
    subtitle: "Mobile App & IoT",
    description:
      "Mobile application integrated with a smart automatic pet feeder powered by ESP32, enabling remote feeding management through automation and real-time monitoring.",

    longDescription:
      "Solution Pets was a graduation project focused on building an intelligent pet feeding automation system. The project integrates a mobile application developed with React Native and a physical prototype powered by ESP32, allowing remote schedule control, feeding monitoring, food stock management, and real-time communication through a Node.js API.",

    techStack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "ESP32",
      "MongoDB",
      "REST API",
    ],
    category: "development",
    image: "/src/assets/images/soluction_pets.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/Solution Pets",
    featured: true,
    metrics: [
      "Full integration between mobile application and IoT hardware",
      "Real-time remote feeding schedule management",
      "Academic project focused on automation and pet quality of life",
    ],
  },
  {
    id: "include",
    title: "Include",
    subtitle: "Desktop Social Platform",
    description:
      "Desktop social platform developed for developers to share ideas, interact, and simulate a collaborative social environment without the use of traditional databases.",

    longDescription:
      "Include was an academic project focused on creating a social network experience for developers using a desktop-based architecture. The application was built with React and TypeScript, while Electron was used to generate the desktop application environment. Due to academic restrictions, no traditional database could be used, leading to the development of a temporary in-memory data management system through a C# API responsible for handling application data during runtime.",

    techStack: ["React", "TypeScript", "Electron", "C#", "REST API"],
    category: "development",
    image: "/src/assets/images/include.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/include-frontend",
    featured: true,
    metrics: [
      "Desktop social platform focused on developer interaction",
      "Temporary in-memory data persistence without databases",
      "Integration between React frontend and C# backend API",
    ],
  },
  {
    id: "ultron-v1",
    title: "Project Ultron v1",
    subtitle: "Artificial Intelligence Project",
    description:
      "Academic project developed to study search algorithms using hexagonal grids for intelligent route calculation.",
    longDescription:
      "Project Ultron v1 was an academic project focused on studying Artificial Intelligence and search algorithms applied to path navigation. The system was developed using Python with a focus on simulating movement within hexagonal grids, allowing the calculation of the best route between different map points through basic pathfinding algorithms and route analysis.",
    techStack: ["Python", "Pathfinding", "Artificial Intelligence"],
    category: "development",
    image: "/src/assets/images/project_ultron.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/Project_Ultron",
    featured: true,
    metrics: [
      "Simulation of search algorithms using hexagonal grids",
      "Intelligent route calculation between multiple points",
      "Academic project focused on Artificial Intelligence fundamentals",
    ],
  },
  {
    id: "health-ui",
    title: "Landing Page Health",
    subtitle: "UI/UX Design Concept",
    description:
      "Healthcare-focused interface concept combining news, educational content, and modern digital experiences into a single platform.",
    longDescription:
      "A conceptual UI/UX project focused on creating a modern digital experience for the healthcare industry. The project consisted of an institutional landing page designed with both informational and educational purposes, including a blog section for medical news and updates, as well as a dedicated digital university area containing study and learning materials. The main focus was building a clean, accessible, and intuitive user experience.",
    techStack: ["Figma", "UI Design", "UX Design", "Prototyping"],
    category: "uiux",
    image: "/src/assets/images/landing_page.jpg",
    demoUrl:
      "https://www.figma.com/design/YTGCkhJcrLJx7CYSjdst0A/Landing-Page-Health?node-id=0-1&t=4siivtzGc6isobMB-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Modern healthcare-focused landing page",
      "User experience focused on accessibility and content organization",
      "Visual structure for news blog and educational platform",
    ],
  },
  {
    id: "cartao-saude",
    title: "Cartão Saúde",
    subtitle: "Mobile UI/UX Prototype",
    description:
      "Mobile application prototype developed for ERPMed focused on digital management of healthcare benefits, medical guides, and accredited networks.",
    longDescription:
      "Health Card was a UI/UX prototyping project developed for ERPMed with the goal of modernizing the digital experience for healthcare benefit card users. The application was designed to centralize features such as medical guide management, accredited network consultation, digital card visualization, and quick access to essential platform services. Built to integrate with ERPMed’s digital ecosystem, the project focused on creating a modern, intuitive, and accessible interface to simplify the daily experience for beneficiaries. More information about the company can be found at erpmed.com.br.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Mobile Design",
      "Prototyping",
    ],
    category: "uiux",
    image: "/src/assets/images/erpmed_app.jpg",
    demoUrl:
      "https://www.figma.com/design/L2caE0tIHBXt2kno939XJM/ERPMed-App?node-id=139-719&t=cOFta6lnSSyBOSP6-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Mobile prototype focused on healthcare benefits",
      "User experience designed for accessibility and usability",
      "Centralized medical guides, digital card, and accredited network",
    ],
  },
  {
    id: "drivers-platform",
    title: "Driver's",
    subtitle: "Web & Mobile UI/UX Prototype",
    description:
      "Web platform and mobile application prototype focused on driver management, tourist routes, and client ride requests.",
    longDescription:
      "Driver’s was a UI/UX prototyping project focused on mobility and tourist route management. The project consisted of a web administrative platform for managing drivers, routes, and scheduling, alongside a mobile application designed for customers to request rides and track services. The main goal was creating a modern, intuitive, and accessible experience for both administrators and end users.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Mobile Design",
      "Dashboard Design",
    ],
    category: "uiux",
    image: "/src/assets/images/drivers.jpg",
    demoUrl:
      "https://www.figma.com/design/Czg5x9DkDvZX9SqSdp6Q9U/Mobile-Web-Drivers?node-id=108-80&t=L5vYP6GrBLCrfZMF-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Platform prototype for driver and route management",
      "Integrated experience between web dashboard and mobile application",
      "Modern interface focused on mobility and tourism",
    ],
  },
  {
    id: "bookstore",
    title: "BookStore",
    subtitle: "Academic UI/UX Prototype",
    description:
      "Academic interface prototyping project for interactive kiosks combining a digital library and cafeteria experience into a single platform.",
    longDescription:
      "BookStore was an academic UI/UX project developed to create an interface designed for interactive physical kiosks. The proposal combined a digital library environment with cafeteria features, allowing users to browse books, access detailed information about titles, and place orders directly through the system. The project's main focus was building an intuitive, modern, and accessible self-service experience.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Kiosk Interface",
      "Prototyping",
    ],
    category: "uiux",
    image: "/src/assets/images/bookstore.jpg",
    demoUrl:
      "https://www.figma.com/design/wkYik4ltkL1IbXF0wg7DEq/BookStore?node-id=2-4&t=3V93WDdSVnB96CgE-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Interface designed for interactive physical kiosks",
      "Integration between digital library and cafeteria",
      "Experience focused on self-service and usability",
    ],
  },
];

export const PROJECTS_PT: Project[] = [
  {
    id: "solutionpets",
    title: "Solution Pets",
    subtitle: "Aplicativo Mobile & IoT",
    description:
      "Aplicativo mobile integrado a um alimentador automático inteligente desenvolvido com ESP32, permitindo o gerenciamento remoto da alimentação de pets através de automação e monitoramento em tempo real.",
    longDescription:
      "Solution Pets foi um projeto de Trabalho de Graduação focado na criação de um sistema inteligente para automação alimentar de animais de estimação. O projeto integra um aplicativo mobile desenvolvido em React Native com um protótipo físico baseado em ESP32, permitindo controle remoto de horários, monitoramento de alimentação, gerenciamento de estoque de ração e comunicação em tempo real através de uma API Node.js.",
    techStack: [
      "React Native",
      "TypeScript",
      "Node.js",
      "ESP32",
      "MongoDB",
      "REST API",
    ],
    category: "development",
    image: "/src/assets/images/soluction_pets.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/Solution Pets",
    featured: true,
    metrics: [
      "Integração completa entre app mobile e hardware IoT",
      "Controle remoto de horários e alimentação em tempo real",
      "Projeto acadêmico focado em automação e qualidade de vida pet",
    ],
  },
  {
    id: "include",
    title: "Include",
    subtitle: "Plataforma Social Desktop",
    description:
      "Plataforma social desktop desenvolvida para desenvolvedores compartilharem ideias, interagirem e simularem um ambiente colaborativo sem a utilização de bancos de dados tradicionais.",
    longDescription:
      "Include foi um projeto acadêmico focado na criação de uma experiência de rede social voltada para desenvolvedores utilizando uma arquitetura desktop. A aplicação foi desenvolvida com React e TypeScript, enquanto o Electron foi utilizado para gerar o ambiente executável desktop. Devido às restrições acadêmicas do projeto, não era permitido o uso de bancos de dados tradicionais, levando ao desenvolvimento de um sistema temporário de persistência em memória através de uma API em C# responsável pelo gerenciamento dos dados durante a execução da aplicação.",
    techStack: ["React", "TypeScript", "Electron", "C#", "REST API"],
    category: "development",
    image: "/src/assets/images/include.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/include-frontend",
    featured: true,
    metrics: [
      "Plataforma desktop social voltada para desenvolvedores",
      "Persistência temporária de dados sem utilização de banco de dados",
      "Integração entre frontend React e API backend em C#",
    ],
  },
  {
    id: "ultron-v1",
    title: "Projeto Ultron v1",
    subtitle: "Projeto de Inteligência Artificial",
    description:
      "Projeto acadêmico desenvolvido para estudo de algoritmos de busca utilizando grids hexagonais para cálculo inteligente de rotas.",
    longDescription:
      "Projeto Ultron v1 foi um projeto acadêmico voltado ao estudo de Inteligência Artificial e algoritmos de busca aplicados em navegação de caminhos. O sistema foi desenvolvido utilizando Python com foco na simulação de movimentação em grids hexagonais, permitindo calcular o melhor trajeto entre diferentes pontos do mapa através de algoritmos básicos de busca e análise de rotas.",
    techStack: ["Python", "Algoritmos de Busca", "Inteligência Artificial"],
    category: "development",
    image: "/src/assets/images/project_ultron.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/Lucas-RCS/Project_Ultron",
    featured: true,
    metrics: [
      "Simulação de algoritmos de busca em grids hexagonais",
      "Cálculo inteligente de rotas entre múltiplos pontos",
      "Projeto acadêmico focado em fundamentos de Inteligência Artificial",
    ],
  },
  {
    id: "health-ui",
    title: "Landing Page Health",
    subtitle: "UI/UX Design Concept",
    description:
      "Conceito de interface voltado para a área da saúde, unificando notícias, conteúdos educacionais e experiência digital moderna em uma única plataforma.",
    longDescription:
      "Um projeto conceitual de UI/UX desenvolvido com foco na criação de uma experiência digital moderna para o setor da saúde. O projeto consistia em uma landing page institucional com proposta informativa e educacional, incluindo uma área de blog para notícias e atualizações da área médica, além de uma seção dedicada a uma universidade digital com conteúdos voltados para estudo e aprendizado. O foco principal foi a construção de uma interface limpa, acessível e intuitiva.",
    techStack: ["Figma", "UI Design", "UX Design", "Prototyping"],
    category: "uiux",
    image: "/src/assets/images/landing_page.jpg",
    demoUrl:
      "https://www.figma.com/design/YTGCkhJcrLJx7CYSjdst0A/Landing-Page-Health?node-id=0-1&t=4siivtzGc6isobMB-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Landing page moderna voltada para a área da saúde",
      "Experiência focada em acessibilidade e organização de conteúdo",
      "Estrutura visual para blog de notícias e plataforma educacional",
    ],
  },
  {
    id: "cartao-saude",
    title: "Cartão Saúde",
    subtitle: "Protótipo Mobile UI/UX",
    description:
      "Protótipo de aplicativo mobile desenvolvido para a ERPMed com foco no gerenciamento digital de benefícios médicos, guias e rede credenciada.",
    longDescription:
      "Cartão Saúde foi um projeto de prototipação UI/UX desenvolvido para a ERPMed com o objetivo de modernizar a experiência digital de usuários de cartões de benefício médico. O aplicativo foi projetado para centralizar funcionalidades como gerenciamento de guias, consulta de rede credenciada, visualização de informações do cartão e acesso rápido aos principais serviços da plataforma. Desenvolvido para integrar o ecossistema digital da ERPMed, o projeto teve como foco criar uma interface moderna, intuitiva e acessível para facilitar o uso diário pelos beneficiários. Mais informações sobre a empresa podem ser encontradas em erpmed.com.br.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Mobile Design",
      "Prototyping",
    ],
    category: "uiux",
    image: "/src/assets/images/erpmed_app.jpg",
    demoUrl:
      "https://www.figma.com/design/L2caE0tIHBXt2kno939XJM/ERPMed-App?node-id=139-719&t=cOFta6lnSSyBOSP6-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Protótipo mobile voltado para benefícios médicos",
      "Experiência focada em acessibilidade e usabilidade",
      "Centralização de guias, cartão digital e rede credenciada",
    ],
  },
  {
    id: "drivers-platform",
    title: "Driver's",
    subtitle: "Protótipo Web & Mobile UI/UX",
    description:
      "Protótipo de plataforma web e aplicativo mobile voltado para gerenciamento de motoristas, rotas turísticas e solicitação de viagens por clientes.",
    longDescription:
      "Driver’s foi um projeto de prototipação UI/UX desenvolvido com foco em mobilidade e gerenciamento de rotas turísticas. O projeto consistia em uma plataforma web administrativa para gerenciamento de motoristas, rotas e agendamentos, além de um aplicativo mobile destinado aos clientes para solicitação de viagens e acompanhamento dos serviços. O principal objetivo foi criar uma experiência moderna, intuitiva e acessível tanto para administradores quanto para usuários finais.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Mobile Design",
      "Dashboard Design",
    ],
    category: "uiux",
    image: "/src/assets/images/drivers.jpg",
    demoUrl:
      "https://www.figma.com/design/Czg5x9DkDvZX9SqSdp6Q9U/Mobile-Web-Drivers?node-id=108-80&t=L5vYP6GrBLCrfZMF-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Protótipo de plataforma para gerenciamento de motoristas e rotas",
      "Experiência integrada entre dashboard web e aplicativo mobile",
      "Interface moderna focada em mobilidade e turismo",
    ],
  },
  {
    id: "bookstore",
    title: "BookStore",
    subtitle: "Protótipo Acadêmico UI/UX",
    description:
      "Projeto acadêmico de prototipação de interface para totens interativos integrando biblioteca digital e cafeteria em uma experiência única.",
    longDescription:
      "BookStore foi um projeto acadêmico de UI/UX desenvolvido para a criação de uma interface destinada a totens físicos interativos. A proposta do projeto consistia em unir o ambiente de uma biblioteca digital com funcionalidades de cafeteria, permitindo aos usuários explorar livros, visualizar informações detalhadas das obras e realizar pedidos diretamente pelo sistema. O foco principal foi construir uma experiência intuitiva, moderna e acessível para ambientes de autoatendimento.",
    techStack: [
      "Figma",
      "UI Design",
      "UX Design",
      "Kiosk Interface",
      "Prototyping",
    ],
    category: "uiux",
    image: "/src/assets/images/bookstore.jpg",
    demoUrl:
      "https://www.figma.com/design/wkYik4ltkL1IbXF0wg7DEq/BookStore?node-id=2-4&t=3V93WDdSVnB96CgE-1",
    githubUrl: "#",
    featured: true,
    metrics: [
      "Interface projetada para totens físicos interativos",
      "Integração entre biblioteca digital e cafeteria",
      "Experiência focada em autoatendimento e usabilidade",
    ],
  },
];

export const SERVICES_EN: Service[] = [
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
      "Responsible for developing on-demand systems, web platforms, mobile applications, and smart integrations for companies seeking scalability, performance, and digital innovation.",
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
      "Responsável pelo desenvolvimento de sistemas sob demanda, plataformas web, aplicações mobile e integrações inteligentes para empresas que buscam escalabilidade, performance e inovação digital.",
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

export const TIMELINE_PT: TimelineStep[] = [
  {
    number: "01",
    period: "Abr 2024 — Abr 2026",
    company: "ERPMed",
    role: "Desenvolvedor Front-End Jr",
    description:
      "Atuei como Desenvolvedor Front-End especializado em Blade e Laravel, criando interfaces intuitivas e responsivas. Conduzi todo o ciclo de desenvolvimento de um aplicativo mobile, do design à publicação na Play Store. Colaborando com a equipe de back-end para entregar soluções de alta qualidade e eficiência.",
    iconName: "MonitorSmartphone",
    details: [
      "Desenvolvimento de interfaces com Blade e Laravel",
      "HTML, CSS e JavaScript avançado",
      "Colaboração direta com equipe de back-end",
      "Desenvolvimento e publicação de aplicativo mobile end-to-end",
    ],
  },
  {
    number: "02",
    period: "Jun 2023 — Abr 2024",
    company: "Plus Intelligence",
    role: "Desenvolvedor Web Júnior",
    description:
      "Desenvolvimento de sistemas web com HTML, CSS, JavaScript e PHP, evoluindo para React e TypeScript na reestruturação da plataforma.",
    iconName: "ChartArea",
    details: [
      "Desenvolvimento com HTML, CSS, JavaScript e PHP",
      "Migração e reestruturação da plataforma para React e TypeScript",
      "Promovido de estagiário a desenvolvedor júnior em 8 meses",
    ],
  },
];

export const TIMELINE_EN: TimelineStep[] = [
  {
    number: "01",
    period: "Apr 2024 — Apr 2026",
    company: "ERPMed",
    role: "Frontend Developer",
    description:
      "Worked as a Front-End Developer specialized in Blade and Laravel, building intuitive and responsive interfaces. Led the full development cycle of a mobile application, from design to publication on the Play Store. Collaborating with the back-end team to deliver high-quality, efficient solutions.",
    iconName: "MonitorSmartphone",
    details: [
      "Interface development with Blade and Laravel",
      "Advanced HTML, CSS and JavaScript",
      "Direct collaboration with back-end team",
      "End-to-end mobile application development and store deployment",
    ],
  },
  {
    number: "02",
    period: "Jun 2023 — Apr 2024",
    company: "Plus Intelligence",
    role: "Junior Web Developer",
    description:
      "Web systems development with HTML, CSS, JavaScript and PHP, transitioning to React and TypeScript during the platform restructuring.",
    iconName: "ChartArea",
    details: [
      "Development with HTML, CSS, JavaScript and PHP",
      "Platform migration and restructuring to React and TypeScript",
      "Promoted from intern to junior developer in 8 months",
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
      filterDevelopment: "Development",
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
      filterDevelopment: "Desenvolvimento",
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
