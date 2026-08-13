import express from "express";
import { getMouvements, createMouvement } from "../controllers/mouvementController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.route("/").get(getMouvements).post(createMouvement);

export default router;
