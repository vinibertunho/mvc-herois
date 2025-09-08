import express from "express";
import { getAllHerois, createHeroi } from "../controllers/heroisController.js";

const router = express.Router();

// Rotas para heróis
router.get("/", getAllHerois);
router.get("/", createHeroi);

export default router;