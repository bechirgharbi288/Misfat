import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  AlertTriangle,
  Wallet,
  ArrowRight,
  Boxes,
  TrendingDown,
} from "lucide-react";
import api from "../services/api.js";

const CATEGORIE_LABELS = {
  filtre_huile: "Filtre à huile",
  filtre_air: "Filtre à air",
  filtre_carburant: "Filtre à carburant",
  filtre_habitacle: "Filtre d'habitat",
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

  if (loading) {
    return (
      <div
        className="min-h-[calc(100vh-72px)] bg-slate-50 flex items-center justify-center"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-2 border-[#0f1d42]/20 border-t-[#f94f03] rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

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
              Tableau de bord
            </h1>

            <p className="text-slate-500 text-sm mt-1.5">
              Vue d'ensemble de votre stock et des niveaux d'alerte.
            </p>
          </div>

          <Link
            to="/produits"
            className="inline-flex items-center justify-center gap-2 bg-[#0f1d42] hover:bg-[#172750] text-white rounded-md px-4 py-2.5 text-sm font-medium transition"
          >
            <Package size={16} />
            Gérer les produits
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* ================= STATISTIQUES ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

          {/* Produits */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  Produits référencés
                </p>

                <p
                  className="text-3xl font-bold text-[#0f1d42] mt-2"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {stats.totalProduits}
                </p>
              </div>

              <div className="w-10 h-10 rounded-md bg-[#0f1d42]/[0.06] flex items-center justify-center">
                <Boxes size={20} className="text-[#0f1d42]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
              <Package size={13} />
              <span>Références disponibles</span>
            </div>
          </div>

          {/* Alertes */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  Produits en alerte
                </p>

                <p
                  className="text-3xl font-bold text-[#f94f03] mt-2"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {stats.totalAlertes}
                </p>
              </div>

              <div className="w-10 h-10 rounded-md bg-[#f94f03]/[0.08] flex items-center justify-center">
                <AlertTriangle size={20} className="text-[#f94f03]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
              <TrendingDown size={13} />
              <span>Stock sous le seuil défini</span>
            </div>
          </div>

          {/* Valeur */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                  Valeur du stock
                </p>

                <p
                  className="text-3xl font-bold text-[#0f1d42] mt-2"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {stats.valeurStock.toLocaleString("fr-FR")}
                  <span className="text-base font-semibold ml-1">DT</span>
                </p>
              </div>

              <div className="w-10 h-10 rounded-md bg-[#0f1d42]/[0.06] flex items-center justify-center">
                <Wallet size={20} className="text-[#0f1d42]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
              <Wallet size={13} />
              <span>Valorisation totale du stock</span>
            </div>
          </div>
        </div>

        {/* ================= ALERTES ================= */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">

          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[#f94f03]/[0.08] flex items-center justify-center">
                  <AlertTriangle size={15} className="text-[#f94f03]" />
                </div>

                <h2
                  className="font-semibold text-[#0f1d42]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Alertes de rupture de stock
                </h2>
              </div>

              <p className="text-xs text-slate-400 mt-1 ml-9">
                Produits dont le stock atteint ou passe sous le seuil d'alerte.
              </p>
            </div>

            <Link
              to="/produits"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f94f03] hover:text-[#c23f02] transition"
            >
              Voir tous les produits
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Contenu */}
          {stats.produitsEnAlerte.length === 0 ? (
            <div className="py-12 px-5 text-center">
              <div className="mx-auto w-11 h-11 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
                <Package size={20} className="text-emerald-600" />
              </div>

              <p className="text-sm font-medium text-[#0f1d42]">
                Aucune alerte
              </p>

              <p className="text-xs text-slate-400 mt-1">
                Tous les niveaux de stock sont actuellement suffisants.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">

                <thead>
                  <tr className="bg-slate-50 text-left border-b border-slate-200">
                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Référence
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Désignation
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
                      Catégorie
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase text-center">
                      Stock
                    </th>

                    <th className="px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase text-center">
                      Seuil
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {stats.produitsEnAlerte.map((p) => (
                    <tr
                      key={p._id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-[#0f1d42]">
                          {p.reference}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {p.designation}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#0f1d42]/[0.06] text-[#0f1d42] text-xs font-medium">
                          {CATEGORIE_LABELS[p.categorie] || p.categorie}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[34px] px-2 py-1 rounded-md bg-[#f94f03]/[0.08] text-[#f94f03] font-bold">
                          {p.quantiteStock}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center text-slate-400 font-medium">
                        {p.seuilAlerte}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 text-[11px] text-slate-400">
          <span>MISFAT FILTRATION · PLATEFORME INTERNE</span>
          <span>Gestion des stocks</span>
        </div>

      </div>
    </div>
  );
}