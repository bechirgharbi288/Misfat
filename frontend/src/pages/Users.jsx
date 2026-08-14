import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Users as UsersIcon,
  User,
  Pencil,
  Trash2,
  ShieldCheck,
  UserCheck,
  UserX,
  Mail,
} from "lucide-react";
import api from "../services/api.js";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    nom: "",
    email: "",
    role: "user",
    actif: true,
    password: "",
  });

  const fetchUsers = async (searchTerm = "") => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/users/get", {
        params: { search: searchTerm },
      });

      setUsers(data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Impossible de charger les utilisateurs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(search);
  };

  const resetForm = () => {
    setForm({
      nom: "",
      email: "",
      role: "user",
      actif: true,
      password: "",
    });
  };

  const openNewUser = () => {
    resetForm();
    setEditing(null);
    setModalOpen(true);
  };

  const openEditUser = (user) => {
    setEditing(user);

    setForm({
      nom: user.nom || "",
      email: user.email || "",
      role: user.role || "user",
      actif: user.actif !== false,
      password: "",
    });

    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editing) {
        const dataToSend = { ...form };

        // Ne pas envoyer un mot de passe vide lors d'une modification
        if (!dataToSend.password) {
          delete dataToSend.password;
        }

        await api.put(`/users/${editing._id}`, dataToSend);
      } else {
        await api.post("/users", form);
      }

      setModalOpen(false);
      setEditing(null);
      resetForm();

      await fetchUsers(search);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Erreur lors de l'enregistrement de l'utilisateur."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cet utilisateur ?")) return;

    try {
      await api.delete(`/users/${id}`);
      await fetchUsers(search);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Erreur lors de la suppression de l'utilisateur."
      );
    }
  };

  const getInitial = (nom) => {
    return nom?.trim()?.charAt(0)?.toUpperCase() || "U";
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case "admin":
        return "Administrateur";

      case "manager":
        return "Gestionnaire";

      default:
        return "Utilisateur";
    }
  };

  return (
    <div
      className="min-h-[calc(100vh-72px)] bg-slate-50"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div
              className="text-[10px] font-semibold tracking-[0.25em] text-[#f94f03] mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              MISFAT · ADMINISTRATION
            </div>

            <h1
              className="text-[#0f1d42] text-2xl lg:text-3xl font-bold tracking-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Utilisateurs
            </h1>

            <p className="text-slate-500 text-sm mt-1.5">
              Gérez les comptes et les accès à la plateforme.
            </p>
          </div>

          <button
            onClick={openNewUser}
            className="inline-flex items-center justify-center gap-2 bg-[#f94f03] hover:bg-[#d5450a] text-white rounded-md px-4 py-2.5 text-sm font-semibold transition shadow-sm"
          >
            <Plus size={17} />
            Nouvel utilisateur
          </button>
        </div>

        {/* ================= RECHERCHE ================= */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 mb-5 shadow-sm">
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher par nom ou email..."
                className="w-full bg-white border border-slate-200 rounded-md pl-10 pr-3.5 py-2.5 text-[#0f1d42] text-sm placeholder:text-slate-400 outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-md bg-[#0f1d42] hover:bg-[#172750] text-white transition"
            >
              <Search size={16} />
              Rechercher
            </button>
          </form>
        </div>

        {/* ================= ERROR ================= */}
        {error && (
          <div className="mb-5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md px-4 py-3">
            {error}
          </div>
        )}

        {/* ================= TABLE ================= */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">

          {/* Table header */}
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">

              <div className="w-9 h-9 rounded-md bg-[#0f1d42]/[0.06] flex items-center justify-center">
                <UsersIcon size={18} className="text-[#0f1d42]" />
              </div>

              <div>
                <h2
                  className="font-semibold text-[#0f1d42]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Liste des utilisateurs
                </h2>

                <p className="text-xs text-slate-400 mt-0.5">
                  {users.length} utilisateur
                  {users.length !== 1 ? "s" : ""}
                </p>
              </div>

            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-14 flex flex-col items-center justify-center">
              <div className="w-9 h-9 border-2 border-[#0f1d42]/20 border-t-[#f94f03] rounded-full animate-spin mb-3" />

              <p className="text-sm text-slate-500">
                Chargement des utilisateurs...
              </p>
            </div>
          ) : users.length === 0 ? (
            /* Empty state */
            <div className="py-14 px-5 text-center">

              <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <UsersIcon size={22} className="text-slate-400" />
              </div>

              <p className="text-sm font-medium text-[#0f1d42]">
                Aucun utilisateur trouvé
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Ajoutez un utilisateur pour commencer.
              </p>

              <button
                onClick={openNewUser}
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#f94f03] hover:bg-[#d5450a] text-white text-xs font-semibold rounded-md transition"
              >
                <Plus size={14} />
                Ajouter un utilisateur
              </button>

            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">

                <thead>
                  <tr className="text-left bg-slate-50 border-b border-slate-200">

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Utilisateur
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Email
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Rôle
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Statut
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase text-right">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u._id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition"
                    >

                      {/* Utilisateur */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">

                          <div className="w-9 h-9 rounded-full bg-[#0f1d42] flex items-center justify-center shrink-0">
                            <span className="text-white text-xs font-bold">
                              {getInitial(u.nom)}
                            </span>
                          </div>

                          <div>
                            <div className="font-semibold text-[#0f1d42]">
                              {u.nom || "Utilisateur"}
                            </div>

                            <div className="text-[11px] text-slate-400">
                              Compte MISFAT
                            </div>
                          </div>

                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail size={14} className="text-slate-400" />
                          {u.email}
                        </div>
                      </td>

                      {/* Rôle */}
                      <td className="px-5 py-4">
                        {u.role === "admin" ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0f1d42]/[0.07] text-[#0f1d42] text-xs font-semibold">
                            <ShieldCheck size={13} />
                            {getRoleLabel(u.role)}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                            <User size={13} />
                            {getRoleLabel(u.role)}
                          </span>
                        )}
                      </td>

                      {/* Statut */}
                      <td className="px-5 py-4">
                        {u.actif !== false ? (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                            <UserCheck size={13} />
                            Actif
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 px-2.5 py-1 rounded-full text-xs font-semibold">
                            <UserX size={13} />
                            Inactif
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">

                          <button
                            onClick={() => openEditUser(u)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#0f1d42] hover:bg-[#0f1d42]/[0.06] transition"
                          >
                            <Pencil size={13} />
                            Modifier
                          </button>

                          <button
                            onClick={() => handleDelete(u._id)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-red-500 hover:bg-red-50 transition"
                          >
                            <Trash2 size={13} />
                            Supprimer
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between mt-6 text-[11px] text-slate-400">
          <span>MISFAT FILTRATION · PLATEFORME INTERNE</span>
          <span>Administration des utilisateurs</span>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1d42]/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">

            {/* Modal header */}
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2
                  className="text-lg font-bold text-[#0f1d42]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {editing
                    ? "Modifier l'utilisateur"
                    : "Nouvel utilisateur"}
                </h2>

                <p className="text-xs text-slate-400 mt-1">
                  {editing
                    ? "Modifiez les informations du compte."
                    : "Créez un nouveau compte utilisateur."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setEditing(null);
                  resetForm();
                }}
                className="text-slate-400 hover:text-[#0f1d42] text-xl"
              >
                ×
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSave} className="p-6 space-y-4">

              {/* Nom */}
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase">
                  Nom
                </label>

                <input
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  required
                  placeholder="Nom de l'utilisateur"
                  className="w-full border border-slate-200 rounded-md px-3.5 py-2.5 text-sm text-[#0f1d42] outline-none focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="utilisateur@misfat.tn"
                  className="w-full border border-slate-200 rounded-md px-3.5 py-2.5 text-sm text-[#0f1d42] outline-none focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                />
              </div>

              {/* Mot de passe */}
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase">
                  Mot de passe
                </label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required={!editing}
                  placeholder={
                    editing
                      ? "Laisser vide pour conserver l'actuel"
                      : "Mot de passe"
                  }
                  className="w-full border border-slate-200 rounded-md px-3.5 py-2.5 text-sm text-[#0f1d42] outline-none focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase">
                  Rôle
                </label>

                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-md px-3.5 py-2.5 text-sm text-[#0f1d42] outline-none focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                >
                  <option value="user">Utilisateur</option>
                  <option value="manager">Gestionnaire</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>

              {/* Actif */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="actif"
                  checked={form.actif}
                  onChange={handleChange}
                  className="w-4 h-4 accent-[#f94f03]"
                />

                <span className="text-sm text-slate-600">
                  Compte actif
                </span>
              </label>

              {/* Buttons */}
              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setEditing(null);
                    resetForm();
                  }}
                  className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-md py-2.5 text-sm font-medium transition"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#f94f03] hover:bg-[#d5450a] text-white rounded-md py-2.5 text-sm font-semibold transition"
                >
                  {editing ? "Enregistrer" : "Créer le compte"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}