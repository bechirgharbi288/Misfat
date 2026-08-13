import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false,
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connexion MySQL (WAMP) réussie.");
  } catch (error) {
    console.error(`Erreur de connexion MySQL : ${error.message}`);
    console.error(
      "Vérifiez que WAMP est démarré et que la base de données existe (créez-la via phpMyAdmin si besoin)."
    );
    process.exit(1);
  }
};

export default sequelize;
