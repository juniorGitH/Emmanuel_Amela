/**
 * Research interest and blog — Quantum computing page
 */
import React, { useState } from "react";
import { Link } from "react-router-dom";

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

const blogPosts = [
  {
    id: 1,
    date: "2026-12-06",
    category: "Hardware landscape",
    title: "Where quantum processors stand today",
    excerpt:
      "We are still in the NISQ era, but 2023–2026 changed the game: error correction is starting to work below threshold on superconducting and neutral-atom platforms. The race is no longer only about more qubits — it is about cheaper, higher-quality logical qubits.",
    body: `Today's leading systems sit roughly in these camps:

Superconducting (IBM, Google, Rigetti): fast gates, industrial maturity, around 100–150+ qubits on flagship chips.
Trapped ions (Quantinuum, IonQ): highest reported fidelities and all-to-all connectivity, slower gates.
Neutral atoms (QuEra, Pasqal, Atom Computing): largest arrays and reconfigurable connectivity.
Photonic, silicon spin, and topological approaches: each betting on manufacturability or intrinsic protection — with topological Majorana qubits still scientifically contested.

Useful machines will need many physical qubits per logical qubit. Until that overhead drops, quantum advantage for everyday problems remains a research frontier — not a finished product.`,
  },
  {
    id: 2,
    date: "2026-12-01",
    category: "Foundations",
    title: "Why qubit processors matter more than classical bits",
    excerpt:
      "Classical computers are extraordinarily good at what they do. Quantum processors earn a place only where superposition, entanglement, and interference give a structural advantage — not because qubits are faster bits.",
    body: `A classical bit stores one definite value. A qubit stores amplitudes. With entanglement and interference, algorithms can solve certain structured problems with fewer steps than the best known classical methods (search, period finding, quantum simulation).

That does not mean quantum replaces classical computing. It means we need quantum processors for the slice of problems that are hard precisely because nature is quantum — or because the mathematical structure matches a quantum algorithm.

My research interest sits at that boundary: understanding hardware limits, writing software that respects them, and choosing algorithms that have a credible path from theory to device.`,
  },
  {
    id: 3,
    date: "2026-11-20",
    category: "Learning path",
    title: "From gates to research: my quantum focus",
    excerpt:
      "Knowing Hadamard, superposition, and basic circuits is the entry ticket. Research begins when you connect those gates to noise, error correction, hybrid workflows, and real processor trade-offs.",
    body: `I am deepening this path through my MSc (EPL–UTBM), the quantum computing course with Pr. Frédéric Holweck, community work, and experience linked to Quantum ARISE.

Near-term goals:
1. Strengthen linear algebra and quantum mechanics formalism for algorithm proofs.
2. Implement and benchmark circuits (Qiskit / Cirq) with noise models.
3. Study surface-code intuition and logical vs physical metrics.
4. Publish notes and open experiments on this blog as the work matures.

This page is the public notebook for that journey.`,
  },
];

