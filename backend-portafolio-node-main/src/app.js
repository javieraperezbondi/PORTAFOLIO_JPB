import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import proyectoRoutes from "./routes/proyecto.routes.js";
import tecnologiaRoutes from "./routes/tecnologia.routes.js";
import experienciaRoutes from "./routes/experiencia.routes.js";
import mensajeRoutes from "./routes/mensaje.routes.js";
import authRoutes from "./routes/auth.routes.js";

import { errorHandler } from "./middlewares/error.middleware.js";
import unknownEndpoint from "./middlewares/unknownEndpoint.js";

const app = express();

// Middlewares base
app.use(cors());
app.use(express.json());

// Rutas base
// app.use("/test", testRoutes);
app.use("/health", healthRoutes);

// Rutas modulares
app.use("/proyectos", proyectoRoutes);
app.use("/tecnologias", tecnologiaRoutes);
app.use("/experiencias", experienciaRoutes);
app.use("/mensajes", mensajeRoutes);
app.use("/api/v1/auth", authRoutes);


// Middleware 404
app.use(unknownEndpoint);

// Middleware global de errores
app.use(errorHandler);

export default app;