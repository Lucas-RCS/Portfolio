import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { PROJECTS_EN, PROJECTS_PT } from "./src/data";

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_PATH = path.join(process.cwd(), "data", "projects.json");

// Original pre-populated fallback portfolio datasets
const DEFAULT_PROJECTS = {
  projectsEN: PROJECTS_EN,
  projectsPT: PROJECTS_PT,
};

// Ensure database file and directory exists
function initDB() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    console.log("Creating database storage directory:", dir);
    fs.mkdirSync(dir, { recursive: true });
  }

  if (
    !fs.existsSync(DB_PATH) ||
    fs.readFileSync(DB_PATH, "utf-8").trim().length === 0
  ) {
    console.log(
      "Initializing JSON database file with pre-populated baseline projects at:",
      DB_PATH,
    );
    fs.writeFileSync(
      DB_PATH,
      JSON.stringify(DEFAULT_PROJECTS, null, 2),
      "utf-8",
    );
  }
}

initDB();

// API endpoint to retrieve projects
app.get("/api/projects", (req, res) => {
  console.log("[GET] /api/projects - Loading portfolio projects datasets");
  try {
    if (fs.existsSync(DB_PATH)) {
      const fileData = fs.readFileSync(DB_PATH, "utf-8");
      const data = JSON.parse(fileData);
      console.log(
        `[GET] LOAD SUCCESS: Retrieved ${data.projectsEN?.length || 0} EN projects & ${data.projectsPT?.length || 0} PT projects`,
      );
      return res.json(data);
    }
    console.log("[GET] File not found, seeding default values...");
    fs.writeFileSync(
      DB_PATH,
      JSON.stringify(DEFAULT_PROJECTS, null, 2),
      "utf-8",
    );
    return res.json(DEFAULT_PROJECTS);
  } catch (err) {
    console.error("Error reading project DB:", err);
    return res.status(500).json({ error: "Failed to read projects database" });
  }
});

// API endpoint to update all projects (additions, deletions, edits)
app.post("/api/projects", (req, res) => {
  const { projectsEN, projectsPT } = req.body;
  console.log("[POST] /api/projects - Syncing project directories");
  console.log(
    `[POST] Received payload counts: EN_projects=${projectsEN?.length}, PT_projects=${projectsPT?.length}`,
  );

  try {
    if (!Array.isArray(projectsEN) || !Array.isArray(projectsPT)) {
      console.log("[POST] Failed validation: payload lists are not arrays");
      return res.status(400).json({ error: "Invalid payload structured" });
    }

    const data = { projectsEN, projectsPT };
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
    console.log(
      "[POST] SUCCESS: Disk write successfully finalized at:",
      DB_PATH,
    );
    return res.json({ status: "success", data });
  } catch (err) {
    console.error("Error saving projects to DB:", err);
    return res.status(500).json({ error: "Failed to save to database" });
  }
});

// Vite middleware for development (or static server for production)
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      // If call is to /api, skip to default route handlers
      if (req.path.startsWith("/api")) {
        return next();
      }
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

setupVite()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server listening on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Vite initialization error:", err);
  });
