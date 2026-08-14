import express from "express";

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();

// Toutes les routes utilisateurs nécessitent une authentification
router.use(protect);

router.get("/get", getUsers);
router.post("/", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;