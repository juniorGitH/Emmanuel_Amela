/**
 * Research interest and blog — Quantum computing page
 */
import React, { useState } from "react";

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
      "Quantum algorithms amplify correct amplitudes and cancel wrong ones (e.g. Grover, phase estimation), turning physics into algorithmic speedup.",
  },
  {
    title: "Exponential state space",
    classical: "n bits describe one of 2ⁿ configurations.",
    quantum:
      "n qubits describe a 2ⁿ-dimensional state vector that can be manipulated unitarily—powerful for chemistry, simulation, and structured search.",
  },
  {
    title: "Natural physics simulation",
    classical: "Simulating molecules and materials often scales poorly on classical machines.",
    quantum:
      "Quantum processors map more directly onto quantum many-body systems, which is why chemistry and materials are flagship use cases.",
  },
  {
    title: "Cryptography & complexity",
    classical: "RSA/ECC rely on hardness assumptions for classical computers.",
    quantum:
      "Algorithms such as Shor show that sufficiently large fault-tolerant QPUs can break widely used public-key schemes—driving post-quantum crypto migration.",
  },
];

const researchInterests = [
  {
    title: "Quantum algorithms & complexity",
    description:
      "Studying core primitives—interference, entanglement, oracles—and algorithms such as Deutsch–Jozsa, Grover, variational circuits, and phase estimation, with a focus on when quantum advantage is real versus illusory.",
    tags: ["Qiskit", "Circuits", "Grover", "VQE", "Complexity"],
  },
  {
    title: "Hybrid classical–quantum computing",
    description:
      "Building pipelines where classical HPC and NISQ devices cooperate: variational algorithms, error mitigation, compilation, and scientific computing workflows that respect current hardware limits.",
    tags: ["Hybrid QC", "Simulation", "Error mitigation", "Scientific computing"],
  },
  {
    title: "Quantum software engineering",
    description:
      "Designing robust APIs, simulators, measurement tools, and cloud-ready services (.NET, Python, Azure) so research protocols can be experimented on, benchmarked, and eventually industrialised.",
    tags: [".NET", "Python", "Azure", "APIs", "Tooling"],
  },
  {
    title: "Toward fault-tolerant quantum computing",
    description:
      "Following the shift from raw qubit count to logical qubits: surface codes, overhead, fidelity, and the processor modalities (superconducting, trapped ion, neutral atom, photonic) competing to deliver reliable computation.",
    tags: ["QEC", "Logical qubits", "NISQ", "Modalities"],
  },
];

