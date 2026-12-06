/**
 * Ressources component - Page des ressources avec chargement depuis localStorage
 */

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Ressources = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedResources = localStorage.getItem("adminResources");
    if (savedResources) {
      const parsedResources = JSON.parse(savedResources);
      setResources(parsedResources);
      setFilteredResources(parsedResources);
    } else {
      const defaultResources = [
        {
          id: 1,
          title: "Guide complet React Hooks",
          description:
            "Tout ce que vous devez savoir sur les hooks React, avec des exemples pratiques",
          type: "tutorial",
          category: "React",
          date: new Date().toISOString(),
          author: "Emmanuel AMELA",
        },
        {
          id: 2,
          title: "Package NPM: utils-js",
          description: "Collection d'utilitaires JavaScript réutilisables",
          type: "package",
          category: "JavaScript",
          date: new Date().toISOString(),
          author: "Emmanuel AMELA",
        },
        {
          id: 3,
          title: "Snippet: Hook useFetch personnalisé",
          description:
            "Hook React pour gérer les appels API avec gestion d'état",
          type: "snippet",
          category: "React",
          date: new Date().toISOString(),
          author: "Emmanuel AMELA",
        },
        {
          id: 4,
          title: "Optimisation des performances en React",
          description:
            "Techniques avancées pour améliorer les performances de vos applications React",
          type: "article",
          category: "React",
          date: new Date().toISOString(),
          author: "Emmanuel AMELA",
        },
      ];

      setResources(defaultResources);
      setFilteredResources(defaultResources);
      localStorage.setItem("adminResources", JSON.stringify(defaultResources));
    }
  }, []);

  useEffect(() => {
    let filtered = resources;

    if (filterType !== "all") {
      filtered = filtered.filter((resource) => resource.type === filterType);
    }

    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(term) ||
          resource.description.toLowerCase().includes(term) ||
          resource.category.toLowerCase().includes(term)
      );
    }

    setFilteredResources(filtered);
  }, [resources, filterType, searchTerm]);

  return (
    <section
      id="ressources"
      style={{
        minHeight: "100vh",
        paddingTop: "6rem",
        backgroundColor: "#f8f9fa",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "2rem",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "2.5rem",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: "#2c3e50",
              marginBottom: "0.75rem",
            }}
          >
            Ressources & Tutoriels
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "#5d6d7e",
              maxWidth: "600px",
              margin: "0 auto 1.5rem",
              lineHeight: 1.6,
            }}
          >
            Packages npm, tutoriels, snippets de code et ressources de
            développement
          </p>

          <Link
            to="/"
            style={{
              display: "inline-block",
              color: "#3498db",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.4rem",
                    color: "#5d6d7e",
                    fontSize: "0.9rem",
                  }}
                >
                  Filtrer par type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  style={{
                    padding: "0.5rem 1rem",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                  }}
                >
                  <option value="all">Tous les types</option>
                  <option value="tutorial">Tutoriels</option>
                  <option value="package">Packages NPM</option>
                  <option value="snippet">Snippets de code</option>
                  <option value="article">Articles</option>
                  <option value="video">Vidéos</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.4rem",
                    color: "#5d6d7e",
                    fontSize: "0.9rem",
                  }}
                >
                  Rechercher
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher une ressource..."
                  style={{
                    padding: "0.5rem 1rem",
                    border: "1px solid #ddd",
                    borderRadius: "5px",
                    fontSize: "1rem",
                    minWidth: "220px",
                  }}
                />
              </div>
            </div>

            <p
              style={{
                margin: 0,
                color: "#7f8c8d",
                fontSize: "0.9rem",
              }}
            >
              {filteredResources.length} ressource(s)
            </p>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          }}
        >
          {filteredResources.length === 0 ? (
            <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
              <h3 style={{ color: "#5d6d7e", marginBottom: "0.5rem" }}>
                Aucune ressource trouvée
              </h3>
              <p style={{ color: "#7f8c8d", margin: 0 }}>
                Aucune ressource ne correspond à vos critères de recherche.
              </p>
            </div>
          ) : (
            filteredResources.map((resource, index) => (
              <article
                key={resource.id}
                style={{
                  marginBottom:
                    index === filteredResources.length - 1 ? 0 : "1.5rem",
                  paddingBottom:
                    index === filteredResources.length - 1 ? 0 : "1.5rem",
                  borderBottom:
                    index === filteredResources.length - 1
                      ? "none"
                      : "1px solid #eee",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 0.35rem",
                    color: "#2c3e50",
                    fontSize: "1.15rem",
                  }}
                >
                  {resource.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 0.5rem",
                    fontSize: "0.85rem",
                    color: "#7f8c8d",
                  }}
                >
                  {resource.type}
                  {resource.category ? ` · ${resource.category}` : ""}
                  {" · "}
                  {new Date(resource.date).toLocaleDateString()}
                  {" · "}
                  {resource.author || "Emmanuel AMELA"}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "#5d6d7e",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {resource.description}
                </p>
              </article>
            ))
          )}
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
            marginTop: "2rem",
            textAlign: "center",
          }}
        >
          <h3 style={{ color: "#2c3e50", marginBottom: "0.75rem" }}>
            Vous souhaitez plus de ressources ?
          </h3>
          <p
            style={{
              color: "#5d6d7e",
              marginBottom: "1.5rem",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.6,
            }}
          >
            Connectez-vous pour accéder à plus de fonctionnalités, poser vos
            questions et échanger avec d&apos;autres développeurs.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => {
                const user = localStorage.getItem("currentUser");
                if (user) {
                  alert(
                    "Vous êtes déjà connecté ! Accédez à votre tableau de bord pour plus de fonctionnalités."
                  );
                } else {
                  alert(
                    "Connectez-vous ou inscrivez-vous pour accéder à toutes les fonctionnalités."
                  );
                }
              }}
              style={{
                backgroundColor: "#3498db",
                color: "white",
                border: "none",
                padding: "0.75rem 1.4rem",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: 500,
              }}
            >
              Rejoindre la communauté
            </button>

            <a
              href="mailto:contact@emmanuelamela.com"
              style={{
                backgroundColor: "transparent",
                color: "#3498db",
                border: "1px solid #3498db",
                padding: "0.75rem 1.4rem",
                borderRadius: "5px",
                fontSize: "1rem",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Proposer une ressource
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ressources;
