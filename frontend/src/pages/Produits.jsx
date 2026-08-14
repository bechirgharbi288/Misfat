import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Package,
  Pencil,
  Trash2,
  AlertTriangle,
  MapPin,
} from "lucide-react";
import api from "../services/api.js";
import ProduitModal from "../components/ProduitModal.jsx";

const CATEGORIE_LABELS = {
  filtre_huile: "Filtre à huile",
  filtre_air: "Filtre à air",
  filtre_carburant: "Filtre à carburant",
  filtre_habitacle: "Filtre d'habitat",
};

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchProduits = async (searchTerm = "") => {
    setLoading(true);

    try {
      const { data } = await api.get("/produits", {
        params: { search: searchTerm },
      });

      setProduits(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduits();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProduits(search);
  };

  const handleSave = async (form) => {
    try {
      if (editing) {
        await api.put(`/produits/${editing._id}`, form);
      } else {
        await api.post("/produits", form);
      }

      setModalOpen(false);
      setEditing(null);
      fetchProduits(search);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce produit ?")) return;

    try {
      await api.delete(`/produits/${id}`);
      fetchProduits(search);
    } catch (err) {
      console.error(err);
    }
  };

  const openNewProduct = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEditProduct = (produit) => {
    setEditing(produit);
    setModalOpen(true);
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
              MISFAT · STOCK
            </div>

            <h1
              className="text-[#0f1d42] text-2xl lg:text-3xl font-bold tracking-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Produits
            </h1>

            <p className="text-slate-500 text-sm mt-1.5">
              Gérez les références et les niveaux de stock.
            </p>
          </div>

          <button
            onClick={openNewProduct}
            className="inline-flex items-center justify-center gap-2 bg-[#f94f03] hover:bg-[#d5450a] text-white rounded-md px-4 py-2.5 text-sm font-semibold transition shadow-sm"
          >
            <Plus size={17} />
            Nouveau produit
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
                placeholder="Rechercher par référence ou désignation..."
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

        {/* ================= TABLE ================= */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">

          {/* Table header */}
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-md bg-[#0f1d42]/[0.06] flex items-center justify-center">
                <Package size={18} className="text-[#0f1d42]" />
              </div>

              <div>
                <h2
                  className="font-semibold text-[#0f1d42]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Liste des produits
                </h2>

                <p className="text-xs text-slate-400 mt-0.5">
                  {produits.length} produit
                  {produits.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-14 flex flex-col items-center justify-center">
              <div className="w-9 h-9 border-2 border-[#0f1d42]/20 border-t-[#f94f03] rounded-full animate-spin mb-3" />

              <p className="text-sm text-slate-500">
                Chargement des produits...
              </p>
            </div>
          ) : produits.length === 0 ? (
            /* Empty state */
            <div className="py-14 px-5 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <Package size={22} className="text-slate-400" />
              </div>

              <p className="text-sm font-medium text-[#0f1d42]">
                Aucun produit trouvé
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Modifiez votre recherche ou ajoutez un nouveau produit.
              </p>

              <button
                onClick={openNewProduct}
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[#f94f03] hover:bg-[#d5450a] text-white text-xs font-semibold rounded-md transition"
              >
                <Plus size={14} />
                Ajouter un produit
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">

                <thead>
                  <tr className="text-left bg-slate-50 border-b border-slate-200">

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Référence
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Désignation
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Catégorie
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Stock
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Emplacement
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase text-right">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody>
                  {produits.map((p) => (
                    <tr
                      key={p._id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition"
                    >

                      {/* Référence */}
                      <td className="px-5 py-4">
                        <span className="font-semibold text-[#0f1d42]">
                          {p.reference}
                        </span>
                      </td>

                      {/* Désignation */}
                      <td className="px-5 py-4">
                        <span className="text-slate-700">
                          {p.designation}
                        </span>
                      </td>

                      {/* Catégorie */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#0f1d42]/[0.06] text-[#0f1d42] text-xs font-medium">
                          {CATEGORIE_LABELS[p.categorie] || p.categorie}
                        </span>
                      </td>

                      {/* Stock */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">

                          <span
                            className={
                              p.enAlerte
                                ? "font-bold text-[#f94f03]"
                                : "font-medium text-slate-700"
                            }
                          >
                            {p.quantiteStock} {p.unite}
                          </span>

                          {p.enAlerte && (
                            <span className="inline-flex items-center gap-1 bg-[#f94f03]/[0.08] text-[#f94f03] px-2 py-1 rounded-full text-[10px] font-semibold">
                              <AlertTriangle size={11} />
                              Alerte
                            </span>
                          )}

                        </div>
                      </td>

                      {/* Emplacement */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <MapPin size={14} className="text-slate-400" />

                          <span>
                            {p.emplacement || "—"}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">

                          <button
                            onClick={() => openEditProduct(p)}
                            title="Modifier"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-[#0f1d42] hover:bg-[#0f1d42]/[0.06] transition"
                          >
                            <Pencil size={13} />
                            Modifier
                          </button>

                          <button
                            onClick={() => handleDelete(p._id)}
                            title="Supprimer"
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
          <span>Gestion des produits</span>
        </div>

      </div>

      {/* ================= MODAL ================= */}
      {modalOpen && (
        <ProduitModal
          produit={editing}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}