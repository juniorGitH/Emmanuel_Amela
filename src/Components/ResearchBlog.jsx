/**
 * Research interest and blog — Quantum computing page + article index
 */
import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

const quantumAdvantages = [
  {
    title: "Superposition",
    classical: "A classical bit is either 0 or 1.",
    quantum:
      "A qubit can be a coherent combination of |0⟩ and |1⟩, so one register explores many computational amplitudes at once.",
  },
  {
    title: "Entanglement",
    classical: "Classical bits are independent unless you explicitly copy data.",
    quantum:
      "Entangled qubits share correlations stronger than any classical model, enabling coordinated multi-qubit operations and protocols.",
  },
  {
    title: "Interference",
    classical: "Algorithms follow definite paths; wrong paths waste work.",
    quantum:
      "Quantum algorithms amplify correct amplitudes and cancel wrong ones (for example Grover or phase estimation), turning physics into algorithmic speedup.",
  },
  {
    title: "Exponential state space",
    classical: "n bits describe one of 2ⁿ configurations.",
    quantum:
      "n qubits describe a 2ⁿ-dimensional state vector that can be manipulated unitarily — useful for chemistry, simulation, and structured search.",
  },
  {
    title: "Natural physics simulation",
    classical: "Simulating molecules and materials often scales poorly on classical machines.",
    quantum:
      "Quantum processors map more directly onto quantum many-body systems, which is why chemistry and materials are flagship use cases.",
  },
  {
    title: "Cryptography and complexity",
    classical: "RSA and ECC rely on hardness assumptions for classical computers.",
    quantum:
      "Algorithms such as Shor show that sufficiently large fault-tolerant QPUs can break widely used public-key schemes, which is why post-quantum cryptography matters.",
  },
];

const researchInterests = [
  {
    title: "Quantum algorithms and complexity",
    description:
      "Studying core primitives — interference, entanglement, oracles — and algorithms such as Deutsch–Jozsa, Grover, variational circuits, and phase estimation, with a focus on when quantum advantage is real versus illusory.",
  },
  {
    title: "Hybrid classical–quantum computing",
    description:
      "Building pipelines where classical HPC and NISQ devices cooperate: variational algorithms, error mitigation, compilation, and scientific computing workflows that respect current hardware limits.",
  },
  {
    title: "Quantum software engineering",
    description:
      "Designing robust APIs, simulators, measurement tools, and cloud-ready services (.NET, Python, Azure) so research protocols can be experimented on, benchmarked, and eventually industrialised.",
  },
  {
    title: "Toward fault-tolerant quantum computing",
    description:
      "Following the shift from raw qubit count to logical qubits: surface codes, overhead, fidelity, and the processor modalities (superconducting, trapped ion, neutral atom, photonic) competing to deliver reliable computation.",
  },
];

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
};

const sectionTitleStyle = {
  color: "#2c3e50",
  fontSize: "clamp(1.25rem, 2.5vw, 1.6rem)",
  margin: "0 0 0.5rem",
  textAlign: "center",
};

const sortedPosts = [...blogPosts].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);

const ResearchBlog = () => {
  return (
    <section
      id="research-blog"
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
        <div style={{ textAlign: "center", marginBottom: "2.75rem" }}>
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: "#2c3e50",
              marginBottom: "0.75rem",
            }}
          >
            Research interest and blog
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
            Quantum computing interests, engineering notes, community work, and
            project write-ups. These are learning and portfolio articles — not
            claimed scientific publications.
          </p>
          <Link
            to="/"
            style={{
              display: "inline-block",
              color: "#0066cc",
              textDecoration: "none",
              fontWeight: 500,
              marginRight: "1rem",
            }}
          >
            ← Back to home
          </Link>
          <Link
            to="/contact"
            style={{
              display: "inline-block",
              color: "#0066cc",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Contact →
          </Link>
        </div>

        <div style={{ marginBottom: "3rem" }}>
          <h2 style={sectionTitleStyle}>Why we need qubit processors</h2>
          <p
            style={{
              color: "#5d6d7e",
              lineHeight: 1.7,
              fontSize: "1rem",
              maxWidth: "760px",
              margin: "0 auto 1.5rem",
              textAlign: "center",
            }}
          >
            Classical computers already dominate general-purpose computing. We
            still need qubit processors because some problems are shaped by
            quantum physics or by mathematical structure that quantum algorithms
            exploit better than classical machines.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {quantumAdvantages.map((item) => (
              <article key={item.title} style={cellStyle}>
                <h3
                  style={{
                    margin: "0 0 0.85rem",
                    color: "#222",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 0.65rem",
                    fontSize: "0.92rem",
                    color: "#666",
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ color: "#444" }}>Classical.</strong>{" "}
                  {item.classical}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.92rem",
                    color: "#444",
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ color: "#222" }}>Quantum.</strong>{" "}
                  {item.quantum}
                </p>
              </article>
            ))}
          </div>

          <p
            style={{
              margin: "1.5rem auto 0",
              maxWidth: "760px",
              color: "#5d6d7e",
              lineHeight: 1.65,
              fontSize: "0.95rem",
              textAlign: "center",
            }}
          >
            Today&apos;s quantum processors are still noisy. Broad practical
            advantage needs fault-tolerant logical qubits. Current research sits
            between NISQ experiments and that longer-term goal — the space I
            want to work in as a software engineer moving into quantum research.
          </p>
        </div>

        <div style={{ marginBottom: "3rem" }}>
          <h2 style={{ ...sectionTitleStyle, marginBottom: "1.25rem" }}>
            Research interests
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {researchInterests.map((interest) => (
              <article key={interest.title} style={cellStyle}>
                <h3
                  style={{
                    margin: "0 0 0.75rem",
                    color: "#222",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  {interest.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#444",
                    lineHeight: 1.65,
                    fontSize: "0.95rem",
                  }}
                >
                  {interest.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h2 style={sectionTitleStyle}>Blog</h2>
          <p
            style={{
              color: "#7f8c8d",
              margin: "0 auto 1.5rem",
              fontSize: "0.95rem",
              textAlign: "center",
              maxWidth: "560px",
            }}
          >
            {sortedPosts.length} articles on projects, community, academia, and
            quantum learning. Open a post for the full text.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.25rem",
              alignItems: "start",
            }}
          >
            {sortedPosts.map((post) => (
              <article
                key={post.id}
                style={{
                  ...cellStyle,
                  height: "auto",
                  alignSelf: "start",
                }}
              >
                <p
                  style={{
                    margin: "0 0 0.45rem",
                    fontSize: "0.82rem",
                    color: "#7f8c8d",
                  }}
                >
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                  {" · "}
                  {post.category}
                </p>
                <h3
                  style={{
                    margin: "0 0 0.65rem",
                    color: "#222",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    lineHeight: 1.35,
                  }}
                >
                  <Link
                    to={`/research-blog/${post.id}`}
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    {post.title}
                  </Link>
                </h3>
                <p
                  style={{
                    margin: "0 0 0.85rem",
                    color: "#444",
                    lineHeight: 1.65,
                    fontSize: "0.95rem",
                  }}
                >
                  {post.excerpt}
                </p>
                <Link
                  to={`/research-blog/${post.id}`}
                  style={{
                    color: "#0066cc",
                    fontWeight: 500,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                    alignSelf: "flex-start",
                  }}
                >
                  Read full article →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchBlog;
