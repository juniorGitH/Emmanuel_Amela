/**
 * Blog posts — original notes from projects, learning, and community work.
 * Written as learning / engineering content (not claimed scientific publications).
 */

export const blogPosts = [
  {
    id: "nyuad-hackathon-2024",
    date: "2024-04-28",
    category: "Experience",
    title: "What I learned at the NYUAD Hackathon for Social Good",
    excerpt:
      "Four days in Abu Dhabi with Team Al-HaQ: quantum computing, AI for social good, and what an international hackathon teaches beyond the code.",
    body: `In April 2024 I took part in the 12th Annual International Hackathon for Social Good at NYU Abu Dhabi. I was part of Team 12 — Al-HaQ (“The Truth”) — working at the intersection of quantum computing, AI, and civic / social-impact themes.

A hackathon at that scale is not only about shipping a demo. You learn to:
- frame a problem that fits both the SDG framing of the event and the technical tools available;
- collaborate with people you met the day before, across languages and time zones of origin;
- present clearly to a room of mentors and judges under time pressure.

For me the lasting value was the mix of research culture and product thinking: you cannot hide behind “we will fix it later” when you have 72 hours. You also see how quantum and AI topics are communicated to a non-specialist audience — which matters if you want to work in deeptech.

I still keep that experience as a reference point when I talk about Quantum ARISE, community workshops, or my MSc path: international collaboration, concrete deliverables, and respect for the limits of current hardware.`,
  },
  {
    id: "qwen-coder-agent",
    date: "2025-11-15",
    category: "Open source",
    title: "Building qwen-coder-agent: a local Cursor-like CLI",
    excerpt:
      "How I designed a local coding agent CLI powered by Qwen2.5-Coder and llama.cpp — ask, plan, and agent modes without sending your repo to the cloud.",
    body: `qwen-coder-agent is a personal project: a command-line coding assistant that feels close to Cursor CLI, but runs locally with GGUF models through llama.cpp.

Why local?
- Privacy: project files stay on your machine.
- Cost: no API bill for everyday refactors and explanations.
- Learning: you understand prompts, tool approval, and model limits by building the loop yourself.

The CLI supports modes similar to what developers expect today:
- ask — read-only Q&A;
- plan — propose steps without writing files;
- agent — create / edit / delete with confirmation (or --force when you explicitly want that).

Default model in my setup is Qwen2.5-Coder 1.5B (quantized). Small models are imperfect, but they are enough to explore the agent UX: slash commands, session resume, workspace roots, and approval flows.

If you want to try it: https://github.com/juniorGitH/qwen-coder-agent

The repo is also a reminder that “AI tooling” is still software engineering: CLI UX, config files, model registries, and safe defaults matter as much as the model card.`,
  },
  {
    id: "epl-analytics-pypi",
    date: "2025-06-10",
    category: "Open source",
    title: "EPL Analytics: from student grades to a PyPI package",
    excerpt:
      "A Python suite for academic grade analysis — library, CLI, and Streamlit dashboard — and what packaging for PyPI taught me.",
    body: `EPL Analytics started as a practical need: explore student grade datasets with statistics, plots, and filters, without rewriting the same pandas scripts every semester.

The project ships three complementary interfaces:
1. A Python library you can import in notebooks;
2. A CLI (epl-analytics) for automation;
3. A Streamlit dashboard (epl-dashboard) for interactive exploration.

Publishing on PyPI forces you to think about packaging, entry points, dependencies, and documentation. That discipline is useful far beyond this repo: if a tool cannot be installed with pip install epl-analytics, it will not travel.

Repo: https://github.com/juniorGitH/epl-analytics

I care about this project because it sits between software engineering and academic life at EPL — the same environment where I study computer systems and scientific computing.`,
  },
  {
    id: "dotnet-workshop-mlsa",
    date: "2024-12-28",
    category: "Community",
    title: "Teaching REST APIs with .NET as a Microsoft Learn Student Ambassador",
    excerpt:
      "Notes from leading an online workshop on ASP.NET Web API basics: structure, live coding, and what students actually struggle with.",
    body: `As a Microsoft Learn Student Ambassador I ran an online workshop titled “Mastering the Basics of RESTful API with .NET C# (Web API)” — presentation plus live coding.

What worked:
- start from HTTP verbs and resources before controllers;
- show one vertical slice (model → endpoint → test in a client) instead of dumping architecture diagrams;
- leave time for “why is my CORS / routing / DTO broken?” questions — that is where learning happens.

Community workshops are not conference talks. The goal is that someone leaves able to create a project, add a controller, and explain status codes without memorizing magic.

If you are building technical communities in Africa (or anywhere), the same pattern applies: short loops, runnable demos, and follow-up resources. Profile / events: my MLSA presence on the Microsoft Student Ambassadors network.`,
  },
  {
    id: "python-togo-community",
    date: "2025-03-01",
    category: "Community",
    title: "Co-building Python Togo: community over content farms",
    excerpt:
      "Why local developer communities matter, what we try to do with Python Togo, and how events beat empty tutorial pages.",
    body: `Python Togo is a community effort: events, knowledge sharing, and connections to wider African Python initiatives (including PyCon-related formats).

A healthy community is not a clone of Stack Overflow. It is:
- people who show up;
- beginners who are not ashamed to ask;
- intermediate developers who teach once and learn twice;
- links to jobs, open source, and research opportunities.

For AdSense-style “content sites”, the temptation is to publish thin pages. For a personal engineering site — and for a community — the opposite is true: fewer pages, more honesty, more lived experience.

That is also how I think about this website: portfolio, projects, and notes from real work, not filler.`,
  },
  {
    id: "bazargo-multi-app",
    date: "2025-09-20",
    category: "Engineering",
    title: "Multi-app delivery platforms: lessons from Bazargo / Livessime",
    excerpt:
      "Client, vendor, courier, agency, admin — one delivery product is really several apps sharing an API, GPS tracking, and money flows.",
    body: `Local delivery products look simple on a landing page. Under the hood you usually need several clients:
- customer app (cart, address, tracking);
- vendor / shop tools;
- courier app with live location;
- agency / ops console;
- admin for configuration and finance rules.

On Bazargo / Livessime-style work, the hard parts are rarely “draw a map marker”. They are:
- consistent domain modeling across apps;
- assignment rules by zone;
- payment and retention flows that do not lose money in edge cases;
- an ASP.NET API that stays boring and reliable while Flutter clients iterate.

I treat this class of projects as systems engineering: contracts between apps matter more than any single screen. Public deployment may still be in progress, but the architecture lessons are already useful for anyone building multi-sided platforms in emerging markets.`,
  },
  {
    id: "hybrid-quantum-interest",
    date: "2026-11-20",
    category: "Learning path",
    title: "Why I follow hybrid classical–quantum computing",
    excerpt:
      "I am not claiming published papers here — this is my learning interest: NISQ limits, HPC wrappers, and software that respects noisy hardware.",
    body: `I follow quantum computing as a software engineer entering research-oriented work, not as someone who has already published scientific articles on NISQ or QEC.

What interests me today:
- Hybrid pipelines: classical HPC + quantum kernels (VQE-style loops, compilation, error mitigation).
- Honest metrics: physical vs logical qubits, fidelity, and overhead of error correction.
- Software craft: APIs, simulators, and cloud workflows that make experiments reproducible.

My MSc (EPL–UTBM), courses with researchers such as Pr. Frédéric Holweck, and exposure through Quantum ARISE feed that curiosity. This blog is a notebook for that path. When real papers or technical reports exist, they will be linked as such — until then, these posts stay in the “learning and engineering notes” category.`,
  },
  {
    id: "epl-utbm-double-degree",
    date: "2025-10-05",
    category: "Academic",
    title: "Studying computer systems between EPL and UTBM",
    excerpt:
      "What a double-degree MSc in computer systems looks like from the student side: scientific computing, systems, and staying connected to industry.",
    body: `I am pursuing an MSc in Computer Systems through a double-degree path between the École Polytechnique de Lomé (EPL) and the Université de Technologie de Belfort-Montbéliard (UTBM).

That combination pushes me to keep two mindsets:
- engineering delivery (APIs, cloud, products for clients and communities);
- scientific rigor (modeling, experimentation, reading papers carefully).

It also explains the shape of this site: projects you can click, community roles (MLSA, Python Togo), and a research interest page that does not pretend to be a journal.

If you are a student in a similar bridge between African and European institutions, my practical advice is simple: keep a public trail of real work. Repos, workshop notes, and honest project write-ups travel further than a generic CV bullet list.`,
  },
  {
    id: "portfolio-engineering",
    date: "2026-12-01",
    category: "Engineering",
    title: "Shipping client sites: HAD, DegueLab, YSC, and the rest",
    excerpt:
      "A short tour of product work I delivered for businesses and associations in Togo — and what “done” means when the domain is live.",
    body: `Alongside open-source and academic work, I build and ship web products for real organizations, for example:
- HAD (had.tg) — business web presence;
- DegueLab — ordering for an artisanal food brand;
- Bykmtvtion Fit Market — streetwear / fitness / coaching;
- Youth Sports Club Togo — association site for gymnastics, boxing, and fitness;
- Nessa Pearls — jewelry e-commerce;
- CompaPlus — accounting concepts with ASP.NET + React.

Client work teaches constraints that side projects hide: content ownership, mobile networks, payment expectations, and the fact that “the site is down” is never abstract.

I list these on the Projets page with previews because AdSense reviewers — and recruiters — should see a living site with navigable, original pages, not a blank template.`,
  },
  {
    id: "adsense-ready-site",
    date: "2026-12-07",
    category: "Site notes",
    title: "Making this site useful (not just a portfolio shell)",
    excerpt:
      "How I structure e-a.codes: clear navigation, legal pages, contact, projects, and long-form notes so visitors — and platforms — can understand the site.",
    body: `This website is my academic and professional portfolio at https://e-a.codes.

To keep it useful I maintain:
- an About section with who I am and what I study;
- a Projets page with real deliverables and links;
- Ressources for open-source work I actually built;
- Research & Blog for longer notes;
- Contact and legal pages (mentions légales, privacy, cookies, accessibility, security).

That structure matters for humans and for services that review sites. Thin pages and placeholder “articles” do not help anyone. Prefer fewer, clearer pages that describe real projects and learning.

If you want to reach me: Emmanuel.Amela@studentambassadors.com — or use the Contact page.`,
  },
];

export const getPostById = (id) =>
  blogPosts.find((post) => String(post.id) === String(id));