const ResearchBlog = () => {
  const [expandedPost, setExpandedPost] = useState(null);

  return (
    <section
      id="research-blog"
      style={{
        minHeight: "100vh",
        paddingTop: "6rem",
        paddingBottom: "3rem",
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
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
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
              maxWidth: "640px",
              margin: "0 auto 1.5rem",
              lineHeight: 1.6,
            }}
          >
            Quantum computing notes, research directions, and short posts on
            processors, algorithms, and hybrid classical–quantum systems.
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
            ← Back to home
          </Link>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
              marginTop: 0,
              marginBottom: "1rem",
              borderBottom: "2px solid #eee",
              paddingBottom: "0.5rem",
            }}
          >
            Why we need qubit processors
          </h2>
          <p
            style={{
              color: "#34495e",
              lineHeight: 1.7,
              fontSize: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            Classical computers already dominate general-purpose computing. We
            still need qubit processors because some problems are shaped by
            quantum physics or by mathematical structure that quantum algorithms
            exploit better than classical machines. Here are the main advantages
            compared with classical computing.
          </p>

          {quantumAdvantages.map((item) => (
            <div
              key={item.title}
              style={{
                marginBottom: "1.25rem",
                paddingBottom: "1.25rem",
                borderBottom: "1px solid #eee",
              }}
            >
              <h3
                style={{
                  margin: "0 0 0.5rem",
                  color: "#2c3e50",
                  fontSize: "1.05rem",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  margin: "0 0 0.35rem",
                  fontSize: "0.95rem",
                  color: "#5d6d7e",
                  lineHeight: 1.6,
                }}
              >
                <strong>Classical:</strong> {item.classical}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.95rem",
                  color: "#34495e",
                  lineHeight: 1.6,
                }}
              >
                <strong>Quantum:</strong> {item.quantum}
              </p>
            </div>
          ))}

          <p
            style={{
              margin: 0,
              color: "#5d6d7e",
              lineHeight: 1.65,
              fontSize: "0.95rem",
            }}
          >
            Today&apos;s quantum processors are still noisy. Broad practical
            advantage needs fault-tolerant logical qubits. Current research sits
            between NISQ experiments and that longer-term goal — the space I want
            to work in as a software engineer moving into quantum research.
          </p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
            marginBottom: "2rem",
          }}
        >
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
              marginTop: 0,
              marginBottom: "1rem",
              borderBottom: "2px solid #eee",
              paddingBottom: "0.5rem",
            }}
          >
            Research interests
          </h2>

          {researchInterests.map((interest, index) => (
            <div
              key={interest.title}
              style={{
                marginBottom:
                  index === researchInterests.length - 1 ? 0 : "1.25rem",
                paddingBottom:
                  index === researchInterests.length - 1 ? 0 : "1.25rem",
                borderBottom:
                  index === researchInterests.length - 1
                    ? "none"
                    : "1px solid #eee",
              }}
            >
              <h3
                style={{
                  margin: "0 0 0.4rem",
                  color: "#2c3e50",
                  fontSize: "1.05rem",
                }}
              >
                {interest.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#5d6d7e",
                  lineHeight: 1.65,
                  fontSize: "0.95rem",
                }}
              >
                {interest.description}
              </p>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
          }}
        >
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
              marginTop: 0,
              marginBottom: "0.35rem",
              borderBottom: "2px solid #eee",
              paddingBottom: "0.5rem",
            }}
          >
            Blog
          </h2>
          <p
            style={{
              color: "#7f8c8d",
              marginTop: "0.75rem",
              marginBottom: "1.5rem",
              fontSize: "0.95rem",
            }}
          >
            Short posts on hardware, foundations, and my research learning path.
          </p>

          {blogPosts.map((post, index) => {
            const isOpen = expandedPost === post.id;
            return (
              <article
                key={post.id}
                style={{
                  marginBottom:
                    index === blogPosts.length - 1 ? 0 : "1.5rem",
                  paddingBottom:
                    index === blogPosts.length - 1 ? 0 : "1.5rem",
                  borderBottom:
                    index === blogPosts.length - 1 ? "none" : "1px solid #eee",
                }}
              >
                <p
                  style={{
                    margin: "0 0 0.35rem",
                    fontSize: "0.85rem",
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
                    margin: "0 0 0.5rem",
                    color: "#2c3e50",
                    fontSize: "1.1rem",
                  }}
                >
                  {post.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 0.75rem",
                    color: "#5d6d7e",
                    lineHeight: 1.65,
                    fontSize: "0.95rem",
                  }}
                >
                  {post.excerpt}
                </p>
                {isOpen && (
                  <div
                    style={{
                      marginBottom: "0.75rem",
                      color: "#34495e",
                      lineHeight: 1.7,
                      fontSize: "0.95rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {post.body}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedPost(isOpen ? null : post.id)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#3498db",
                    fontWeight: 500,
                    cursor: "pointer",
                    padding: 0,
                    fontSize: "0.9rem",
                  }}
                >
                  {isOpen ? "Show less" : "Read more"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ResearchBlog;
