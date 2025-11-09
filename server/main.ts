import express from "express";
import { registerRoutes } from "./index";
import { setupVite } from "./vite";

const app = express();
app.use(express.json());

const server = await registerRoutes(app);

if (process.env.NODE_ENV === "development") {
  await setupVite(app, server);
}

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
