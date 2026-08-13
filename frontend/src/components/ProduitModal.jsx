import { useEffect, useState } from "react";

const CATEGORIES = [
  { value: "filtre_huile", label: "Filtre à huile" },
  { value: "filtre_air", label: "Filtre à air" },
  { value: "filtre_carburant", label: "Filtre à carburant" },
  { value: "filtre_habitacle", label: "Filtre d'habitacle" },
];

const TYPES_VEHICULE = [
  { value: "leger", label: "Véhicule léger" },
  { value: "bus", label: "Bus" },
  { value: "agricole", label: "Engin agricole" },
  { value: "industriel", label: "Engin industriel" },
];

const EMPTY = {
  reference: "",
  designation: "",
  categorie: "filtre_huile",
  typeVehicule: "leger",
  quantiteStock: 0,
  seuilAlerte: 10,
  unite: "pièce",
  emplacement: "",
  fournisseur: "",
  prixUnitaire: 0,
};

export default function ProduitModal({ produit, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    if (produit) setForm(produit);
    else setForm(EMPTY);
  }, [produit]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((f) => ({ ...f, [name]: type === "number" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-navy-950">
            {produit ? "Modifier le produit" : "Nouveau produit"}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-md px-3 py-2">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Référence</label>
              <input
                name="reference"
                required
                value={form.reference}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Désignation</label>
              <input
                name="designation"
                required
                value={form.designation}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Catégorie</label>
              <select
                name="categorie"
                value={form.categorie}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Type de véhicule</label>
              <select
                name="typeVehicule"
                value={form.typeVehicule}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              >
                {TYPES_VEHICULE.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Qté en stock</label>
              <input
                type="number"
                name="quantiteStock"
                min="0"
                value={form.quantiteStock}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Seuil d'alerte</label>
              <input
                type="number"
                name="seuilAlerte"
                min="0"
                value={form.seuilAlerte}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Prix unitaire (DT)</label>
              <input
                type="number"
                name="prixUnitaire"
                min="0"
                step="0.01"
                value={form.prixUnitaire}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Emplacement</label>
              <input
                name="emplacement"
                value={form.emplacement}
                onChange={handleChange}
                placeholder="Ex : Rayon A-12"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Fournisseur</label>
              <input
                name="fournisseur"
                value={form.fournisseur}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm rounded-md bg-navy-950 text-white hover:bg-navy-800"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
