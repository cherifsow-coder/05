import { useEffect, useState } from "react";
import { HashRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import Accueil from "./page/Accueil";
import Catalogue from "./page/Catalogue";
import Contact from "./page/Contact";

const initialArticles = [
  {
    id: "ordinateur-portable-pro-14",
    name: "Ordinateur Portable Pro 14",
    category: "INFORMATIQUE",
    price: 450000,
    description:
      "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.",
  },
  {
    id: "ecran-ips-27-pouces",
    name: "Écran IPS 27 pouces",
    category: "PÉRIPHÉRIQUES",
    price: 135000,
    description:
      "Écran professionnel haute résolution avec une excellente restitution des couleurs.",
  },
  {
    id: "clavier-mecanique-sans-fil",
    name: "Clavier Mécanique Sans Fil",
    category: "ACCESSOIRES",
    price: 45000,
    description:
      "Clavier mécanique compact, confortable et connecté sans fil.",
  },
];

export default function App() {
  const [articles, setArticles] = useState(() => {
    try {
      const savedArticles = localStorage.getItem("monapp-articles");
      return savedArticles ? JSON.parse(savedArticles) : initialArticles;
    } catch {
      return initialArticles;
    }
  });

  useEffect(() => {
    localStorage.setItem("monapp-articles", JSON.stringify(articles));
  }, [articles]);

  const addArticle = (article) => {
    setArticles((currentArticles) => [
      ...currentArticles,
      {
        ...article,
        id: `${article.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now()}`,
      },
    ]);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-[#f8fafc] text-slate-800">
        <nav className="h-16 bg-[#1d2b4a] text-white shadow-md">
          <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4">
            <Link to="/" className="text-lg font-bold text-emerald-400">
              MonApp
            </Link>
            <div className="flex items-center gap-6 text-sm">
              {[
                { to: "/", label: "Accueil", end: true },
                { to: "/catalogue", label: "Catalogue" },
                { to: "/contact", label: "Contact" },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive
                      ? "text-emerald-400"
                      : "text-slate-200 transition-colors hover:text-emerald-400"
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-4 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route
              path="/catalogue"
              element={<Catalogue articles={articles} onAddArticle={addArticle} />}
            />
            <Route
              path="/article/:articleId"
              element={<Catalogue articles={articles} onAddArticle={addArticle} />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <div className="rounded-lg border border-slate-200 bg-white p-8">
                  Page introuvable
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

