import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import dayRoutes from "./routes/day.routes.js";
import fileRoutes from "./routes/file.routes.js";
import projectRoutes from "./routes/project.routes.js";
import folderRoutes from "./routes/folder.routes.js";
import treeRoutes from "./routes/tree.routes.js";
import fileVersionRoutes from "./routes/fileVersion.routes.js";
import terminalRoutes from "./routes/terminal.routes.js";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/days", dayRoutes);
app.use("/api", fileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", folderRoutes);
app.use("/api", treeRoutes);
app.use("/api", fileVersionRoutes);
app.use("/api", terminalRoutes);

export default app;