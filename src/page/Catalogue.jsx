import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("fr-FR").format(Number(price)) + " FCFA";

export default function Catalogue({ articles, onAddArticle }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "INFORMATIQUE",
    price: "",
    description: "",
  });
  const { articleId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsFormOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const selectedArticle = articleId
    ? articles.find((article) => article.id === articleId)
    : null;

  const submitArticle = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.price) return;

    onAddArticle({
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      description:
        form.description.trim() || "Un nouvel article ajouté au catalogue.",
    });
    setForm({
      name: "",
      category: "INFORMATIQUE",
      price: "",
      description: "",
    });
    setIsFormOpen(false);
  };

  if (selectedArticle) {
    return (
      <div className="mx-auto max-w-lg">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="mb-3 text-xs font-bold tracking-wide text-emerald-500">
            {selectedArticle.category}
          </p>
          <h1 className="mb-2 text-2xl font-bold text-slate-900">
            {selectedArticle.name}
          </h1>
          <p className="mb-5 text-lg font-bold text-emerald-600">
            {formatPrice(selectedArticle.price)}
          </p>
          <div className="mb-4 border-t border-slate-200 pt-5">
            <p className="text-sm text-slate-500">{selectedArticle.description}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/catalogue")}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Retour au catalogue
          </button>
        </article>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-7 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Notre Catalogue</h1>
        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          + Nouvel article
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.id}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="mb-3 text-xs font-bold tracking-wide text-emerald-500">
              {article.category}
            </p>
            <h2 className="mb-2 text-base font-bold text-slate-900">
              {article.name}
            </h2>
            <p className="mb-5 text-sm font-semibold text-slate-600">
              {formatPrice(article.price)}
            </p>
            <Link
              to={`/article/${article.id}`}
              className="flex h-10 items-center justify-center rounded-md bg-[#252d46] text-sm font-semibold text-white transition-colors hover:bg-[#1d2440]"
            >
              Voir les détails
            </Link>
          </article>
        ))}
      </div>

      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/30 px-4 pt-20"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsFormOpen(false);
          }}
        >
          <form
            onSubmit={submitArticle}
            className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl"
          >
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              Ajouter un nouvel article
            </h2>

            <label className="mb-4 block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700">
                Nom de l'article
              </span>
              <input
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Ex: Souris"
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <label className="mb-4 block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700">
                Catégorie
              </span>
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option>INFORMATIQUE</option>
                <option>PÉRIPHÉRIQUES</option>
                <option>ACCESSOIRES</option>
              </select>
            </label>

            <label className="mb-4 block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700">
                Prix (en FCFA)
              </span>
              <input
                required
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                placeholder="Ex: 15000"
                className="h-11 w-full rounded-md border border-slate-200 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <label className="mb-5 block">
              <span className="mb-1.5 block text-xs font-bold text-slate-700">
                Description
              </span>
              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                placeholder="Caractéristiques principales..."
                rows="3"
                className="w-full resize-none rounded-md border border-slate-200 px-3 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </label>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-md px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                Enregistrer l'article
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}