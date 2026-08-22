import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory task store. This is intentionally simple: the goal of this project
// is to provide a small, fully runnable end-to-end web app for environment
// validation, not durable persistence.
function createStore() {
  let nextId = 1;
  const tasks = new Map();

  return {
    list() {
      return [...tasks.values()];
    },
    add(title) {
      const task = { id: nextId++, title, done: false };
      tasks.set(task.id, task);
      return task;
    },
    toggle(id) {
      const task = tasks.get(id);
      if (!task) return null;
      task.done = !task.done;
      return task;
    },
    remove(id) {
      return tasks.delete(id);
    },
  };
}

export function createApp() {
  const app = express();
  const store = createStore();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, "..", "public")));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/tasks", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) {
      return res.status(400).json({ error: "title is required" });
    }
    res.status(201).json(store.add(title));
  });

  app.patch("/api/tasks/:id", (req, res) => {
    const task = store.toggle(Number(req.params.id));
    if (!task) {
      return res.status(404).json({ error: "task not found" });
    }
    res.json(task);
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const removed = store.remove(Number(req.params.id));
    if (!removed) {
      return res.status(404).json({ error: "task not found" });
    }
    res.status(204).end();
  });

  return app;
}
