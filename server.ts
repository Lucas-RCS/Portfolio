import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_PATH = path.join(process.cwd(), 'data', 'projects.json');

// Original pre-populated fallback portfolio datasets
const DEFAULT_PROJECTS = {
  projectsEN: [
    {
      id: "solutionpets",
      title: "SolutionPets",
      subtitle: "Web Application",
      description: "Complete platform for appointment scheduling and veterinary care management, seamlessly connecting pet owners and veterinary clinics.",
      longDescription: "SolutionPets is a next-generation platform that aggregates specialized health, aesthetic, and boarding schedules for pets. It includes digital records, medication notifications, and interactive real-time tracking of treatment procedures, with high-performance dashboard analytics for clinic owners.",
      techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL"],
      category: "app",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+12k active pets", "99.8% booking success rate", "4.9 App Store Rating"]
    },
    {
      id: "projectultron",
      title: "Project Ultron VI",
      subtitle: "Academic Project",
      description: "A sophisticated graph theory explorer built for visually interpreting complex optimization search algorithms.",
      longDescription: "Ultron VI visualizes classical path-finding algorithms such as Dijkstra, A*, and BFS/DFS on dynamic user-drawn graphs. It provides frame-by-frame debug states, space-time complexity analysis, and interactive weight configurations to easily analyze algorithm behavior.",
      techStack: ["HTML5", "CSS3", "JavaScript", "D3.js", "Algorithms"],
      category: "website",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: false,
      metrics: ["O(V+E) optimization runtime", "10+ pathfinding algorithms", "Perfect score in university thesis"]
    },
    {
      id: "dashboardfinanceiro",
      title: "Dashboard Financeiro",
      subtitle: "Web Application",
      description: "Premium personal and enterprise financial control panel featuring real-time transaction tracking and rich predictions.",
      longDescription: "A comprehensive visual financial platform incorporating modern micro-frontend architecture. Features automated categorizations, smart recursive bill reminders, custom interactive Recharts graphics, balance forecast modeling, and encrypted data safety routines.",
      techStack: ["Next.js", "Chart.js", "Prisma", "Tailwind", "Recharts"],
      category: "app",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+45% planning accuracy", "99.9% bank-level secure sync", "< 100ms API response"]
    },
    {
      id: "projectinclude",
      title: "Project Include",
      subtitle: "Social Platform",
      description: "Inclusive tech-focused social ecosystem crafted with Electron, enabling devs to share, co-work, and receive active mentoring.",
      longDescription: "Project Include bridges early-stage minority developers with industry leaders. It integrates real-time collaboration chats, paired visual markdown editors, task boards, automated peer-review modules, and interactive developer roadmaps.",
      techStack: ["Electron", "React", "Node.js", "Socket.IO", "Express"],
      category: "uiux",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+5k tech mentors", "+15k projects curated", "Open Source Contribution"]
    }
  ],
  projectsPT: [
    {
      id: "solutionpets",
      title: "SolutionPets",
      subtitle: "Aplicação Web",
      description: "Plataforma completa para agendamento e gestão de cuidados para pets, integrando tutores e profissionais.",
      longDescription: "SolutionPets é uma plataforma de última geração que agrega agendamentos especializados de saúde, estética e hospedagem para pets. Conta com prontuários digitais, alertas de medicamentos no celular, acompanhamento interativo de exames e um painel robusto para gestores de clínicas.",
      techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL"],
      category: "app",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+12k pets cadastrados", "99.8% de agendamentos bem-sucedidos", "Nota 4.9 na Apple Store"]
    },
    {
      id: "projectultron",
      title: "Project Ultron VI",
      subtitle: "Projeto Acadêmico",
      description: "Explorador avançado de teoria dos grafos construído para interpretar visualmente algoritmos complexos de otimização de caminhos.",
      longDescription: "A sexta iteração da ferramenta Ultron simula algoritmos clássicos como Dijkstra, A* e BFS/DFS em grafos manipuláveis. Oferece visualização de estados passo a passo, análises de complexidade temporal integrada e redefinição interativa de pesos.",
      techStack: ["HTML5", "CSS3", "JavaScript", "D3.js", "Algoritmos"],
      category: "website",
      image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: false,
      metrics: ["Execução O(V+E) otimizada", "10+ algoritmos mapeados", "Nota máxima no TCC acadêmico"]
    },
    {
      id: "dashboardfinanceiro",
      title: "Dashboard Financeiro",
      subtitle: "Aplicação Web",
      description: "Painel premium de controle de finanças pessoais e empresariais com relatórios dinâmicos e previsões inteligentes de caixa.",
      longDescription: "Completa aplicação que organiza finanças complexas de maneira elegante. Possui filtros inteligentes de despesas, alertas automatizados, projeções gráficas dinâmicas com Recharts e infraestrutura protegida com alto nível de integridade.",
      techStack: ["Next.js", "Chart.js", "Prisma", "Tailwind", "Recharts"],
      category: "app",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+45% precisão em planejamento", "Sincronização segura criptografada", "< 100ms tempo de resposta"]
    },
    {
      id: "projectinclude",
      title: "Project Include",
      subtitle: "Rede Social",
      description: "Rede social voltada a desenvolvedores com foco em diversidade tecnológica, construída sob tecnologia Electron.",
      longDescription: "Project Include aproxima profissionais sêniores de desenvolvedores novatos pertencentes a grupos minoritários. Oferece chat ao vivo, editores colaborativos com suporte a markdown, quadro de vagas, revisão espontânea de códigos e trilhas de mentoria.",
      techStack: ["Electron", "React", "Node.js", "Socket.IO", "Express"],
      category: "uiux",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      demoUrl: "#",
      githubUrl: "#",
      featured: true,
      metrics: ["+5k mentores voluntários", "+15k projetos compartilhados", "Ecosistema 100% open source"]
    }
  ]
};

