import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Get all images
  app.get("/api/images", async (_req, res) => {
    try {
      const images = await storage.getAllImages();
      res.status(200).json(images);
    } catch (error) {
      res.status(500).json({ message: "Failed to get images", error });
    }
  });

  // Add a new image
  app.post("/api/images", async (req, res) => {
    try {
      const image = req.body;
      const saved = await storage.insertImage(image);
      res.status(201).json(saved);
    } catch (error) {
      res.status(400).json({ message: "Failed to save image", error });
    }
  });

  // Delete an image by ID
  app.delete("/api/images/:id", async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteImageById(id);
      res.status(204).end();
    } catch (error) {
      res.status(404).json({ message: "Image not found", error });
    }
  });

  return httpServer;
}
