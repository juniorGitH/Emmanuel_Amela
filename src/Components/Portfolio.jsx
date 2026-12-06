/**
 * Portfolio page — projects, live products, and experience
 */
import React from "react";
import { Link } from "react-router-dom";
import image from "../images/design-desk.jpeg";

const imageAltText = "Laptop and coding books on a desk";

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

const experiences = [
  {
    company: "Quantum ARISE",
    role: "Software / C# Developer",
    period: "About 2 years",
    location: "Lomé, Togo / France",
    description:
      "Software development inside a research-oriented deeptech structure. Built applications and APIs in C# / .NET, collaborated on innovation projects, and contributed to quantum-related work including the NYUAD hackathon.",
  },
  {
    company: "Microsoft Learn Student Ambassador",
    role: "Student Ambassador",
    period: "2023 — present",
    location: "Lomé, Togo",
    description:
      "Organizing technical workshops (React, .NET, Azure), mentoring students, and promoting Microsoft technologies in the local and global student community.",
  },
  {
    company: "Python Togo",
    role: "Co-founder",
    period: "2023 — present",
    location: "Lomé, Togo",
    description:
      "Co-founding and animating the Python community in Togo: events, knowledge sharing, PyCon Togo / Africa Extended — Lomé Edition.",
  },
];

const Portfolio = () => {
  return (
    <section
      id="portfolio"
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
            Portfolio
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "#5d6d7e",
              maxWidth: "700px",
              margin: "0 auto 1.25rem",
              lineHeight: 1.65,
            }}
          >
            Selected client products, community work and professional experience
            — from commerce and sports platforms to quantum and .NET projects.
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

        {/* Intro with original portfolio image */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: "2rem",
            alignItems: "center",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{
              flex: "1 1 280px",
              maxWidth: "420px",
            }}
          >
            <img
              src={image}
              alt={imageAltText}
              style={{
                width: "100%",
                height: "auto",
                objectFit: "cover",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                display: "block",
              }}
            />
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <h2
              style={{
                color: "#2c3e50",
                fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
                margin: "0 0 0.75rem",
              }}
            >
              Building products that ship
            </h2>
            <p
              style={{
                color: "#444",
                lineHeight: 1.7,
                fontSize: "1rem",
                margin: 0,
              }}
            >
              I design and deliver web applications for businesses and
              communities in Togo and beyond: e-commerce, brand sites, sports
              clubs, and custom software. Below are live projects and the
              experience behind them — including about two years at Quantum
              ARISE.
            </p>
          </div>
        </div>

        {/* Experience */}
        <div style={{ marginBottom: "3rem" }}>
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
              margin: "0 0 1.25rem",
              textAlign: "center",
            }}
          >
            Experience
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {experiences.map((exp) => (
              <article key={exp.company} style={cellStyle}>
                <div>
                  <h3
                    style={{
                      margin: "0 0 0.35rem",
                      color: "#222",
                      fontSize: "1.1rem",
                      fontWeight: 600,
                    }}
                  >
                    {exp.company}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 0.75rem",
                      fontSize: "0.85rem",
                      color: "#7f8c8d",
                    }}
                  >
                    {exp.role} · {exp.period}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      color: "#444",
                      fontSize: "0.95rem",
                      lineHeight: 1.65,
                    }}
                  >
                    {exp.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)",
              margin: "0 0 0.5rem",
              textAlign: "center",
            }}
          >
            Projects
          </h2>
          <p
            style={{
              color: "#7f8c8d",
              textAlign: "center",
              margin: "0 auto 1.5rem",
              maxWidth: "620px",
              fontSize: "0.95rem",
              lineHeight: 1.55,
            }}
          >
            Client and personal products online — more projects will be added
            here as they go live.
          </p>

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
      </div>
    </section>
  );
};

export default Portfolio;