// Ensure database file and directory exists
function initDB() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    console.log('Creating database storage directory:', dir);
    fs.mkdirSync(dir, { recursive: true });
  }
  
  if (!fs.existsSync(DB_PATH) || fs.readFileSync(DB_PATH, 'utf-8').trim().length === 0) {
    console.log('Initializing JSON database file with pre-populated baseline projects at:', DB_PATH);
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_PROJECTS, null, 2), 'utf-8');
  }
}

initDB();

// API endpoint to retrieve projects
app.get('/api/projects', (req, res) => {
  console.log('[GET] /api/projects - Loading portfolio projects datasets');
  try {
    if (fs.existsSync(DB_PATH)) {
      const fileData = fs.readFileSync(DB_PATH, 'utf-8');
      const data = JSON.parse(fileData);
      console.log(`[GET] LOAD SUCCESS: Retrieved ${data.projectsEN?.length || 0} EN projects & ${data.projectsPT?.length || 0} PT projects`);
      return res.json(data);
    }
    console.log('[GET] File not found, seeding default values...');
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_PROJECTS, null, 2), 'utf-8');
    return res.json(DEFAULT_PROJECTS);
  } catch (err) {
    console.error('Error reading project DB:', err);
    return res.status(500).json({ error: 'Failed to read projects database' });
  }
});

// API endpoint to update all projects (additions, deletions, edits)
app.post('/api/projects', (req, res) => {
  const { projectsEN, projectsPT } = req.body;
  console.log('[POST] /api/projects - Syncing project directories');
  console.log(`[POST] Received payload counts: EN_projects=${projectsEN?.length}, PT_projects=${projectsPT?.length}`);

  try {
    if (!Array.isArray(projectsEN) || !Array.isArray(projectsPT)) {
      console.log('[POST] Failed validation: payload lists are not arrays');
      return res.status(400).json({ error: 'Invalid payload structured' });
    }

    const data = { projectsEN, projectsPT };
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    console.log('[POST] SUCCESS: Disk write successfully finalized at:', DB_PATH);
    return res.json({ status: 'success', data });
  } catch (err) {
    console.error('Error saving projects to DB:', err);
    return res.status(500).json({ error: 'Failed to save to database' });
  }
});

// Vite middleware for development (or static server for production)
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res, next) => {
      // If call is to /api, skip to default route handlers
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}).catch(err => {
  console.error('Vite initialization error:', err);
});
