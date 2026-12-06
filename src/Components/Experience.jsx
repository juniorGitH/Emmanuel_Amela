/**
 * Experience section on the home page
 */
import React from "react";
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
  minWidth: 0,
  wordBreak: "break-word",
};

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

const Experience = () => {
  return (
    <section
      id="experience"
      style={{
        padding: "2rem 1rem 3rem",
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        backgroundColor: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
            marginBottom: "1.5rem",
            color: "#2c3e50",
          }}
        >
          Experience
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: "2rem",
            alignItems: "center",
            marginBottom: "2.5rem",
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
            <h3
              style={{
                color: "#2c3e50",
                fontSize: "clamp(1.15rem, 2.5vw, 1.4rem)",
                margin: "0 0 0.75rem",
              }}
            >
              Building products that ship
            </h3>
            <p
              style={{
                color: "#444",
                lineHeight: 1.7,
                fontSize: "1rem",
                margin: 0,
              }}
            >
              Selected client products, community work and professional
              experience — from commerce and sports platforms to quantum and
              .NET projects. I design and deliver web applications for businesses
              and communities in Togo and beyond: e-commerce, brand sites,
              sports clubs, and custom software — including about two years at
              Quantum ARISE.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {experiences.map((exp) => (
            <article key={exp.company} style={cellStyle}>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
