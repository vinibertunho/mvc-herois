import express from "express";
import { getAllHerois, createHeroi } from "../controllers/heroisControllers.js";

const router = express.Router();

// Rotas para heróis
router.get("/", getAllHerois);
router.post("/", createHeroi);

export default router;