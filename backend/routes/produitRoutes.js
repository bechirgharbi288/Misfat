import express from "express";
import {
  getProduits,
  getProduit,
  createProduit,
  updateProduit,
  deleteProduit,
  getStats,
} from "../controllers/produitController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect); // toutes les routes produits nécessitent d'être connecté

router.get("/stats/dashboard", getStats);
router.route("/").get(getProduits).post(createProduit);
router.route("/:id").get(getProduit).put(updateProduit).delete(deleteProduit);

export default router;
