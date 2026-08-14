import { useEffect, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  ClipboardList,
  Package,
  Plus,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api.js";

export default function Mouvements() {
  const [mouvements, setMouvements] = useState([]);
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    produit: "",
    type: "entree",
    quantite: 1,
    motif: "",
  });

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
      setError("Impossible de charger les données.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((f) => ({
      ...f,
      [name]: name === "quantite" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.produit) {
      setError("Veuillez sélectionner un produit.");
      return;
    }

    if (!form.quantite || form.quantite < 1) {
      setError("La quantité doit être supérieure à 0.");
      return;
    }

    try {
      await api.post("/mouvements", form);

      setForm({
        produit: "",
        type: "entree",
        quantite: 1,
        motif: "",
      });

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'enregistrement de l'opération."
      );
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
              MISFAT · STOCK
            </div>

            <h1
              className="text-[#0f1d42] text-2xl lg:text-3xl font-bold tracking-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Mouvements de stock
            </h1>

            <p className="text-slate-500 text-sm mt-1.5">
              Enregistrez les entrées et sorties et consultez l'historique.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <ClipboardList size={15} />
            <span>Gestion des opérations</span>
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ================= FORMULAIRE ================= */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 h-fit">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-md bg-[#f94f03]/[0.08] flex items-center justify-center">
                <Plus size={19} className="text-[#f94f03]" />
              </div>

              <div>
                <h2
                  className="font-semibold text-[#0f1d42]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Nouvelle opération
                </h2>

                <p className="text-xs text-slate-400 mt-0.5">
                  Mettre à jour le stock
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Erreur */}
              {error && (
                <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-md px-3.5 py-3">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Produit */}
              <div>
                <label
                  className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Produit
                </label>

                <div className="relative">
                  <Package
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />

                  <select
                    name="produit"
                    value={form.produit}
                    onChange={handleChange}
                    className="w-full appearance-none bg-white border border-slate-200 rounded-md pl-10 pr-3.5 py-2.5 text-[#0f1d42] text-sm outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                  >
                    <option value="">Sélectionner un produit</option>

                    {produits.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.reference} - {p.designation} (stock :{" "}
                        {p.quantiteStock})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Type */}
              <div>
                <label
                  className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Type d'opération
                </label>

                <div className="grid grid-cols-2 gap-2">

                  {/* Entrée */}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        type: "entree",
                      }))
                    }
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-md border text-sm font-medium transition ${
                      form.type === "entree"
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                        : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowDownToLine size={16} />
                    Entrée
                  </button>

                  {/* Sortie */}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((f) => ({
                        ...f,
                        type: "sortie",
                      }))
                    }
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-md border text-sm font-medium transition ${
                      form.type === "sortie"
                        ? "bg-red-50 border-red-300 text-red-700"
                        : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <ArrowUpFromLine size={16} />
                    Sortie
                  </button>
                </div>
              </div>

              {/* Quantité */}
              <div>
                <label
                  className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Quantité
                </label>

                <div className="relative">
                  <Boxes
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    name="quantite"
                    min="1"
                    value={form.quantite}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-md pl-10 pr-3.5 py-2.5 text-[#0f1d42] text-sm outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                  />
                </div>
              </div>

              {/* Motif */}
              <div>
                <label
                  className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500 mb-2 uppercase"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Motif
                </label>

                <input
                  name="motif"
                  value={form.motif}
                  onChange={handleChange}
                  placeholder="Ex : Réception commande, livraison..."
                  className="w-full bg-white border border-slate-200 rounded-md px-3.5 py-2.5 text-[#0f1d42] text-sm placeholder:text-slate-400 outline-none transition focus:border-[#f94f03] focus:ring-2 focus:ring-[#f94f03]/10"
                />
              </div>

              {/* Bouton */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#f94f03] hover:bg-[#d5450a] text-white text-sm font-semibold rounded-md py-2.5 transition shadow-sm"
              >
                <CheckCircle2 size={16} />
                Valider l'opération
              </button>
            </form>
          </div>

          {/* ================= HISTORIQUE ================= */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">

            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">

                <div className="w-9 h-9 rounded-md bg-[#0f1d42]/[0.06] flex items-center justify-center">
                  <ClipboardList size={18} className="text-[#0f1d42]" />
                </div>

                <div>
                  <h2
                    className="font-semibold text-[#0f1d42]"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Historique
                  </h2>

                  <p className="text-xs text-slate-400 mt-0.5">
                    Dernières opérations de stock
                  </p>
                </div>
              </div>

              <span className="text-xs text-slate-400">
                {mouvements.length} opération
                {mouvements.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Loading */}
            {loading ? (
              <div className="py-14 flex flex-col items-center justify-center">
                <div className="w-9 h-9 border-2 border-[#0f1d42]/20 border-t-[#f94f03] rounded-full animate-spin mb-3" />

                <p className="text-sm text-slate-500">
                  Chargement de l'historique...
                </p>
              </div>
            ) : mouvements.length === 0 ? (
              /* Empty */
              <div className="py-14 px-5 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                  <ClipboardList size={22} className="text-slate-400" />
                </div>

                <p className="text-sm font-medium text-[#0f1d42]">
                  Aucun mouvement enregistré
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  Les opérations de stock apparaîtront ici.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">

                  <thead>
                    <tr className="text-left bg-slate-50 border-b border-slate-200">

                      <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                        Date
                      </th>

                      <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                        Produit
                      </th>

                      <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                        Type
                      </th>

                      <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                        Quantité
                      </th>

                      <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                        Par
                      </th>

                    </tr>
                  </thead>

                  <tbody>
                    {mouvements.map((m) => (
                      <tr
                        key={m._id}
                        className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition"
                      >

                        {/* Date */}
                        <td className="px-5 py-4 text-slate-500 whitespace-nowrap">
                          <div className="font-medium text-slate-600">
                            {new Date(
                              m.createdAt
                            ).toLocaleDateString("fr-FR")}
                          </div>

                          <div className="text-[10px] text-slate-400 mt-0.5">
                            {new Date(
                              m.createdAt
                            ).toLocaleTimeString("fr-FR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>

                        {/* Produit */}
                        <td className="px-5 py-4">
                          <div className="font-semibold text-[#0f1d42]">
                            {m.produit?.reference || "—"}
                          </div>

                          <div className="text-xs text-slate-400 mt-0.5 max-w-[220px] truncate">
                            {m.produit?.designation || "Produit inconnu"}
                          </div>
                        </td>

                        {/* Type */}
                        <td className="px-5 py-4">
                          {m.type === "entree" ? (
                            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                              <ArrowDownToLine size={12} />
                              Entrée
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                              <ArrowUpFromLine size={12} />
                              Sortie
                            </span>
                          )}
                        </td>

                        {/* Quantité */}
                        <td className="px-5 py-4">
                          <span
                            className={`font-bold ${
                              m.type === "entree"
                                ? "text-emerald-600"
                                : "text-red-600"
                            }`}
                          >
                            {m.type === "entree" ? "+" : "-"}
                            {m.quantite}
                          </span>
                        </td>

                        {/* Utilisateur */}
                        <td className="px-5 py-4 text-slate-500">
                          {m.utilisateur?.nom || "—"}
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between mt-6 text-[11px] text-slate-400">
          <span>MISFAT FILTRATION · PLATEFORME INTERNE</span>
          <span>Gestion des mouvements</span>
        </div>
      </div>
    </div>
  );
}