const blogPosts = [
  {
    id: 1,
    date: "2026-12-06",
    category: "Hardware landscape",
    title: "Where quantum processors stand today",
    excerpt:
      "We are still in the NISQ era, but 2023–2026 changed the game: error correction is starting to work below threshold on superconducting and neutral-atom platforms. The race is no longer only about more qubits—it is about cheaper, higher-quality logical qubits.",
    body: `Today's leading systems sit roughly in these camps:

• Superconducting (IBM, Google, Rigetti): fast gates, industrial maturity, ~100–150+ qubits on flagship chips.
• Trapped ions (Quantinuum, IonQ): highest reported fidelities and all-to-all connectivity, slower gates.
• Neutral atoms (QuEra, Pasqal, Atom Computing): largest arrays and reconfigurable connectivity.
• Photonic, silicon spin, and topological approaches: each betting on manufacturability or intrinsic protection—with topological Majorana qubits still scientifically contested.

Useful machines will need many physical qubits per logical qubit. Until that overhead drops, quantum advantage for everyday problems remains a research frontier—not a finished product.`,
  },
  {
    id: 2,
    date: "2026-12-01",
    category: "Foundations",
    title: "Why qubit processors matter more than classical bits",
    excerpt:
      "Classical computers are extraordinarily good at what they do. Quantum processors earn a place only where superposition, entanglement, and interference give a structural advantage—not because qubits are 'faster bits'.",
    body: `A classical bit stores one definite value. A qubit stores amplitudes. With entanglement and interference, algorithms can solve certain structured problems with fewer steps than the best known classical methods (search, period finding, quantum simulation).

That does not mean quantum replaces classical computing. It means we need quantum processors for the slice of problems that are hard precisely because nature is quantum—or because the mathematical structure matches a quantum algorithm.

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
1. Strengthen linear algebra / QM formalism for algorithm proofs.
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
        paddingBottom: "4rem",
        backgroundColor: "#f4f7fb",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2rem)",
        }}
      >
        <header style={{ marginBottom: "2.5rem" }}>
          <p
            style={{
              color: "#3498db",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontSize: "0.85rem",
              marginBottom: "0.5rem",
            }}
          >
            Emmanuel AMELA · Quantum computing
          </p>
          <h1
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.75rem, 4vw, 2.4rem)",
              margin: "0 0 0.75rem",
              lineHeight: 1.25,
            }}
          >
            Research interest and blog
          </h1>
          <p
            style={{
              color: "#5d6d7e",
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              maxWidth: "720px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            Notes, research directions, and reflections on quantum processors—
            written as I move from foundations (qubits, gates, superposition)
            toward algorithms, hybrid systems, and fault-tolerant hardware.
          </p>
        </header>

        {/* Introduction: why qubit processors */}
        <article
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "clamp(1.25rem, 3vw, 2rem)",
            boxShadow: "0 8px 24px rgba(46, 64, 87, 0.08)",
            marginBottom: "2rem",
            borderTop: "4px solid #3498db",
          }}
        >
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.25rem, 3vw, 1.6rem)",
              marginTop: 0,
              marginBottom: "1rem",
            }}
          >
            Why we need qubit processors
          </h2>
          <p
            style={{
              color: "#34495e",
              lineHeight: 1.75,
              fontSize: "clamp(0.95rem, 1.8vw, 1.05rem)",
              marginBottom: "1.25rem",
            }}
          >
            Classical computers already dominate general-purpose computing.
            We still need <strong>qubit processors</strong> because some
            problems are shaped by quantum physics or by mathematical structure
            that quantum algorithms exploit better than bit-flipping machines.
            Below are the core advantages over classical computing—and why they
            justify building noisy, cryogenic, laser-controlled devices at all.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1rem",
            }}
          >
            {quantumAdvantages.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#f8fbff",
                  border: "1px solid #e3eef8",
                  borderRadius: "10px",
                  padding: "1rem 1.1rem",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 0.6rem",
                    color: "#2980b9",
                    fontSize: "1.05rem",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 0.5rem",
                    fontSize: "0.88rem",
                    color: "#7f8c8d",
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ fontWeight: 600, color: "#95a5a6" }}>
                    Classical:{" "}
                  </span>
                  {item.classical}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.9rem",
                    color: "#2c3e50",
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ fontWeight: 600, color: "#3498db" }}>
                    Quantum:{" "}
                  </span>
                  {item.quantum}
                </p>
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: "1.5rem",
              marginBottom: 0,
              padding: "1rem 1.15rem",
              background: "#eef7ff",
              borderRadius: "8px",
              color: "#2c3e50",
              lineHeight: 1.65,
              fontSize: "0.95rem",
            }}
          >
            <strong>Honest caveat:</strong> today&apos;s QPUs are noisy. Real
            advantage for broad applications needs fault-tolerant logical qubits.
            Research now sits between NISQ experiments and that long-term goal—
            exactly where I want to contribute as a software engineer moving into
            quantum research.
          </p>
        </article>

        {/* Research interests */}
        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.25rem, 3vw, 1.6rem)",
              marginBottom: "1rem",
            }}
          >
            Research interests
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1rem",
            }}
          >
            {researchInterests.map((interest) => (
              <article
                key={interest.title}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "1.25rem",
                  boxShadow: "0 4px 16px rgba(46, 64, 87, 0.06)",
                  borderLeft: "4px solid #2ecc71",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 0.6rem",
                    color: "#2c3e50",
                    fontSize: "1.1rem",
                  }}
                >
                  {interest.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 0.9rem",
                    color: "#5d6d7e",
                    lineHeight: 1.65,
                    fontSize: "0.95rem",
                  }}
                >
                  {interest.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {interest.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "#eaf6ff",
                        color: "#2980b9",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        padding: "0.25rem 0.55rem",
                        borderRadius: "999px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Blog */}
        <section>
          <h2
            style={{
              color: "#2c3e50",
              fontSize: "clamp(1.25rem, 3vw, 1.6rem)",
              marginBottom: "0.35rem",
            }}
          >
            Blog
          </h2>
          <p
            style={{
              color: "#7f8c8d",
              marginTop: 0,
              marginBottom: "1.25rem",
              fontSize: "0.95rem",
            }}
          >
            Short posts on hardware, foundations, and my research learning path.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {blogPosts.map((post) => {
              const isOpen = expandedPost === post.id;
              return (
                <article
                  key={post.id}
                  style={{
                    background: "white",
                    borderRadius: "12px",
                    padding: "1.25rem 1.4rem",
                    boxShadow: "0 4px 16px rgba(46, 64, 87, 0.06)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.6rem",
                      alignItems: "center",
                      marginBottom: "0.5rem",
                      fontSize: "0.8rem",
                      color: "#7f8c8d",
                    }}
                  >
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                    <span
                      style={{
                        background: "#fef5e7",
                        color: "#d68910",
                        padding: "0.15rem 0.5rem",
                        borderRadius: "999px",
                        fontWeight: 600,
                      }}
                    >
                      {post.category}
                    </span>
                  </div>
                  <h3
                    style={{
                      margin: "0 0 0.5rem",
                      color: "#2c3e50",
                      fontSize: "1.15rem",
                    }}
                  >
                    {post.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 0.85rem",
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
                        marginBottom: "0.85rem",
                        paddingTop: "0.85rem",
                        borderTop: "1px solid #eee",
                        color: "#34495e",
                        lineHeight: 1.75,
                        fontSize: "0.95rem",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {post.body}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPost(isOpen ? null : post.id)
                    }
                    style={{
                      background: "none",
                      border: "none",
                      color: "#3498db",
                      fontWeight: 600,
                      cursor: "pointer",
                      padding: 0,
                      fontSize: "0.9rem",
                    }}
                  >
                    {isOpen ? "Show less ↑" : "Read more →"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
};

export default ResearchBlog;
