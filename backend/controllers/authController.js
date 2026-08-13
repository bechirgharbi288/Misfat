import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  try {
    const { nom, email, password, role } = req.body;

    const existe = await User.findOne({ where: { email } });
    if (existe) {
      return res.status(400).json({ message: "Un utilisateur avec cet email existe déjà" });
    }

    const user = await User.create({ nom, email, password, role });

    res.status(201).json({
      id: user.id,
      nom: user.nom,
      email: user.email,
      role: user.role,
      token: generateToken(user.id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    res.json({
      id: user.id,
      nom: user.nom,
      email: user.email,
      role: user.role,
      token: generateToken(user.id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  res.json(req.user);
};
