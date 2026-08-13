import sequelize from "../config/db.js";
import Produit from "./Produit.js";
import User from "./User.js";
import MouvementStock from "./MouvementStock.js";

// Associations
Produit.hasMany(MouvementStock, { foreignKey: "produitId", as: "mouvements" });
MouvementStock.belongsTo(Produit, { foreignKey: "produitId", as: "produit" });

User.hasMany(MouvementStock, { foreignKey: "utilisateurId", as: "mouvements" });
MouvementStock.belongsTo(User, { foreignKey: "utilisateurId", as: "utilisateur" });

export { sequelize, Produit, User, MouvementStock };
