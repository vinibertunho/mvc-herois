import express from "express";
import { getAllViloes } from "./../controllers/viloesController.js";

const router = express.Router();

// Rotas para heróis
router.get("/", getAllViloes);


export default router;