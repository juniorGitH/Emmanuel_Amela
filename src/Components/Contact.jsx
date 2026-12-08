/**
 * Contact page — clear ways to reach Emmanuel AMELA
 */
import React from "react";
import { Link } from "react-router-dom";

const email = "Emmanuel.Amela@studentambassadors.com";

const links = [
  {
    label: "Email",
    href: `mailto:${email}`,
    detail: email,
  },
  {
    label: "GitHub",
    href: "https://github.com/juniorGitH",
    detail: "github.com/juniorGitH",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emmanuel-amela/",
    detail: "linkedin.com/in/emmanuel-amela",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/AmelaJunior",
    detail: "x.com/AmelaJunior",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@codeAiMastery",
    detail: "youtube.com/@codeAiMastery",
  },
];

const cellStyle = {
  backgroundColor: "#f9f9f9",
  borderRadius: "8px",
  padding: "1.25rem",
  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  border: "1px solid #ececec",
  boxSizing: "border-box",
};

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        minHeight: "100vh",
        paddingTop: "6rem",
        paddingBottom: "3rem",
        backgroundColor: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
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
            Contact
          </h1>
          <p
            style={{
              fontSize: "1.05rem",
              color: "#5d6d7e",
              maxWidth: "640px",
              margin: "0 auto 1.25rem",
              lineHeight: 1.65,
            }}
          >
            Software engineer · Microsoft Learn Student Ambassador · MSc Computer
            Systems (EPL–UTBM). Based between Lomé (Togo) and Belfort–Montbéliard
            (France). For collaborations, workshops, open-source, or questions
            about projects on this site, write anytime.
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

        <div style={{ ...cellStyle, marginBottom: "1.25rem" }}>
          <h2
            style={{
              margin: "0 0 0.75rem",
              color: "#222",
              fontSize: "1.25rem",
            }}
          >
            Preferred contact
          </h2>
          <p style={{ margin: "0 0 1rem", color: "#444", lineHeight: 1.65 }}>
            The fastest way to reach me is email. I read messages about technical
            collaboration, student community events, and feedback on public
            projects (including qwen-coder-agent and EPL Analytics).
          </p>
          <a
            href={`mailto:${email}`}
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
            Send an email
          </a>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
            marginBottom: "1.25rem",
          }}
        >
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                item.href.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              style={{ ...cellStyle, textDecoration: "none", color: "inherit" }}
            >
              <h3
                style={{
                  margin: "0 0 0.35rem",
                  color: "#222",
                  fontSize: "1.05rem",
                }}
              >
                {item.label}
              </h3>
              <p style={{ margin: 0, color: "#0066cc", fontSize: "0.9rem" }}>
                {item.detail}
              </p>
            </a>
          ))}
        </div>

        <div style={cellStyle}>
          <h2
            style={{
              margin: "0 0 0.75rem",
              color: "#222",
              fontSize: "1.15rem",
            }}
          >
            Site &amp; legal
          </h2>
          <p style={{ margin: "0 0 0.85rem", color: "#444", lineHeight: 1.65 }}>
            This website (e-a.codes) is my personal academic and professional
            portfolio. Legal information is available from the footer and the
            links below.
          </p>
          <p style={{ margin: 0, lineHeight: 1.8 }}>
            <Link to="/mentions-legales" style={{ color: "#0066cc" }}>
              Mentions légales
            </Link>
            {" · "}
            <Link
              to="/politique-protection-donnees-personnelles"
              style={{ color: "#0066cc" }}
            >
              Privacy
            </Link>
            {" · "}
            <Link to="/politique-cookies" style={{ color: "#0066cc" }}>
              Cookies
            </Link>
            {" · "}
            <Link to="/securite" style={{ color: "#0066cc" }}>
              Security
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
