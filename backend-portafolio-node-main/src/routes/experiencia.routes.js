import express from "express";
import {
  getExperiencias,
  getExperienciaById
} from "../controllers/experiencia.controller.js";

const router = express.Router();

router.get("/", getExperiencias);
router.get("/:id", getExperienciaById);

export default router;
