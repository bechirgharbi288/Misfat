import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const MouvementStock = sequelize.define(
  "MouvementStock",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.ENUM("entree", "sortie"),
      allowNull: false,
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    motif: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
  },
  {
    tableName: "mouvements_stock",
    timestamps: true,
  }
);

export default MouvementStock;
