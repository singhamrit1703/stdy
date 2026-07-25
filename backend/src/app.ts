import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import dayRoutes from "./routes/day.routes.js";
import noteRoutes from "./routes/note.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/days", dayRoutes);
app.use("/api", noteRoutes);


export default app;