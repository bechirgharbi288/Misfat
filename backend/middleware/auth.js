import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ["password"] },
      });
      if (!req.user) {
        return res.status(401).json({ message: "Utilisateur introuvable" });
      }
      return next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalide ou expiré" });
    }
  }

  return res.status(401).json({ message: "Non autorisé, token manquant" });
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Accès réservé aux administrateurs" });
  }
  next();
};
