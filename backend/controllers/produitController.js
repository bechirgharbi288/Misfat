import { Op } from "sequelize";
import { Produit } from "../models/index.js";

// GET /api/produits  (recherche + filtre catégorie optionnels)
export const getProduits = async (req, res) => {
  try {
    const { search, categorie } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { reference: { [Op.like]: `%${search}%` } },
        { designation: { [Op.like]: `%${search}%` } },
      ];
    }
    if (categorie) where.categorie = categorie;

    const produits = await Produit.findAll({ where, order: [["createdAt", "DESC"]] });

    // Ajoute le champ virtuel "enAlerte" (équivalent du virtual Mongoose)
    const result = produits.map((p) => ({
      ...p.toJSON(),
      enAlerte: p.quantiteStock <= p.seuilAlerte,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProduit = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: "Produit introuvable" });
    res.json({ ...produit.toJSON(), enAlerte: produit.quantiteStock <= produit.seuilAlerte });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduit = async (req, res) => {
  try {
    const produit = await Produit.create(req.body);
    res.status(201).json(produit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProduit = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: "Produit introuvable" });
    await produit.update(req.body);
    res.json(produit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduit = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: "Produit introuvable" });
    await produit.destroy();
    res.json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/produits/stats/dashboard
export const getStats = async (req, res) => {
  try {
    const totalProduits = await Produit.count();
    const tous = await Produit.findAll();

    const produitsEnAlerte = tous
      .filter((p) => p.quantiteStock <= p.seuilAlerte)
      .map((p) => ({ ...p.toJSON(), enAlerte: true }));

    const valeurStock = tous.reduce(
      (sum, p) => sum + Number(p.quantiteStock) * Number(p.prixUnitaire),
      0
    );

    res.json({
      totalProduits,
      totalAlertes: produitsEnAlerte.length,
      produitsEnAlerte,
      valeurStock,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
