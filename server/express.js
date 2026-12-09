
import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { existsSync } from "node:fs";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";

import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.disable("x-powered-by");
if (process.env.NODE_ENV !== "production") app.use(cors());

app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", contactRoutes);
app.use("/", projectRoutes);
app.use("/", qualificationRoutes);

app.get('/api/health', (req,res) => res.json({status:'ok'}));
app.use(['/api','/auth'], (req,res) => res.status(404).json({error:'Not found'}));
const dist = fileURLToPath(new URL('../client/dist/', import.meta.url));
if (existsSync(path.join(dist,'index.html'))) {
  app.use("/assets", express.static(path.join(dist,"assets"), {maxAge:"1y", immutable:true}));
  app.use(express.static(dist, {maxAge:0}));
  app.use('/assets', (req,res) => res.sendStatus(404));
  app.get('/{*path}', (req,res) => res.sendFile(path.join(dist,'index.html')));
}
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res.status(401).json({
      error: err.name + ": " + err.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    error: "Internal server error",
  });
});

export default app;
