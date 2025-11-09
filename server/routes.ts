import { Express } from "express";
import { storage } from "./storage";

export function registerRoutes(app: Express) {
  app.get("/api/images", async (req, res) => {
    const images = await storage.getAllImages();
    res.json(images);
  });

  app.post("/api/images", async (req, res) => {
    const { title, url } = req.body;
    if (!title || !url) {
      return res.status(400).json({ error: "Title and URL are required" });
    }
    const image = await storage.insertImage({ title, url });
    res.status(201).json(image);
  });

  app.delete("/api/images/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const success = await storage.deleteImageById(id);
    if (success) {
      res.status(204).end();
    } else {
      res.status(404).json({ error: "Image not found" });
    }
  });
}
