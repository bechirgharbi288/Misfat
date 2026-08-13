import { useEffect, useState } from "react";
import api from "../services/api.js";

export default function Mouvements() {
  const [mouvements, setMouvements] = useState([]);
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ produit: "", type: "entree", quantite: 1, motif: "" });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [mvtRes, prodRes] = await Promise.all([
        api.get("/mouvements"),
        api.get("/produits"),
      ]);
      setMouvements(mvtRes.data);
      setProduits(prodRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "quantite" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.produit) {
      setError("Veuillez sélectionner un produit");
      return;
    }
    try {
      await api.post("/mouvements", form);
      setForm({ produit: "", type: "entree", quantite: 1, motif: "" });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-navy-950 mb-6">Mouvements de stock</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire de saisie */}
        <div className="bg-white rounded-lg border border-slate-200 p-5 h-fit">
          <h2 className="font-semibold text-navy-950 mb-4">Nouvelle opération</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-md px-3 py-2">
                {error}
              </div>
            )}
            <div>
              <label className="block text-xs text-slate-500 mb-1">Produit</label>
              <select
                name="produit"
                value={form.produit}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="">-- Sélectionner --</option>
                {produits.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.reference} - {p.designation} (stock : {p.quantiteStock})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-500 mb-1">Type d'opération</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: "entree" }))}
                  className={`flex-1 py-2 text-sm rounded-md border ${
                    form.type === "entree"
                      ? "bg-green-50 border-green-300 text-green-700 font-medium"
                      : "border-slate-300 text-slate-500"
                  }`}
                >
                  Entrée
                </button>
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: "sortie" }))}
                  className={`flex-1 py-2 text-sm rounded-md border ${
                    form.type === "sortie"
                      ? "bg-red-50 border-red-300 text-red-700 font-medium"
                      : "border-slate-300 text-slate-500"
                  }`}
                >
                  Sortie
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-500 mb-1">Quantité</label>
              <input
                type="number"
                name="quantite"
                min="1"
                value={form.quantite}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-500 mb-1">Motif</label>
              <input
                name="motif"
                value={form.motif}
                onChange={handleChange}
                placeholder="Ex : Réception commande, Livraison client..."
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-navy-950 hover:bg-navy-800 text-white text-sm font-medium rounded-md py-2"
            >
              Valider l'opération
            </button>
          </form>
        </div>

        {/* Historique */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="font-semibold text-navy-950">Historique</h2>
          </div>
          {loading ? (
            <p className="p-5 text-slate-500 text-sm">Chargement...</p>
          ) : mouvements.length === 0 ? (
            <p className="p-5 text-slate-500 text-sm">Aucun mouvement enregistré.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-slate-100 bg-slate-50">
                  <th className="px-5 py-2 font-medium">Date</th>
                  <th className="px-5 py-2 font-medium">Produit</th>
                  <th className="px-5 py-2 font-medium">Type</th>
                  <th className="px-5 py-2 font-medium">Qté</th>
                  <th className="px-5 py-2 font-medium">Par</th>
                </tr>
              </thead>
              <tbody>
                {mouvements.map((m) => (
                  <tr key={m._id} className="border-b border-slate-50">
                    <td className="px-5 py-2 text-slate-500">
                      {new Date(m.createdAt).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-5 py-2">
                      {m.produit?.reference} - {m.produit?.designation}
                    </td>
                    <td className="px-5 py-2">
                      <span
                        className={
                          m.type === "entree"
                            ? "text-green-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {m.type === "entree" ? "Entrée" : "Sortie"}
                      </span>
                    </td>
                    <td className="px-5 py-2">{m.quantite}</td>
                    <td className="px-5 py-2 text-slate-500">{m.utilisateur?.nom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
