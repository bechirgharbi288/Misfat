import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Produit = sequelize.define(
  "Produit",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    reference: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    designation: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    categorie: {
      type: DataTypes.ENUM(
        "filtre_huile",
        "filtre_air",
        "filtre_carburant",
        "filtre_habitacle"
      ),
      allowNull: false,
    },
    typeVehicule: {
      type: DataTypes.ENUM("leger", "bus", "agricole", "industriel"),
      defaultValue: "leger",
    },
    quantiteStock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    seuilAlerte: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10,
    },
    unite: {
      type: DataTypes.STRING,
      defaultValue: "pièce",
    },
    emplacement: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    fournisseur: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    prixUnitaire: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
  },
  {
    tableName: "produits",
    timestamps: true,
  }
);

export default Produit;
