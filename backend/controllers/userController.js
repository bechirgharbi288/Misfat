import User from "../models/User.js";

/**
 * GET /api/users
 * Liste des utilisateurs
 */
export const getUsers = async (req, res) => {
  try {
    const { search = "" } = req.query;

    const where = {};

    if (search.trim()) {
      const { Op } = await import("sequelize");

      where[Op.or] = [
        {
          nom: {
            [Op.like]: `%${search.trim()}%`,
          },
        },
        {
          email: {
            [Op.like]: `%${search.trim()}%`,
          },
        },
      ];
    }

    const users = await User.findAll({
      where,
      attributes: {
        exclude: ["password"],
      },
      order: [["createdAt", "DESC"]],
    });

    res.json(users);
  } catch (error) {
    console.error("Erreur getUsers :", error);

    res.status(500).json({
      message: "Erreur lors de la récupération des utilisateurs",
      error: error.message,
    });
  }
};

/**
 * POST /api/users
 * Créer un utilisateur
 */
export const createUser = async (req, res) => {
  try {
    const {
      nom,
      email,
      password,
      role = "magasinier",
    } = req.body;

    if (!nom || !email || !password) {
      return res.status(400).json({
        message: "Nom, email et mot de passe sont obligatoires",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      where: {
        email: normalizedEmail,
      },
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Un utilisateur avec cet email existe déjà",
      });
    }

    // Le hook beforeSave de User.js va automatiquement
    // hasher le mot de passe.
    const user = await User.create({
      nom: nom.trim(),
      email: normalizedEmail,
      password,
      role,
    });

    const userResponse = user.toJSON();
    delete userResponse.password;

    res.status(201).json(userResponse);
  } catch (error) {
    console.error("Erreur createUser :", error);

    res.status(500).json({
      message: "Erreur lors de la création de l'utilisateur",
      error: error.message,
    });
  }
};

/**
 * PUT /api/users/:id
 * Modifier un utilisateur
 */
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nom,
      email,
      password,
      role,
    } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable",
      });
    }

    if (email) {
      const normalizedEmail = email.toLowerCase().trim();

      if (normalizedEmail !== user.email) {
        const existingUser = await User.findOne({
          where: {
            email: normalizedEmail,
          },
        });

        if (existingUser && existingUser.id !== user.id) {
          return res.status(409).json({
            message: "Cet email est déjà utilisé",
          });
        }

        user.email = normalizedEmail;
      }
    }

    if (nom !== undefined) {
      user.nom = nom.trim();
    }

    if (role !== undefined) {
      user.role = role;
    }

    // Si un nouveau mot de passe est fourni,
    // le hook beforeSave de User.js le hash automatiquement.
    if (password && password.trim()) {
      user.password = password;
    }

    await user.save();

    const userResponse = user.toJSON();
    delete userResponse.password;

    res.json(userResponse);
  } catch (error) {
    console.error("Erreur updateUser :", error);

    res.status(500).json({
      message: "Erreur lors de la modification de l'utilisateur",
      error: error.message,
    });
  }
};

/**
 * DELETE /api/users/:id
 * Supprimer un utilisateur
 */
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable",
      });
    }

    await user.destroy();

    res.json({
      message: "Utilisateur supprimé avec succès",
    });
  } catch (error) {
    console.error("Erreur deleteUser :", error);

    res.status(500).json({
      message: "Erreur lors de la suppression de l'utilisateur",
      error: error.message,
    });
  }
};