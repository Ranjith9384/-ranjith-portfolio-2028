export interface ProjectFeature {
  title: string;
  description: string;
  status: "implemented" | "planned";
}

export interface ProjectData {
  id: "meshflow" | "cropflow";
  index: string;
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  accent: string;
  problemStatement: string;
  engineeringApproach: string;
  architectureSummary: string;
  architectureNodes: { stage: string; detail: string }[];
  techStack: string[];
  features: ProjectFeature[];
  challenges: string[];
  githubUrl: string;
  githubPlaceholderNote?: string;
  liveDemoUrl?: string;
  liveDemoNote: string;
}

export const projects: ProjectData[] = [
  {
    id: "meshflow",
    index: "01",
    name: "MESHFLOW",
    subtitle: "Self-Healing Distributed Job Execution System",
    category: "Distributed Systems · Backend Engineering",
    summary:
      "A distributed job execution system designed to detect worker failures, manage interrupted jobs, and redistribute workloads across healthy worker nodes.",
    accent: "#5B8DEF",
    problemStatement:
      "Single-process task runners silently drop work or stall indefinitely when a node crashes, restarts, or loses network connectivity. Real backend workloads also involve multi-step dependencies where downstream tasks must wait until upstream prerequisites complete reliably.",
    engineeringApproach:
      "Decoupled task submission, scheduling, queuing, execution, and durable persistence so no single worker holds irrecoverable state. Redis coordinates fast dispatch and worker liveness heartbeats, while PostgreSQL serves as the source of truth for job states, execution attempts, and dependency relationships.",
    architectureSummary:
      "Clients submit jobs over REST APIs to a coordinating scheduler that validates DAG dependencies before enqueueing ready tasks in Redis. Concurrent Java workers pull tasks, renew leases via heartbeats, and commit state transitions to PostgreSQL. When a worker misses heartbeats, a recovery path marks the lease stale and re-queues interrupted jobs for redistribution.",
    architectureNodes: [
      {
        stage: "REST API Gateway",
        detail: "Accepts job submissions, dependency definitions, and status queries.",
      },
      {
        stage: "Scheduler & DAG Resolver",
        detail: "Tracks prerequisite completion and promotes runnable jobs.",
      },
      {
        stage: "Redis Queue & Heartbeats",
        detail: "Fast in-memory dispatch paired with expiring worker liveness signals.",
      },
      {
        stage: "Concurrent Java Workers",
        detail: "Containerized executor pool processing jobs concurrently.",
      },
      {
        stage: "PostgreSQL State Store",
        detail: "Durable ledger for job states, retry counts, and audit history.",
      },
    ],
    techStack: [
      "Java Concurrency",
      "Redis",
      "PostgreSQL",
      "REST APIs",
      "Docker",
    ],
    features: [
      {
        title: "Distributed Task Execution",
        description:
          "Multiple concurrent worker nodes pull queued tasks independently over a decoupled coordination layer.",
        status: "implemented",
      },
      {
        title: "Fault Tolerance & Heartbeat Detection",
        description:
          "Monitors active worker leases and detects unresponsive or crashed worker nodes.",
        status: "implemented",
      },
      {
        title: "Job Scheduling & Dependency Management",
        description:
          "Models prerequisite relationships so dependent jobs execute only after upstream steps succeed.",
        status: "implemented",
      },
      {
        title: "Failure Recovery & Redistribution",
        description:
          "Re-queues interrupted jobs from stale workers so healthy nodes can resume processing.",
        status: "implemented",
      },
      {
        title: "Dead-Letter Queue & Backoff Policies",
        description:
          "Configurable exponential backoff strategies and isolation of poison-pill jobs after retry limits.",
        status: "planned",
      },
      {
        title: "Leader Election & Metrics Exporter",
        description:
          "High-availability scheduler failover and structured Prometheus/OpenTelemetry observability hooks.",
        status: "planned",
      },
    ],
    challenges: [
      "Preventing duplicate execution during transient network pauses when a slow worker still holds an old lease.",
      "Keeping PostgreSQL durable state synchronized with fast Redis queue transitions without losing jobs on crash.",
      "Handling dependency graph updates cleanly when an upstream task fails and must be retried or halted.",
    ],
    githubUrl: "https://github.com/Ranjith9384",
    githubPlaceholderNote:
      "Links to GitHub profile — update with the direct MeshFlow repository URL in src/data/projects.ts once public.",
    liveDemoNote:
      "Local/Docker system — add a recorded walkthrough or hosted sandbox URL when published.",
  },
  {
    id: "cropflow",
    index: "02",
    name: "CROPFLOW",
    subtitle:
      "Intelligent Post-Harvest Loss Prediction & Storage Decision Support System",
    category: "Decision Support · Applied Data Science",
    summary:
      "An intelligent decision-support application designed to help small-scale onion farmers make informed selling, storage, and market-related decisions.",
    accent: "#7FA67A",
    problemStatement:
      "Small-scale onion farmers frequently face volatile post-harvest prices and spoilage risks driven by temperature, humidity, and storage conditions. Deciding whether to sell immediately or store for a later market window often happens without structured quantitative comparisons.",
    engineeringApproach:
      "Combined weather telemetry from the Open-Meteo API with transparent, parameter-driven loss modeling and local SQLite persistence inside an interactive Streamlit dashboard. Rather than presenting opaque black-box verdicts, the interface lets users inspect loss attribution factors and run side-by-side what-if comparisons.",
    architectureSummary:
      "Weather forecasts are fetched from Open-Meteo and paired with user-supplied lot size, storage type, and market assumptions. A Python modeling layer estimates projected spoilage, net salable weight, and revenue trade-offs, storing scenario snapshots in SQLite and rendering interactive Plotly charts for clear decision comparison.",
    architectureNodes: [
      {
        stage: "Farmer Inputs & Lot Profile",
        detail: "Harvest quantity, baseline price, storage type, and target horizon.",
      },
      {
        stage: "Open-Meteo Weather API",
        detail: "External temperature and humidity signals informing ambient risk.",
      },
      {
        stage: "Prediction & Attribution Engine",
        detail: "Estimates decay sensitivity across storage duration and environment.",
      },
      {
        stage: "SQLite Scenario Store",
        detail: "Lightweight local persistence for historical entries and comparisons.",
      },
      {
        stage: "Streamlit + Plotly Dashboard",
        detail: "Interactive what-if simulation, revenue curves, and loss breakdown.",
      },
    ],
    techStack: ["Python", "Streamlit", "SQLite", "Plotly", "Open-Meteo API"],
    features: [
      {
        title: "Post-Harvest Loss Prediction",
        description:
          "Estimates projected spoilage risk across configurable storage horizons and environmental inputs.",
        status: "implemented",
      },
      {
        title: "Storage Decision Support",
        description:
          "Compares open-air, ventilated, and controlled-storage pathways against immediate harvest sale.",
        status: "implemented",
      },
      {
        title: "Price & Revenue Analysis",
        description:
          "Evaluates expected net revenue after accounting for weight loss and storage holding costs.",
        status: "implemented",
      },
      {
        title: "What-If Scenario Simulation",
        description:
          "Interactive sliders allow testing alternative price swings, humidity spikes, and selling delays.",
        status: "implemented",
      },
      {
        title: "Loss Attribution Breakdown",
        description:
          "Separates projected loss drivers across moisture/humidity, ambient heat, and storage duration.",
        status: "implemented",
      },
      {
        title: "Regional Field Validation & Calibration",
        description:
          "Planned calibration against verified mandi price datasets and real post-harvest storage logs.",
        status: "planned",
      },
    ],
    challenges: [
      "Communicating probabilistic estimates responsibly without overstating certainty to non-technical users.",
      "Handling missing or degraded external weather API responses gracefully so the interface stays usable offline.",
      "Balancing multi-variable financial and spoilage trade-offs in a clean, readable dashboard layout.",
    ],
    githubUrl: "https://github.com/Ranjith9384",
    githubPlaceholderNote:
      "Links to GitHub profile — update with the direct CropFlow repository URL in src/data/projects.ts once public.",
    liveDemoNote:
      "Interactive conceptual simulator available right below — add deployed Streamlit URL when live.",
  },
];
