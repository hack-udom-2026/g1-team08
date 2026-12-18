import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

// routes here, all under /api/

const items = [
  { id: 1, title: "อ่านหนังสือวิชาฟิสิกส์" },
  { id: 2, title: "ทำรายงานวิชาเคมี" },
  { id: 3, title: "ฝึกโจทย์วิชาชีววิทยา" },
];
let nextId = 4;

app.get("/api/item", (req, res) => {
  res.json(items);
});

app.post("/api/item", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "title is empty" });
  const item = { id: nextId++, title };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/item/:id", (req, res) => {
  const item = items.find((entry) => entry.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "not found" });
  if (req.body.title !== undefined) {
    const title = String(req.body.title).trim();
    if (!title) return res.status(400).json({ error: "title is empty" });
    item.title = title;
  }
  res.json(item);
});

app.delete("/api/item/:id", (req, res) => {
  const index = items.findIndex((entry) => entry.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "not found" });
  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
