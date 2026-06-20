import express from "express";
import {
  getProyectos,
  getProyectoById
} from "../controllers/proyecto.controller.js";

const router = express.Router();

router.get("/", getProyectos);
router.get("/:id", getProyectoById);

export default router;
