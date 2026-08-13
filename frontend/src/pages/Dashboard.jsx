import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

const CATEGORIE_LABELS = {
  filtre_huile: "Filtre à huile",
  filtre_air: "Filtre à air",
  filtre_carburant: "Filtre à carburant",
  filtre_habitacle: "Filtre d'habitacle",
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/produits/stats/dashboard");
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <p className="p-6 text-slate-500">Chargement...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-navy-950 mb-6">Tableau de bord</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Produits référencés</p>
          <p className="text-3xl font-bold text-navy-950 mt-1">{stats.totalProduits}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Produits en alerte</p>
          <p className="text-3xl font-bold text-alert mt-1">{stats.totalAlertes}</p>
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-sm text-slate-500">Valeur du stock</p>
          <p className="text-3xl font-bold text-navy-950 mt-1">
            {stats.valeurStock.toLocaleString("fr-FR")} DT
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-navy-950">Alertes de rupture de stock</h2>
          <Link to="/produits" className="text-sm text-alert hover:underline">
            Voir tous les produits
          </Link>
        </div>
        {stats.produitsEnAlerte.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">Aucune alerte pour le moment.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="px-5 py-2 font-medium">Référence</th>
                <th className="px-5 py-2 font-medium">Désignation</th>
                <th className="px-5 py-2 font-medium">Catégorie</th>
                <th className="px-5 py-2 font-medium">Stock</th>
                <th className="px-5 py-2 font-medium">Seuil</th>
              </tr>
            </thead>
            <tbody>
              {stats.produitsEnAlerte.map((p) => (
                <tr key={p._id} className="border-b border-slate-50">
                  <td className="px-5 py-2">{p.reference}</td>
                  <td className="px-5 py-2">{p.designation}</td>
                  <td className="px-5 py-2">{CATEGORIE_LABELS[p.categorie]}</td>
                  <td className="px-5 py-2 text-alert font-medium">{p.quantiteStock}</td>
                  <td className="px-5 py-2 text-slate-400">{p.seuilAlerte}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
