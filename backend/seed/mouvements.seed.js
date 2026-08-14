// Remplit la table "mouvements_stock" avec un historique fictif cohérent
// (le total des mouvements simulés retombe exactement sur la quantité en stock
// actuelle de chaque produit, pour que les données restent réalistes).
// Utilisation : node seed/mouvements.seed.js
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";
import { sequelize, Produit, User, MouvementStock } from "../models/index.js";
import { connectDB } from "../config/db.js";
import { seedUsers } from "./users.seed.js";
import { seedProduits } from "./produits.seed.js";

dotenv.config();

const MOTIFS_ENTREE = [
  "Réception commande fournisseur",
  "Retour production",
  "Réapprovisionnement mensuel",
  "Correction d'inventaire",
];
const MOTIFS_SORTIE = [
  "Livraison client",
  "Consommation ligne de production",
  "Transfert vers autre entrepôt",
  "Retour fournisseur (défaut qualité)",
];

// Génère un historique de mouvements dont le solde final == quantiteStock actuel du produit
const genererHistoriquePourProduit = (produit, users) => {
  const target = produit.quantiteStock;
  const nbMouvements = faker.number.int({ min: 3, max: 8 });
  const mouvements = [];
  let solde = 0;

  // Dates réparties sur les 90 derniers jours, triées du plus ancien au plus récent
  const dates = Array.from({ length: nbMouvements }, () =>
    faker.date.recent({ days: 90 })
  ).sort((a, b) => a - b);

  for (let i = 0; i < nbMouvements - 1; i++) {
    const user = faker.helpers.arrayElement(users);
    let type = faker.helpers.arrayElement(["entree", "sortie"]);
    let quantite = faker.number.int({ min: 5, max: 60 });

    // Empêche le solde de devenir négatif
    if (type === "sortie" && quantite > solde) {
      type = "entree";
    }

    solde += type === "entree" ? quantite : -quantite;

    mouvements.push({
      produitId: produit.id,
      utilisateurId: user.id,
      type,
      quantite,
      motif: faker.helpers.arrayElement(type === "entree" ? MOTIFS_ENTREE : MOTIFS_SORTIE),
      createdAt: dates[i],
      updatedAt: dates[i],
    });
  }

  // Dernier mouvement : ajustement forcé pour retomber exactement sur le stock actuel
  const diff = target - solde;
  if (diff !== 0) {
    const user = faker.helpers.arrayElement(users);
    const type = diff > 0 ? "entree" : "sortie";
    mouvements.push({
      produitId: produit.id,
      utilisateurId: user.id,
      type,
      quantite: Math.abs(diff),
      motif: faker.helpers.arrayElement(type === "entree" ? MOTIFS_ENTREE : MOTIFS_SORTIE),
      createdAt: dates[nbMouvements - 1],
      updatedAt: dates[nbMouvements - 1],
    });
  }

  return mouvements;
};

export const seedMouvements = async () => {
  const existants = await MouvementStock.count();
  if (existants > 0) {
    console.log(`La table mouvements_stock contient déjà ${existants} lignes. Aucun ajout effectué.`);
    return;
  }

  const users = await User.findAll();
  const produits = await Produit.findAll();

  if (users.length === 0 || produits.length === 0) {
    throw new Error("Veuillez d'abord créer des utilisateurs et des produits.");
  }

  let toutesLesLignes = [];
  for (const produit of produits) {
    toutesLesLignes = toutesLesLignes.concat(genererHistoriquePourProduit(produit, users));
  }

  await MouvementStock.bulkCreate(toutesLesLignes);
  console.log(`${toutesLesLignes.length} mouvements de stock créés.`);
};

if (import.meta.url === `file://${process.argv[1]}`) {
  (async () => {
    await connectDB();
    await sequelize.sync();
    // S'assure que users/produits existent avant de créer les mouvements
    await seedUsers();
    await seedProduits();
    await seedMouvements();
    process.exit(0);
  })();
}
