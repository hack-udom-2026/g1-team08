import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

// routes here, all under /api/

let ready = false;
async function ensureTable() {
  if (ready) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL)").run();
  ready = true;
}

app.get("/api/item", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT id, title FROM items ORDER BY id").all();
  res.json(results);
});

app.post("/api/item", async (req, res) => {
  await ensureTable();
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "title is empty" });
  const item = await env.DB.prepare("INSERT INTO items (title) VALUES (?) RETURNING *").bind(title).first();
  res.status(201).json(item);
});

app.put("/api/item/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  if (req.body.title !== undefined) {
    const title = String(req.body.title).trim();
    if (!title) return res.status(400).json({ error: "title is empty" });
    const item = await env.DB.prepare("UPDATE items SET title = ? WHERE id = ? RETURNING *").bind(title, id).first();
    if (!item) return res.status(404).json({ error: "not found" });
    return res.json(item);
  }
  const item = await env.DB.prepare("SELECT id, title FROM items WHERE id = ?").bind(id).first();
  if (!item) return res.status(404).json({ error: "not found" });
  res.json(item);
});

app.delete("/api/item/:id", async (req, res) => {
  await ensureTable();
  const deleted = await env.DB.prepare("DELETE FROM items WHERE id = ? RETURNING id").bind(Number(req.params.id)).first();
  if (!deleted) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
