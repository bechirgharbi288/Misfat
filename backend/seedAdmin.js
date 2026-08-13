// Script pour créer le premier utilisateur admin
// Utilisation : node seedAdmin.js
import dotenv from "dotenv";
import { sequelize, User } from "./models/index.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const createAdmin = async () => {
  await connectDB();
  await sequelize.sync();

  const existe = await User.findOne({ where: { email: "admin@misfat.tn" } });
  if (existe) {
    console.log("L'utilisateur admin existe déjà.");
    process.exit(0);
  }

  await User.create({
    nom: "Administrateur",
    email: "admin@misfat.tn",
    password: "admin123",
    role: "admin",
  });

  console.log("Admin créé : admin@misfat.tn / admin123");
  process.exit(0);
};

createAdmin();
