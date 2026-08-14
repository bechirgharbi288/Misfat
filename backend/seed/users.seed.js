// Remplit la table "users" avec des utilisateurs fictifs
// Utilisation : node seed/users.seed.js
import dotenv from "dotenv";
import { sequelize, User } from "../models/index.js";
import { connectDB } from "../config/db.js";

dotenv.config();

const USERS = [
  { nom: "Administrateur", email: "admin@misfat.tn", password: "admin123", role: "admin" },
  { nom: "Bechir Trabelsi", email: "bechir.trabelsi@misfat.tn", password: "password123", role: "magasinier" },
  { nom: "Amira Ben Salah", email: "amira.bensalah@misfat.tn", password: "password123", role: "magasinier" },
  { nom: "Karim Jlassi", email: "karim.jlassi@misfat.tn", password: "password123", role: "magasinier" },
  { nom: "Sana Gharbi", email: "sana.gharbi@misfat.tn", password: "password123", role: "magasinier" },
  { nom: "Mohamed Ayari", email: "mohamed.ayari@misfat.tn", password: "password123", role: "admin" },
];

export const seedUsers = async () => {
  const created = [];
  for (const u of USERS) {
    const [user] = await User.findOrCreate({
      where: { email: u.email },
      defaults: u,
    });
    created.push(user);
  }
  console.log(`${created.length} utilisateurs disponibles (créés ou déjà existants).`);
  return created;
};

// Permet de lancer ce fichier seul : node seed/users.seed.js
if (import.meta.url === `file://${process.argv[1]}`) {
  (async () => {
    await connectDB();
    await sequelize.sync();
    await seedUsers();
    console.log("Terminé. Mot de passe par défaut pour tous : password123 (admin: admin123)");
    process.exit(0);
  })();
}
