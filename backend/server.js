import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { sequelize } from "./models/index.js";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import produitRoutes from "./routes/produitRoutes.js";
import mouvementRoutes from "./routes/mouvementRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Gestion des Stocks - Misfat (MySQL/WAMP)" });
});
app.use("/api/users",userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/produits", produitRoutes);
app.use("/api/mouvements", mouvementRoutes);

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable" });
});

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  // Crée/synchronise automatiquement les tables dans MySQL (WAMP)
  await sequelize.sync({ alter: true });
  console.log("Tables synchronisées avec la base MySQL.");

  app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
  });
};

start();
