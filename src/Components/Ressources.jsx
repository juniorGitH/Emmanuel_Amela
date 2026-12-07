/**
 * Ressources component — tutoriels, packages, et articles scientifiques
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

const sectionTitleStyle = {
  color: "#2c3e50",
  fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
  margin: "0 0 0.35rem",
};

const defaultResources = [
  {
    id: 101,
    title: "Notes on NISQ limits and hybrid classical–quantum pipelines",
    description:
      "Working notes on where noisy intermediate-scale quantum devices can still help, and how classical HPC should wrap them. Draft for a future scientific article.",
    type: "scientific",
    category: "Quantum computing",
    status: "draft",
    date: "2026-11-15T00:00:00.000Z",
    author: "Emmanuel AMELA",
    link: "",
  },
  {
    id: 102,
    title: "From gates to logical qubits: a software engineer’s reading of QEC progress",
    description:
      "Survey-style article in preparation on surface-code milestones (2023–2026), physical vs logical metrics, and implications for quantum software tooling.",
    type: "scientific",
    category: "Quantum error correction",
    status: "in-progress",
    date: "2026-12-01T00:00:00.000Z",
    author: "Emmanuel AMELA",
    link: "",
  },
  {
    id: 1,
    title: "qwen-coder-agent",
    description:
      "Agent de code local en CLI, inspiré de Cursor CLI. Propulsé par Qwen2.5-Coder via llama.cpp pour poser des questions, planifier et modifier des fichiers directement depuis le terminal (modes ask / plan / agent).",
    type: "project",
    category: "AI · Python",
    status: "published",
    date: "2026-11-30T00:00:00.000Z",
    author: "Emmanuel AMELA",
    link: "https://github.com/juniorGitH/qwen-coder-agent",
  },
  {
    id: 2,
    title: "EPL Analytics",
    description:
      "Suite Python pour l’analyse des notes étudiants : bibliothèque réutilisable, CLI et dashboard Streamlit (statistiques, visualisations, export CSV/Excel). Installable via PyPI (`epl-analytics`).",
    type: "project",
    category: "Data · Python",
    status: "published",
    date: "2026-11-30T00:00:00.000Z",
    author: "Emmanuel AMELA",
    link: "https://github.com/juniorGitH/epl-analytics",
  },
];

const legacyPlaceholderTitles = [
  "Guide complet React Hooks",
  "Package NPM: utils-js",
  "Snippet: Hook useFetch personnalisé",
  "Optimisation des performances en React",
];

const statusLabel = (status) => {
  switch (status) {
    case "published":
      return "Published";
    case "preprint":
      return "Preprint";
    case "in-progress":
      return "In progress";
    case "draft":
      return "Draft";
    default:
      return status || "Draft";
  }
};

const typeLabel = (type) => {
  switch (type) {
    case "scientific":
      return "Scientific article";
    case "project":
      return "Open-source project";
    case "tutorial":
      return "Tutorial";
    case "package":
      return "NPM package";
    case "snippet":
      return "Snippet";
    case "article":
      return "Dev article";
    case "video":
      return "Video";
    default:
      return type;
  }
};

const Ressources = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedResources = localStorage.getItem("adminResources");
    let list = savedResources ? JSON.parse(savedResources) : [];

    // Drop old demo placeholders and keep scientific drafts / real entries
    list = list.filter(
      (r) => !legacyPlaceholderTitles.includes(r.title)
    );

    const developedDefaults = defaultResources.filter(
      (r) => r.type === "project"
    );
    for (const project of developedDefaults) {
      const alreadyThere = list.some(
        (r) => r.link === project.link || r.title === project.title
      );
      if (!alreadyThere) {
        list = [...list, project];
      }
    }

    if (!list.length) {
      list = defaultResources;
    } else {
      const hasScientific = list.some((r) => r.type === "scientific");
      if (!hasScientific) {
        const scientificDefaults = defaultResources.filter(
          (r) => r.type === "scientific"
        );
        list = [...scientificDefaults, ...list];
      }
    }

    localStorage.setItem("adminResources", JSON.stringify(list));
    setResources(list);
    setFilteredResources(list);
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
          (resource.category || "").toLowerCase().includes(term) ||
          (resource.status || "").toLowerCase().includes(term)
      );
    }

    setFilteredResources(filtered);
  }, [resources, filterType, searchTerm]);

  const scientificItems = filteredResources.filter(
    (r) => r.type === "scientific"
  );
  const otherItems = filteredResources.filter((r) => r.type !== "scientific");

  const renderCard = (resource) => (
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
          {typeLabel(resource.type)}
          {resource.category ? ` · ${resource.category}` : ""}
          {resource.type === "scientific"
            ? ` · ${statusLabel(resource.status)}`
            : ""}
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
          alignItems: "center",
          gap: "0.75rem",
          flexWrap: "wrap",
          fontSize: "0.82rem",
          color: "#7f8c8d",
        }}
      >
        <span>{new Date(resource.date).toLocaleDateString()}</span>
        <span>{resource.author || "Emmanuel AMELA"}</span>
      </div>

      {resource.link ? (
        <a
          href={resource.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "0.85rem",
            color: "#0066cc",
            fontWeight: 500,
            fontSize: "0.9rem",
            textDecoration: "none",
          }}
        >
          {resource.type === "scientific"
            ? "Open article →"
            : resource.type === "project"
              ? "View on GitHub →"
              : "Open resource →"}
        </a>
      ) : null}
    </article>
  );

  const renderGrid = (items) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1.25rem",
      }}
    >
      {items.map(renderCard)}
    </div>
  );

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
            Resources, tutorials &amp; scientific articles
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "#5d6d7e",
              maxWidth: "680px",
              margin: "0 auto 1.25rem",
              lineHeight: 1.65,
            }}
          >
            Open-source projects I built, plus scientific writing — including
            drafts and work in progress, not only published papers.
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
            ← Back to home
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
                  Filter by type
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
                  <option value="all">All</option>
                  <option value="scientific">Scientific articles</option>
                  <option value="project">Open-source projects</option>
                  <option value="tutorial">Tutorials</option>
                  <option value="package">NPM packages</option>
                  <option value="snippet">Snippets</option>
                  <option value="article">Dev articles</option>
                  <option value="video">Videos</option>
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
                  Search
                </label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search title, topic, status..."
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
              {filteredResources.length} item(s)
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
              No items found
            </h3>
            <p style={{ color: "#7f8c8d", margin: 0 }}>
              Nothing matches your current filters.
            </p>
          </div>
        ) : (
          <>
            {(filterType === "all" || filterType === "scientific") &&
              scientificItems.length > 0 && (
                <div style={{ marginBottom: "2.75rem" }}>
                  <h2 style={sectionTitleStyle}>Scientific articles</h2>
                  <p
                    style={{
                      color: "#7f8c8d",
                      margin: "0 0 1.25rem",
                      fontSize: "0.95rem",
                      lineHeight: 1.55,
                    }}
                  >
                    Research writing in quantum computing and related topics.
                    Status can be draft, in progress, preprint, or published.
                  </p>
                  {renderGrid(scientificItems)}
                </div>
              )}

            {(filterType === "all" || filterType !== "scientific") &&
              otherItems.length > 0 && (
                <div style={{ marginBottom: "2rem" }}>
                  {filterType === "all" && (
                    <>
                      <h2 style={sectionTitleStyle}>
                        Open-source &amp; development resources
                      </h2>
                      <p
                        style={{
                          color: "#7f8c8d",
                          margin: "0 0 1.25rem",
                          fontSize: "0.95rem",
                          lineHeight: 1.55,
                        }}
                      >
                        Projects I developed and other practical engineering
                        materials.
                      </p>
                    </>
                  )}
                  {renderGrid(otherItems)}
                </div>
              )}
          </>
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
            Suggest a resource or discuss a paper
          </h3>
          <p
            style={{
              color: "#5d6d7e",
              marginBottom: "1.25rem",
              maxWidth: "560px",
              lineHeight: 1.65,
            }}
          >
            Have a tutorial idea, or feedback on a scientific draft? Send me a
            message.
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
            Contact me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Ressources;
