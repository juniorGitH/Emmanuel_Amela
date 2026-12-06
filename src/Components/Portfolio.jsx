/**
 * Projets page — dedicated list of client and personal projects
 */
import React from "react";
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
  minWidth: 0,
  wordBreak: "break-word",
};

const projectList = [
  {
    title: "HAD",
    description:
      "Web platform delivered for HAD (had.tg) — product and business presence on the web.",
    url: "https://had.tg",
  },
  {
    title: "DegueLab",
    description:
      "Online ordering site for DegueLab, a premium artisanal degué and yogurt brand based in Lomé.",
    url: "https://deguelab.com",
  },
  {
    title: "Bykmtvtion Fit Market",
    description:
      "Streetwear, fitness equipment and coaching platform for Bykmtvtion — brand, products and coaching offer.",
    url: "https://bykmtvtion.com",
  },
  {
    title: "Youth Sports Club Togo",
    description:
      "Website for Youth Sports Club (YSC): gymnastics, boxing and fitness association in Lomé (Stade de Kégué).",
    url: "https://youthsportsclubtogo.com",
  },
  {
    title: "Nessa Pearls",
    description:
      "E-commerce and brand site for Nessa Pearls — customized jewelry and luxury pieces with online catalog.",
    url: "https://nessapearls.com",
  },
  {
    title: "Bazaargo",
    description:
      "Commerce / marketplace web project for Bazaargo — catalog and online selling experience.",
    url: "https://bazaargo.com",
  },
  {
    title: "Accounting Application — CompaPlus",
    description:
      "Personal accounting management app built with ASP.NET Web API and React: journal entries, ledger, balance sheet, income statement, import/export, and more.",
    url: "https://comptaplus-app.azurewebsites.net",
  },
  {
    title: "Workshop .NET C# — RESTful API",
    description:
      "Led the online workshop “Mastering the Basics of RESTful API with .NET C# (Web API)” — presentation and live coding.",
    url: "https://mvp.microsoft.com/fr-FR/events/47078",
  },
  {
    title: "International Hackathon — Quantum Computing",
    description:
      "12th Annual International Hackathon for Social Good (NYUAD): quantum computing project with Quantum Arise in Lomé.",
    url: "https://hackathon.nyuad.nyu.edu/year/2024/",
  },
  {
    title: "Microsoft Learn Student Ambassador",
    description:
      "Community work, tech workshops and student engagement as a Microsoft Learn Student Ambassador.",
    url: "https://mvp.microsoft.com/fr-FR/studentambassadors/profile/8a9ab462-afce-4e4c-b222-abc409bac550",
  },
];

const Portfolio = () => {
  return (
    <section
      id="projets"
      style={{
        minHeight: "100vh",
        paddingTop: "6rem",
        paddingBottom: "3rem",
        backgroundColor: "#ffffff",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "2rem 1rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: "#2c3e50",
              marginBottom: "0.75rem",
            }}
          >
            Projets
          </h1>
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
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {projectList.map((project) => (
            <article key={project.title} style={cellStyle}>
              <div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", color: "#222" }}
                >
                  <h3
                    style={{
                      marginTop: 0,
                      marginBottom: "0.75rem",
                      fontSize: "1.15rem",
                      lineHeight: 1.3,
                      fontWeight: 600,
                    }}
                  >
                    {project.title}
                  </h3>
                </a>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "#444",
                    margin: 0,
                  }}
                >
                  {project.description}
                </p>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "1rem",
                  fontSize: "0.9rem",
                  color: "#0066cc",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                View project →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
