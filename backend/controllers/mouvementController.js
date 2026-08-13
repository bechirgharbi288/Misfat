import { MouvementStock, Produit, User } from "../models/index.js";

// GET /api/mouvements  (historique, filtrable par produit)
export const getMouvements = async (req, res) => {
  try {
    const { produitId } = req.query;
    const where = produitId ? { produitId } : {};

    const mouvements = await MouvementStock.findAll({
      where,
      include: [
        { model: Produit, as: "produit", attributes: ["reference", "designation"] },
        { model: User, as: "utilisateur", attributes: ["nom"] },
      ],
      order: [["createdAt", "DESC"]],
      limit: 200,
    });

    res.json(mouvements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/mouvements  { produit, type, quantite, motif }
export const createMouvement = async (req, res) => {
  try {
    const { produit, type, quantite, motif } = req.body;

    const produitDoc = await Produit.findByPk(produit);
    if (!produitDoc) {
      return res.status(404).json({ message: "Produit introuvable" });
    }

    if (type === "sortie" && produitDoc.quantiteStock < quantite) {
      return res.status(400).json({
        message: `Stock insuffisant. Quantité disponible : ${produitDoc.quantiteStock}`,
      });
    }

    // Met à jour la quantité en stock
    produitDoc.quantiteStock +=
      type === "entree" ? Number(quantite) : -Number(quantite);
    await produitDoc.save();

    const mouvement = await MouvementStock.create({
      produitId: produit,
      type,
      quantite,
      motif,
      utilisateurId: req.user.id,
    });

    const mouvementComplet = await MouvementStock.findByPk(mouvement.id, {
      include: [
        { model: Produit, as: "produit", attributes: ["reference", "designation", "quantiteStock"] },
        { model: User, as: "utilisateur", attributes: ["nom"] },
      ],
    });

    res.status(201).json(mouvementComplet);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
