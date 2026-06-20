import express from "express";
import {
  getMensajes,
  getMensajeById,
  createMensaje
} from "../controllers/mensaje.controller.js";

const router = express.Router();

router.post("/", createMensaje);
router.get("/", getMensajes);
router.get("/:id", getMensajeById);

export default router;
