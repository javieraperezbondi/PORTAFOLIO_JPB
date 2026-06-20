import express from "express";
import {
  getTecnologias,
  getTecnologiaById
} from "../controllers/tecnologia.controller.js";

const router = express.Router();

router.get("/", getTecnologias);
router.get("/:id", getTecnologiaById);

export default router;
