/**
 * Projets page — dedicated list of client and personal projects with previews
 */
import React from "react";
import { Link } from "react-router-dom";

import imgHad from "../images/projects/had.png";
import imgDeguelab from "../images/projects/deguelab.png";
import imgBykmtvtion from "../images/projects/bykmtvtion.png";
import imgYsc from "../images/projects/ysc.png";
import imgNessa from "../images/projects/nessa.png";
import imgBazargo from "../images/projects/bazargo.png";
import imgCompaplus from "../images/projects/compaplus.png";
import imgMlsa from "../images/projects/mlsa.png";
import imgMlsaLinkedin from "../images/projects/mlsa-linkedin.png";
import imgWorkshopDotnet from "../images/projects/workshop-dotnet.png";
import imgHackathonNyuad from "../images/projects/hackathon-nyuad.png";
import imgFallback from "../images/design-desk.jpeg";

const cellStyle = {
  backgroundColor: "#f9f9f9",
  borderRadius: "8px",
  padding: 0,
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  border: "1px solid #ececec",
  boxSizing: "border-box",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  minWidth: 0,
  wordBreak: "break-word",
};

const projectList = [
  {
    title: "HAD",
    description:
      "Web platform delivered for HAD (had.tg) — product and business presence on the web.",
    url: "https://had.tg",
    image: imgHad,
  },
  {
    title: "DegueLab",
    description:
      "Online ordering site for DegueLab, a premium artisanal degué and yogurt brand based in Lomé.",
    url: "https://deguelab.com",
    image: imgDeguelab,
  },
  {
    title: "Bykmtvtion Fit Market",
    description:
      "Streetwear, fitness equipment and coaching platform for Bykmtvtion — brand, products and coaching offer.",
    url: "https://bykmtvtion.com",
    image: imgBykmtvtion,
  },
  {
    title: "Youth Sports Club Togo",
    description:
      "Website for Youth Sports Club (YSC): gymnastics, boxing and fitness association in Lomé (Stade de Kégué).",
    url: "https://youthsportsclubtogo.com",
    image: imgYsc,
  },
  {
    title: "Nessa Pearls",
    description:
      "E-commerce and brand site for Nessa Pearls — customized jewelry and luxury pieces with online catalog.",
    url: "https://nessapearls.com",
    image: imgNessa,
  },
  {
    title: "Bazargo",
    description:
      "Plateforme de livraison multi-apps (client, vendeur, livreur, agence, admin) : panier, suivi GPS en temps réel, attribution par zone, paiement sécurisé avec rétention d’argent, et API ASP.NET + apps Flutter. Projet local livessime — déploiement public encore en cours.",
    url: null,
    image: imgBazargo,
    status: "En local — pas encore déployé en production",
  },
  {
    title: "Accounting Application — CompaPlus",
    description:
      "Personal accounting management app built with ASP.NET Web API and React: journal entries, ledger, balance sheet, income statement, import/export, and more.",
    url: "https://quantum-arise.com/about/team/emmanuel-amela",
    image: imgCompaplus,
  },
  {
    title: "Workshop .NET C# — RESTful API",
    description:
      "Led the online workshop “Mastering the Basics of RESTful API with .NET C# (Web API)” — presentation and live coding. 28 décembre 2024 / 19:00 – 20:30 (Greenwich Standard Time).",
    url: "https://mvp.microsoft.com/fr-FR/studentambassadors/profile/8a9ab462-afce-4e4c-b222-abc409bac550",
    image: imgWorkshopDotnet,
  },
  {
    title: "International Hackathon — Quantum Computing",
    description:
      "12th Annual International Hackathon for Social Good (NYUAD): quantum computing project with Quantum Arise in Lomé.",
    url: "https://www.linkedin.com/posts/emmanuel-amela_i-recently-had-the-privilege-of-participating-ugcPost-7191988082768809985-82cc/?utm_source=share&utm_medium=member_desktop",
    image: imgHackathonNyuad,
  },
  {
    title: "Microsoft Learn Student Ambassador",
    description:
      "Community work, tech workshops and student engagement as a Microsoft Learn Student Ambassador.",
    url: "https://mvp.microsoft.com/fr-FR/studentambassadors/profile/8a9ab462-afce-4e4c-b222-abc409bac550",
    image: imgMlsa,
  },
  {
    title: "Global Power Platform Bootcamp 2024",
    description:
      "Participation as Microsoft Learn Student Ambassador / Microsoft User Group Lomé — Power Platform workshops and community engagement at ESGIS Adidogomé.",
    url: "https://www.linkedin.com/posts/emmanuel-amela_gppb24-microsoft-powerapps-ugcPost-7167619700137435136-X4eq/?utm_source=share&utm_medium=member_desktop",
    image: imgMlsaLinkedin,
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
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "block", lineHeight: 0 }}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                      objectPosition: "top center",
                      display: "block",
                      backgroundColor: "#e8e8e8",
                    }}
                  />
                </a>
              ) : (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                    backgroundColor: "#e8e8e8",
                  }}
                />
              )}

              <div
                style={{
                  padding: "1.15rem 1.25rem 1.25rem",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                }}
              >
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none", color: "#222" }}
                  >
                    <h3
                      style={{
                        marginTop: 0,
                        marginBottom: "0.65rem",
                        fontSize: "1.15rem",
                        lineHeight: 1.3,
                        fontWeight: 600,
                      }}
                    >
                      {project.title}
                    </h3>
                  </a>
                ) : (
                  <h3
                    style={{
                      marginTop: 0,
                      marginBottom: "0.65rem",
                      fontSize: "1.15rem",
                      lineHeight: 1.3,
                      fontWeight: 600,
                      color: "#222",
                    }}
                  >
                    {project.title}
                  </h3>
                )}

                {project.status ? (
                  <p
                    style={{
                      margin: "0 0 0.5rem",
                      fontSize: "0.82rem",
                      color: "#7f8c8d",
                    }}
                  >
                    {project.status}
                  </p>
                ) : null}

                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "#444",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {project.description}
                </p>

                {project.url ? (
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
                ) : (
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "1rem",
                      fontSize: "0.9rem",
                      color: "#7f8c8d",
                      fontWeight: 500,
                    }}
                  >
                    Bientôt en ligne
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
