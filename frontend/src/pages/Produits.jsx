import { useEffect, useState } from "react";
import api from "../services/api.js";
import ProduitModal from "../components/ProduitModal.jsx";

const CATEGORIE_LABELS = {
  filtre_huile: "Filtre à huile",
  filtre_air: "Filtre à air",
  filtre_carburant: "Filtre à carburant",
  filtre_habitacle: "Filtre d'habitacle",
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
      const { data } = await api.get("/produits", { params: { search: searchTerm } });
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
    if (editing) {
      await api.put(`/produits/${editing._id}`, form);
    } else {
      await api.post("/produits", form);
    }
    setModalOpen(false);
    setEditing(null);
    fetchProduits(search);
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce produit ?")) return;
    await api.delete(`/produits/${id}`);
    fetchProduits(search);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy-950">Produits</h1>
        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="bg-navy-950 hover:bg-navy-800 text-white text-sm font-medium rounded-md px-4 py-2"
        >
          + Nouveau produit
        </button>
      </div>

      <form onSubmit={handleSearch} className="mb-4 flex gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par référence ou désignation..."
          className="flex-1 border border-slate-300 rounded-md px-3 py-2 text-sm"
        />
        <button type="submit" className="px-4 py-2 text-sm rounded-md border border-slate-300 hover:bg-slate-50">
          Rechercher
        </button>
      </form>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        {loading ? (
          <p className="p-5 text-slate-500 text-sm">Chargement...</p>
        ) : produits.length === 0 ? (
          <p className="p-5 text-slate-500 text-sm">Aucun produit trouvé.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100 bg-slate-50">
                <th className="px-5 py-3 font-medium">Référence</th>
                <th className="px-5 py-3 font-medium">Désignation</th>
                <th className="px-5 py-3 font-medium">Catégorie</th>
                <th className="px-5 py-3 font-medium">Stock</th>
                <th className="px-5 py-3 font-medium">Emplacement</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {produits.map((p) => (
                <tr key={p._id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-medium text-navy-950">{p.reference}</td>
                  <td className="px-5 py-3">{p.designation}</td>
                  <td className="px-5 py-3">{CATEGORIE_LABELS[p.categorie]}</td>
                  <td className="px-5 py-3">
                    <span className={p.enAlerte ? "text-alert font-semibold" : "text-slate-700"}>
                      {p.quantiteStock} {p.unite}
                    </span>
                    {p.enAlerte && (
                      <span className="ml-2 text-xs bg-orange-50 text-alert px-2 py-0.5 rounded-full">
                        Alerte
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-500">{p.emplacement || "—"}</td>
                  <td className="px-5 py-3 text-right space-x-2">
                    <button
                      onClick={() => {
                        setEditing(p);
                        setModalOpen(true);
                      }}
                      className="text-navy-700 hover:underline text-xs font-medium"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="text-red-500 hover:underline text-xs font-medium"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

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
