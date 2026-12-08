/**
 * Footer component — socials, contact, legal links
 */
import React from "react";
import { Link } from "react-router-dom";
import envelopeIcon from "../images/socials/envelope.svg";
import gitHubIcon from "../images/socials/github.svg";
import linkedInIcon from "../images/socials/linkedin.svg";
import twitterIcon from "../images/socials/twitter.svg";
import youTubeIcon from "../images/socials/youtube.svg";

const Footer = ({
  email = "Emmanuel.Amela@studentambassadors.com",
  gitHub = "juniorGitH",
  linkedIn = "emmanuel-amela",
  name = "Emmanuel AMELA",
  primaryColor = "#4E567E",
  twitter = "AmelaJunior",
  youTube = "@codeAiMastery",
}) => {
  const gitHubUrl = gitHub.startsWith("http")
    ? gitHub
    : `https://github.com/${gitHub}`;
  const linkedInUrl = linkedIn.startsWith("http")
    ? linkedIn
    : `https://www.linkedin.com/in/${linkedIn.replace(/\/$/, "")}`;
  const twitterUrl = twitter.startsWith("http")
    ? twitter
    : `https://x.com/${twitter.replace(/^@/, "")}`;
  const youTubeUrl = youTube.startsWith("http")
    ? youTube
    : `https://www.youtube.com/${youTube.replace(/\/$/, "")}`;

  const legalLinkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "0.9rem",
  };

  return (
    <footer
      id="footer"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem",
        padding: "3rem 1rem",
        backgroundColor: primaryColor,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "white",
          textAlign: "center",
          maxWidth: "560px",
          lineHeight: 1.6,
          fontSize: "0.95rem",
        }}
      >
        {name} — software engineer, Microsoft Learn Student Ambassador, MSc
        Computer Systems (EPL–UTBM).
      </p>

      <a
        href={`mailto:${email}`}
        style={{
          color: "#D2F1E4",
          fontWeight: 500,
          textDecoration: "none",
          fontSize: "0.95rem",
        }}
      >
        {email}
      </a>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1.25rem",
          alignItems: "center",
        }}
      >
        {email && (
          <a href={`mailto:${email}`} aria-label="Email">
            <img
              src={envelopeIcon}
              alt=""
              className="socialIcon"
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </a>
        )}
        <a href={gitHubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <img
            src={gitHubIcon}
            alt=""
            className="socialIcon"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </a>
        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <img
            src={linkedInIcon}
            alt=""
            className="socialIcon"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </a>
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X / Twitter"
        >
          <img
            src={twitterIcon}
            alt=""
            className="socialIcon"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </a>
        <a
          href={youTubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
        >
          <img
            src={youTubeIcon}
            alt=""
            className="socialIcon"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </a>
      </div>

      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1rem 1.35rem",
          maxWidth: "900px",
          textAlign: "center",
        }}
        aria-label="Footer"
      >
        <Link to="/contact" style={legalLinkStyle}>
          Contact
        </Link>
        <Link to="/projets" style={legalLinkStyle}>
          Projets
        </Link>
        <Link to="/research-blog" style={legalLinkStyle}>
          Blog
        </Link>
        <Link to="/ressources" style={legalLinkStyle}>
          Ressources
        </Link>
        <Link to="/mentions-legales" style={legalLinkStyle}>
          Mentions légales
        </Link>
        <Link to="/conditions-generales-utilisation" style={legalLinkStyle}>
          CGU
        </Link>
        <Link
          to="/politique-protection-donnees-personnelles"
          style={legalLinkStyle}
        >
          Confidentialité
        </Link>
        <Link to="/politique-cookies" style={legalLinkStyle}>
          Cookies
        </Link>
        <Link to="/declaration-accessibilite" style={legalLinkStyle}>
          Accessibilité
        </Link>
        <Link to="/securite" style={legalLinkStyle}>
          Sécurité
        </Link>
      </nav>

      <p
        className="small"
        style={{
          marginTop: 0,
          color: "rgba(255,255,255,0.85)",
          textAlign: "center",
          padding: "0 1rem",
          fontSize: "0.85rem",
        }}
      >
        © {new Date().getFullYear()} {name} · e-a.codes
      </p>
    </footer>
  );
};

export default Footer;
