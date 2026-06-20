import express from "express";
import { login, profile } from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", login);
router.get("/profile", verifyToken, profile);

export default router;
