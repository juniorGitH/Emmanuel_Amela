/**
 * Ressources component - Page des ressources avec chargement depuis localStorage
 */

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const cellStyle = {
  backgroundColor: "#f9f9f9",
  borderRadius: "8px",
  padding: "1.25rem",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  border: "1px solid #ececec",
  boxSizing: "border-box",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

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
        paddingBottom: "3rem",
        backgroundColor: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "2rem 1rem",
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
              margin: "0 auto 1.25rem",
              lineHeight: 1.65,
            }}
          >
            Packages npm, tutoriels, snippets de code et ressources de
            développement
          </p>

          <Link
            to="/"
            style={{
              display: "inline-block",
              color: "#0066cc",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>

        <div
          style={{
            ...cellStyle,
            height: "auto",
            marginBottom: "2rem",
            backgroundColor: "#fff",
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
                    backgroundColor: "#fff",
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

        {filteredResources.length === 0 ? (
          <div
            style={{
              ...cellStyle,
              height: "auto",
              textAlign: "center",
              padding: "2.5rem 1.5rem",
            }}
          >
            <h3 style={{ color: "#5d6d7e", marginBottom: "0.5rem" }}>
              Aucune ressource trouvée
            </h3>
            <p style={{ color: "#7f8c8d", margin: 0 }}>
              Aucune ressource ne correspond à vos critères de recherche.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {filteredResources.map((resource) => (
              <article key={resource.id} style={cellStyle}>
                <div>
                  <h3
                    style={{
                      margin: "0 0 0.5rem",
                      color: "#222",
                      fontSize: "1.15rem",
                      fontWeight: 600,
                      lineHeight: 1.35,
                    }}
                  >
                    {resource.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 0.75rem",
                      fontSize: "0.82rem",
                      color: "#7f8c8d",
                    }}
                  >
                    {resource.type}
                    {resource.category ? ` · ${resource.category}` : ""}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      color: "#444",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {resource.description}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "0.85rem",
                    borderTop: "1px solid #e5e5e5",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                    fontSize: "0.82rem",
                    color: "#7f8c8d",
                  }}
                >
                  <span>{new Date(resource.date).toLocaleDateString()}</span>
                  <span>{resource.author || "Emmanuel AMELA"}</span>
                </div>
              </article>
            ))}
          </div>
        )}

        <div
          style={{
            ...cellStyle,
            height: "auto",
            marginTop: "2rem",
            textAlign: "center",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              color: "#222",
              margin: "0 0 0.75rem",
              fontSize: "1.2rem",
            }}
          >
            Proposer une ressource
          </h3>
          <p
            style={{
              color: "#5d6d7e",
              marginBottom: "1.25rem",
              maxWidth: "560px",
              lineHeight: 1.65,
            }}
          >
            Vous avez un tutoriel, un package ou un article utile à partager ?
            Envoyez-moi un message.
          </p>

          <a
            href="mailto:Emmanuel.Amela@studentambassadors.com"
            style={{
              display: "inline-block",
              backgroundColor: "#3498db",
              color: "white",
              padding: "0.7rem 1.35rem",
              borderRadius: "5px",
              fontSize: "0.95rem",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
};

export default Ressources;
