// Lance tous les seeds dans le bon ordre : users -> produits -> mouvements
// Utilisation : node seed/index.js
import dotenv from "dotenv";
import { sequelize } from "../models/index.js";
import { connectDB } from "../config/db.js";
import { seedUsers } from "./users.seed.js";
import { seedProduits } from "./produits.seed.js";
import { seedMouvements } from "./mouvements.seed.js";

dotenv.config();

const run = async () => {
  await connectDB();
  await sequelize.sync({ alter: true });

  console.log("--- Remplissage de la base avec des données fictives ---");
  await seedUsers();
  await seedProduits();
  await seedMouvements();
  console.log("--- Terminé ---");
  console.log("Connexion : admin@misfat.tn / admin123");

  process.exit(0);
};

run().catch((err) => {
  console.error("Erreur pendant le seed :", err.message);
  process.exit(1);
});
