/**
 * PORTFOLIO CONFIGURATION DATA • MAN$I VERMA 🦀
 * =============================================================================
 * Real profile information, projects, open-source PRs, hackathons, and certs
 * =============================================================================
 */

const portfolioData = {
  personal: {
    name: "MAN$I VERMA",
    handle: "mansiverma897993",
    title: "Full Stack Software Developer & Rust Developer",
    taglineQuote: "I love rust I write rust Rust is lust .",
    avatar: "mypic.png",
    location: "Ghaziabad / Delhi NCR, India",
    timezone: "Asia/Kolkata",
    status: "Building Finality Labs & Open Source Rust Systems",
    email: "ogmansi897@gmail.com",
    resumeUrl: "https://drive.google.com/file/d/1ZrsKLn34pM6PO7G3JRMQwKVONY6aYQYQ/view?usp=drive_link",
    socials: {
      github: "https://github.com/mansiverma897993",
      twitter: "https://x.com/MansiVe61115132",
      linkedin: "https://www.linkedin.com/in/mansi-verma-4794a4328",
      youtube: "https://www.youtube.com/@expressbymansi",
      leetcode: "https://leetcode.com/u/mansiverma897/",
      discord: "https://discord.gg/missmv897_66227",
      ebm: "https://ebm-tech.vercel.app/"
    }
  },

  highlights: [
    {
      title: "Contributed to Qualcomm GenieX, NVIDIA TensorRT, Juspay NeuroLink, Microsoft PowerToys, and Rust projects",
      tag: "Open source",
      url: "#oss"
    },
    {
      title: "3× AWS Certified, with two Associate credentials",
      tag: "Cloud",
      url: "#achievements"
    },
    {
      title: "2× hackathon winner",
      tag: "Hackathons",
      url: "#hackathons"
    },
    {
      title: "Founder and tech content creator at EBM · 1.56K subscribers",
      tag: "Creator",
      url: "https://ebm-tech.vercel.app/"
    },
    { 
      title: "Solana Blockchain Lead at CoE AI Skill Lab KIET", 
      tag: "Leadership",
      url: "https://github.com/mansiverma897993" 
    },
    { 
      title: "Building Finality Labs: Autonomous agentic system infra on Solana", 
      tag: "Finality Labs",
      url: "https://github.com/Finality-Labs" 
    },
    { 
      title: "Aspire Institute Alumni (Harvard University Affiliated Leadership Program)", 
      tag: "Harvard / Aspire",
      url: "https://drive.google.com/file/d/1vTYLfPC3M1wXMKg-aH445oNsOGgVKEjB/view" 
    },
    { 
      title: "Graduated Cohort 5 in Rektoff (Advanced Rust Security) & Cohort 3 in 100xdevs", 
      tag: "Rektoff & 100x",
      url: "https://drive.google.com/file/d/1fwDZIDoRx-Ha373JFG9ZcQui4SbkwA7V/view" 
    }
  ],

  work: [
    {
      company: "Open Source Ecosystem",
      role: "Open Source Developer · Rust, systems, and AI infrastructure",
      period: "Present",
      location: "Remote / Global",
      description: "",
      bullets: [],
      links: [],
      technologies: []
    },
    {
      company: "CoE AI Skill Lab KIET",
      role: "Solana Blockchain Lead",
      period: "Feb 2026 to Present",
      location: "Ghaziabad, India",
      description: "Leading Web3 and blockchain research initiatives, mentoring developers, and architecting on-chain programs on Solana.",
      bullets: [
        "Directing Solana development, Anchor program architectures, PDAs, CPIs, and token economics.",
        "Conducting hands-on workshops on Rust systems engineering, smart contract security audits, and decentralized app deployment.",
        "Leading student teams in national and global Web3 hackathons, achieving top podium placements."
      ],
      links: [
        { label: "CoE AI Lab", url: "https://github.com/mansiverma897993" }
      ],
      technologies: ["Solana", "Rust", "Anchor", "web3.js", "SPL Tokens", "Security Auditing"]
    },
    {
      company: "Neeyat AI",
      role: "Backend Engineering Intern",
      period: "May 2026",
      location: "Remote / Hybrid",
      description: "Building high-performance context-based backend systems and agentic AI pipelines.",
      bullets: [],
      links: [
        { label: "Neeyat AI", url: "https://github.com/mansiverma897993" }
      ],
      technologies: ["Node.js", "Python", "Vector DBs", "FastAPI", "PostgreSQL", "Docker"]
    }
  ],

  skills: {
    categories: [
      {
        name: "Languages",
        skills: [
          { name: "Rust", icon: "rust" },
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript (ES6+)", icon: "javascript" },
          { name: "C/C++", icon: "cplusplus" },
          { name: "Python", icon: "python" },
          { name: "Go", icon: "go" },
          { name: "Java", icon: "openjdk" },
          { name: "SQL", icon: "database" }
        ]
      },
      {
        name: "Systems & Low-Level",
        skills: [
          { name: "Systems Programming", icon: "cpu" },
          { name: "Concurrency (Tokio, async/await)", icon: "tokio" },
          { name: "Memory Safety", icon: "shield-check" },
          { name: "WASM", icon: "webassembly" },
          { name: "FFI", icon: "arrow-left-right" },
          { name: "Network Programming", icon: "network" },
          { name: "Multithreading", icon: "workflow" },
          { name: "Linux/WSL", icon: "linux" },
          { name: "OS Internals", icon: "terminal" }
        ]
      },
      {
        name: "Web3 & Blockchain",
        skills: [
          { name: "Solana", icon: "solana" },
          { name: "Anchor", icon: "anchor" },
          { name: "Pinocchio", icon: "pin" },
          { name: "SPL Tokens", icon: "coins" },
          { name: "PDAs", icon: "fingerprint" },
          { name: "CPIs", icon: "arrow-up-right" },
          { name: "Wallet Adapter", icon: "wallet" },
          { name: "DeFi Protocols", icon: "chart-no-axes-combined" },
          { name: "Metaplex", icon: "layers" },
          { name: "MagicBlock Ephemeral Rollups", icon: "boxes" },
          { name: "web3.js", icon: "web3dotjs" },
          { name: "Program Security & CU Optimization", icon: "shield" }
        ]
      },
      {
        name: "Backend & APIs",
        skills: [
          { name: "Node.js", icon: "nodedotjs" },
          { name: "Express.js", icon: "express" },
          { name: "Fastify", icon: "fastify" },
          { name: "Axum", icon: "route" },
          { name: "RESTful APIs", icon: "plug" },
          { name: "gRPC", icon: "cable" },
          { name: "WebSockets", icon: "radio" },
          { name: "JWT/OAuth Auth", icon: "key-round" },
          { name: "Prisma ORM", icon: "prisma" },
          { name: "Kafka/Redpanda", icon: "apachekafka" },
          { name: "BullMQ", icon: "list-ordered" },
          { name: "Microservices", icon: "server-cog" },
          { name: "CQRS", icon: "split" },
          { name: "Event Sourcing", icon: "history" }
        ]
      },
      {
        name: "Frontend",
        skills: [
          { name: "React.js", icon: "react" },
          { name: "Next.js 15", icon: "nextdotjs" },
          { name: "Tailwind CSS", icon: "tailwindcss" },
          { name: "TanStack Query", icon: "reactquery" },
          { name: "Shadcn UI", icon: "shadcnui" },
          { name: "Topcat", icon: "layout-template" },
          { name: "Responsive Web Design", icon: "monitor-smartphone" }
        ]
      },
      {
        name: "Databases & DevOps",
        skills: [
          { name: "PostgreSQL (pgvector)", icon: "postgresql" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "Redis", icon: "redis" },
          { name: "MySQL", icon: "mysql" },
          { name: "Docker", icon: "docker" },
          { name: "Kubernetes", icon: "kubernetes" },
          { name: "GitHub Actions", icon: "githubactions" },
          { name: "Prometheus/Grafana", icon: "grafana" },
          { name: "OpenTelemetry", icon: "opentelemetry" },
          { name: "Cloudflare Workers", icon: "cloudflareworkers" },
          { name: "Vercel", icon: "vercel" },
          { name: "Git", icon: "git" },
          { name: "Postman", icon: "postman" }
        ]
      }
    ]
  },

  projects: [
    {
      title: "Express By Mansi",
      category: "Creator website",
      preview: {
        src: "assets/ebm-site-preview.jpg",
        alt: "Express By Mansi homepage",
        width: 1280,
        height: 650
      },
      description: "The home for my YouTube channel and podcast, where I share explainers, build notes, and opportunities in AI, Rust, Web3, and open source.",
      url: "https://ebm-tech.vercel.app/",
      linkLabel: "Visit website",
      youtubeUrl: "https://www.youtube.com/@expressbymansi",
      tags: ["YouTube", "Podcast", "Tech explainers"]
    },
    {
      title: "ReRu",
      category: "Open-source data server",
      preview: {
        src: "assets/reru-banner.png",
        alt: "ReRu terminal banner with a RESP2 command transcript",
        width: 1112,
        height: 312
      },
      language: "Rust",
      description: "An experimental Redis-compatible cache and data server written in Rust. ReRu speaks RESP2 so existing Redis clients can use its supported commands, including streams, pub/sub, and key expiration.",
      url: "https://github.com/mansiverma897993/ReRu",
      contributeUrl: "https://github.com/mansiverma897993/ReRu/blob/main/CONTRIBUTING.md",
      tags: ["Rust", "RESP2", "Persistence", "Replication"]
    },
    {
      title: "noz-in (promcast CLI)",
      category: "Observability",
      language: "Go",
      description: "A deterministic query-compatibility and migration engine that converts Grafana dashboards and Prometheus rules into SigNoz artifacts in one command.",
      url: "https://github.com/mansiverma897993/noz-in",
      liveUrl: "https://github.com/mansiverma897993/noz-in",
      tags: ["Go", "PromQL", "Grafana → SigNoz", "Observability CLI", "Query Equivalence"]
    },
    {
      title: "Forge AI",
      category: "Developer tools",
      language: "TypeScript",
      description: "An AI engineering OS pairing Next.js 15, Fastify, and pgvector with autonomous human-in-the-loop agents and enterprise RBAC.",
      url: "https://github.com/mansiverma897993/Forge-AI",
      liveUrl: "https://github.com/mansiverma897993/Forge-AI",
      tags: ["TypeScript", "Next.js 15", "Fastify", "Prisma", "pgvector", "BullMQ", "Autonomous Agents", "RBAC"]
    },
    {
      title: "Atlas",
      category: "Distributed ledger",
      language: "Rust",
      description: "An event-sourced, double-entry ledger and payments backend in Rust. Atlas uses CQRS and Redpanda-backed sagas to coordinate transfers, with randomized tests that check money is conserved.",
      url: "https://github.com/mansiverma897993/Atlas",
      contributeUrl: "https://github.com/mansiverma897993/Atlas/blob/main/CONTRIBUTING.md",
      tags: ["Rust", "Axum", "PostgreSQL", "Redpanda"]
    }
  ],

  moreProjects: [
    {
      title: "Ring: Privacy-First AI Terminal",
      description: "Open-source AI-native terminal emulator with natural language translation running 100% locally via Ollama with zero telemetry.",
      url: "https://github.com/mansiverma897993",
      language: "Rust / Tauri",
      stars: "Local AI"
    },
    {
      title: "SolChit Fund 3.0",
      description: "Decentralized rotating savings and credit association (ROSCA) on Solana with automated bidding and collateral lockup.",
      url: "https://github.com/mansiverma897993/solchit-fund-3.0",
      language: "Rust / Anchor",
      stars: "Solana"
    },
    {
      title: "Finality Labs Infra",
      description: "Autonomous agentic system infrastructure on Solana enabling AI agents to coordinate and settle atomic multi-party agreements.",
      url: "https://github.com/Finality-Labs",
      language: "Rust / TypeScript",
      stars: "Organization"
    },
    {
      title: "DNA DAO",
      description: "Decentralized autonomous organization governance protocol with quadratic voting and treasury multisig on Solana.",
      url: "https://github.com/mansiverma897993/dnadao",
      language: "Solana / Rust",
      stars: "Web3"
    },
    {
      title: "Blockchain Land Registry",
      description: "Tamper-proof distributed property ownership and title deed verification protocol preventing fraudulent double-allocation.",
      url: "https://github.com/mansiverma897993/landregistry",
      language: "Solidity / Web3",
      stars: "DeFi / Registry"
    }
  ],

  openSource: {
    // The first six are shown by default.
    prs: [
      ["NVIDIA/TensorRT", 5009, "Polygraphy: preserve fixed NumPy integer input dimensions"],
      ["qualcomm/GenieX", 1313, "feat(qairt): enable HTP multicore for QAIRT bundles"],
      ["NVIDIA/TensorRT", 5007, "Polygraphy: clarify the warning for partial iteration coverage"],
      ["juspay/neurolink", 2132, "fix(streaming): keep active streams alive with idle timeouts"],
      ["microsoft/PowerToys", 48602, "Fix WebView2 launch issues under AppContainer ACLs"],
      ["NVIDIA/TensorRT", 5011, "ONNX GraphSurgeon: preserve sparse graph input and output shapes", "Open"],
      ["NVIDIA/TensorRT", 5010, "Polygraphy: fix equality for incomplete results", "Open"],
      ["qualcomm/GenieX", 1715, "fix(cli): route AI Hub VLMs and report server errors"],
      ["qualcomm/GenieX", 1673, "fix(sdk)!: preserve assistant reasoning in chat templates"],
      ["qualcomm/GenieX", 1617, "fix(sdk): bound chipset reference lookup"],
      ["qualcomm/GenieX", 1462, "fix: parse MiniCPM5 XML tool calls"],
      ["juspay/neurolink", 2194, "fix(catalog): update Together AI serverless default"],
      ["juspay/neurolink", 2130, "fix(model-pool): recover members after request-scoped failures"],
      ["juspay/neurolink", 2083, "fix(proxy): account for cached and reasoning usage"],
      ["juspay/neurolink", 2076, "fix(proxy): honor configured HTTP proxy for command egress"],
      ["juspay/neurolink", 1304, "fix(json): recover a partial object from truncated structured output"],
      ["SuperteamDAO/earn", 1427, "feat: add live Twitter/X stats under submission details panel in spon…"],
      ["rust-lang/libc", 5185, "FreeBSD: Add SOL_LOCAL"],
      ["bevyengine/bevy", 25013, "app: link Propagate structs to HierarchyPropagatePlugin in docs"],
      ["boa-dev/boa", 5464, "fix(vm): make loop iteration limit consistent across loop kinds"],
      ["floci-io/floci", 2366, "fix(msk): persist CreateCluster broker node groups, encryption, client auth, logging, configuration and tags"],
      ["qualcomm/GenieX", 1342, "feat(qairt): native stop sequences in the geniex-qairt pipeline"],
      ["gchq/CyberChef", 2643, "feat: Extend automated ingredient validation to include argSelector ingredients"],
      ["qualcomm/GenieX", 1458, "fix(server): decode base64 audio input"],
      ["qualcomm/GenieX", 1418, "feat(sdk): re-introduce ModelScope hub for geniex pull"],
      ["qualcomm/GenieX", 1445, "docs(docs): refresh README model sources and Android version"],
      ["qualcomm/geniex-qairt-plugin", 35, "feat(core): native stop-sequence support in the LLM pipeline"],
      ["qualcomm/geniex-proc", 19, "feat: add byte-level StopMatcher for native stop sequences"],
      ["qualcomm/GenieX", 1352, "fix(cli): run update installer silently"],
      ["qualcomm/GenieX", 1324, "fix(server): guard in-use models from keep-alive destruction"],
      ["qualcomm/geniex-qairt-plugin", 31, "feat(core): request HTP multicore execution via NUM_CORES graph config"],
      ["qualcomm/GenieX", 1317, "feat(server): add raw /v1/completions for FIM autocompletion"],
      ["qualcomm/GenieX", 1246, "fix(server): send spec-compliant finish_reason on stream chunks"],
      ["qualcomm/GenieX", 1273, "fix(sdk): restore mtmd_input_text.text_len in VLM tokenize"],
      ["qualcomm/GenieX", 1228, "feat(sdk): auto-detect Snapdragon X2 Plus hosts"],
      ["qualcomm/GenieX", 1222, "fix(server): unblock cross-origin browser clients in CORS middleware"],
      ["qualcomm/GenieX", 1216, "fix(sdk): fold :default quant to its lower-case sentinel"],
      ["juspay/neurolink", 1361, "chore(quality): add issue references to remaining TODO comments"],
      ["juspay/neurolink", 1338, "fix(providers): make provider registration statically discoverable"],
      ["juspay/neurolink", 1245, "fix(providers): add provider-base-class AST lint rule and continuous test suite validation"],
      ["juspay/neurolink", 1242, "fix(media): resolve no-type-export-outside-types in media processor"],
      ["juspay/neurolink", 1226, "chore(quality): add issue references to TODO/FIXME comments"],
      ["floci-io/floci", 1736, "fix(s3): preserve literal '+' in object keys and support encoding-type=url in list-objects"],
      ["floci-io/floci", 2325, "fix(cloudformation): don't double-encode string-form SNS RedrivePolicy and FilterPolicy"],
      ["floci-io/floci", 1630, "fix(apigateway): fall through to less specific resources on method mismatch"],
      ["floci-io/floci", 1440, "fix(acm): restore ACM certificates after restart by ignoring computed getters"],
      ["floci-io/floci", 1458, "fix(cfn): support oauth and callback configurations in UserPoolClient"],
      ["floci-io/floci", 1291, "feat(ec2): support Spot Instance request actions"],
      ["floci-io/floci", 1213, "feat(athena): support DeleteWorkGroup action"],
      ["floci-io/floci-gcp", 74, "feat(eventarc): implement Eventarc REST Service trigger CRUD and CloudEvents"],
      ["floci-io/floci-gcp", 72, "fix(gcs): resolve 405 Method Not Allowed during resumable upload"],
      ["floci-io/floci-gcp", 64, "fix(cloudsql): dynamically set postgres mount path based on version"],
      ["floci-io/floci-gcp", 54, "feat: implement Cloud Monitoring (Metrics) service and integration tests"],
      ["floci-io/floci-az", 79, "fix: resolve Service Bus index error and add root/host-based routing"],
      ["floci-io/floci-cli", 8, "fix(start): mount host persistent path to /app/data in container"],
      ["boa-dev/boa", 5403, "fix: allow deriving both TryFromJs and TryIntoJs with custom converters"],
      ["boa-dev/boa", 5398, "fix: route StdClock through crate::sys::time to prevent wasm panics"],
      ["bevyengine/bevy", 24676, "Rename NextState::set_if_neq to set_if_different to resolve clashing names"],
      ["gchq/CyberChef", 2581, "fix: support constructor and __proto__ parameters in Parse URI"],
      ["gchq/CyberChef", 2625, "feat: Implement automated option-type ingredient validation"],
      ["gchq/CyberChef", 2561, "feat: Add automated parameter validation framework"],
      ["UnplugAI/Unplug", 146, "test(security): move wall-clock scan-latency assertions off the PR gate"],
      ["UnplugAI/Unplug", 123, "fix(injection): don't flag ordinary non-English text as invisible_text"],
      ["solana-foundation/templates", 321, "Add .gitignore to pinocchio template"],
      ["mansiverma897993/Open-Source-Guide", 1, "Add opensoursess static site and deployment config"],
      ["mansiverma897993/yolo-badge-test", 1, "Testing YOLO badge"],
      ["GEEK-ROOM-KIET/geekroom-kiet", 34, "Fix: Replace Robotics card with PR & Sponsorship card"],
      ["JiyaGupta-cs/fosscu-git", 39, "added mansiverma897 as user"]
    ].map(([repo, number, title, status = "Merged"]) => ({
      title: `${title} (#${number})`,
      repo,
      platform: "GitHub",
      url: `https://github.com/${repo}/pull/${number}`,
      status
    }))
  },

  hackathons: [
    {
      event: "Qualcomm Snapdragon Hackathon",
      award: "🔥 Selected Finalist (2-Day Onsite)",
      description: "Proposal got selected and then finalist invitation at Noida campus.",
      date: "2024",
      links: []
    },
    {
      event: "HackAura by GeekHive",
      award: "🏆 Winner (1st Runner-Up)",
      description: "Winner of HackAura by GeekHive; built VoteX, a blockchain-based voting application.",
      date: "Sep 2025",
      links: []
    },
    {
      event: "Avalanche Hackathon",
      award: "🥈 1st Runner Team (Team 1 India)",
      description: "1st runner team (Team 1 India) by Avalanche Hackathon.",
      date: "2024",
      links: []
    },
    {
      event: "E-Summit IIIT Delhi",
      award: "⭐ National Finalist",
      description: "Finalist in E-Summit IIIT Delhi.",
      date: "2024",
      links: []
    }
  ],

  achievementsAndCerts: [
    {
      title: "AWS Certified Cloud Practitioner",
      organization: "Amazon Web Services",
      description: "AWS cloud fundamentals, core services, security, and cloud pricing.",
      url: "https://drive.google.com/file/d/1AsaEwdliUREmBDpYI_Tif-kZIAhuh6hD/view"
    },
    {
      title: "AWS Certified Solutions Architect (Associate)",
      organization: "Amazon Web Services",
      description: "Designing secure, resilient, high-performing, and cost-efficient AWS architectures.",
      url: "https://drive.google.com/file/d/1lAvHlNHsvUK9gph29lN48jCfNQ13sd_E/view"
    },
    {
      title: "AWS Certified Machine Learning Engineer (Associate)",
      organization: "Amazon Web Services",
      description: "Deploying and maintaining machine learning solutions and pipelines on AWS.",
      url: "https://drive.google.com/file/d/1grL3A11Zlpqsf3RGh6SvNUfW0yOpyc1m/view?usp=sharing"
    },
    {
      title: "Advanced Rust & Security Certification",
      organization: "Rektoff (Cohort 5 Graduate)",
      date: "2025",
      description: "Intensive specialization in Rust memory safety, unsafe invariants, formal verification, and Solana smart contract vulnerability exploits.",
      badge: "Rektoff Cohort 5",
      url: "https://drive.google.com/file/d/1fwDZIDoRx-Ha373JFG9ZcQui4SbkwA7V/view"
    },
    {
      title: "Aspire Leadership Program",
      organization: "Aspire Institute (Harvard University Affiliated)",
      date: "2025",
      description: "Prestigious leadership fellowship founded by Harvard Business School faculty, focusing on global leadership, ethics, and community impact.",
      badge: "Harvard Affiliated",
      url: "https://drive.google.com/file/d/1vTYLfPC3M1wXMKg-aH445oNsOGgVKEjB/view"
    }
  ],

  education: {
    degree: "Bachelor of Technology (B.Tech) • Computer Science and Engineering",
    period: "Sep 2024 - June 2028",
    institution: "KIET Deemed to be University, Ghaziabad, India"
  },

  contributions: {
    totalThisYear: 3942,
    handle: "mansiverma897993",
    weeks: 52
  }
};

// Export to window if in browser
if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}
