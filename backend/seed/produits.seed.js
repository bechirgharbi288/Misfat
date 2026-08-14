// Remplit la table "produits" avec des filtres fictifs mais réalistes
// Utilisation : node seed/produits.seed.js
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";
import { sequelize, Produit } from "../models/index.js";
import { connectDB } from "../config/db.js";

dotenv.config();

const CATEGORIES = ["filtre_huile", "filtre_air", "filtre_carburant", "filtre_habitacle"];
const PREFIXES = { filtre_huile: "FH", filtre_air: "FA", filtre_carburant: "FC", filtre_habitacle: "FI" };
const TYPES_VEHICULE = ["leger", "bus", "agricole", "industriel"];

const MARQUES = [
  "Renault", "Peugeot", "Citroën", "Volkswagen", "Fiat",
  "Iveco", "Mercedes", "MAN", "Same", "John Deere", "Massey Ferguson",
];

const NB_PRODUITS = 40;

const genererProduit = (index) => {
  const categorie = CATEGORIES[index % CATEGORIES.length];
  const marque = faker.helpers.arrayElement(MARQUES);
  const quantiteStock = faker.number.int({ min: 0, max: 400 });
  const seuilAlerte = faker.number.int({ min: 10, max: 50 });

  return {
    reference: `${PREFIXES[categorie]}-${faker.number.int({ min: 1000, max: 9999 })}`,
    designation: `${categorie.replace("filtre_", "Filtre ").replace("_", " ")} ${marque}`,
    categorie,
    typeVehicule: faker.helpers.arrayElement(TYPES_VEHICULE),
    quantiteStock,
    seuilAlerte,
    unite: "pièce",
    emplacement: `Rayon ${faker.helpers.arrayElement(["A", "B", "C", "D"])}-${faker.number.int({ min: 1, max: 20 })}`,
    fournisseur: faker.company.name(),
    prixUnitaire: faker.number.float({ min: 3, max: 85, fractionDigits: 2 }),
  };
};

export const seedProduits = async () => {
  const existants = await Produit.count();
  if (existants > 0) {
    console.log(`La table produits contient déjà ${existants} lignes. Aucun ajout effectué.`);
    return await Produit.findAll();
  }

  const data = Array.from({ length: NB_PRODUITS }, (_, i) => genererProduit(i));
  const produits = await Produit.bulkCreate(data);
  console.log(`${produits.length} produits créés.`);
  return produits;
};

if (import.meta.url === `file://${process.argv[1]}`) {
  (async () => {
    await connectDB();
    await sequelize.sync();
    await seedProduits();
    process.exit(0);
  })();
}
