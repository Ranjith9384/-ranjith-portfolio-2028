export type SkillDomainId =
  | "programming"
  | "core-cs"
  | "engineering"
  | "ai";

export interface SkillNode {
  id: string;
  label: string;
  shortLabel: string;
  domain: SkillDomainId;
  stage: "Foundation" | "Building Depth" | "Applied in Projects";
  focus: string;
  connections: string[];
  /** Relative node coordinate inside the 1000x520 constellation viewBox */
  x: number;
  y: number;
}

export interface SkillDomain {
  id: SkillDomainId;
  index: string;
  title: string;
  subtitle: string;
  accent: string;
  summary: string;
}

export const skillDomains: SkillDomain[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    subtitle: "Primary Languages",
    accent: "#C8A97E",
    summary:
      "Core languages used for object-oriented design, algorithmic problem-solving, relational querying, and data-driven tooling.",
  },
  {
    id: "core-cs",
    index: "02",
    title: "Core Computer Science",
    subtitle: "Foundational Theory",
    accent: "#D6DCE5",
    summary:
      "Academic and self-directed foundations focused on understanding computation, runtime behavior, storage internals, and networking.",
  },
  {
    id: "engineering",
    index: "03",
    title: "Software Engineering",
    subtitle: "Backend & Distributed Systems",
    accent: "#5B8DEF",
    summary:
      "Building reliable backend services, APIs, containerized environments, and fault-tolerant execution architectures.",
  },
  {
    id: "ai",
    index: "04",
    title: "Artificial Intelligence",
    subtitle: "Complementary Interest",
    accent: "#7FA67A",
    summary:
      "Exploring applied machine learning, data science workflows, and decision-support modeling alongside core software engineering.",
  },
];

export const skillNodes: SkillNode[] = [
  // Programming
  {
    id: "java",
    label: "Java",
    shortLabel: "Java",
    domain: "programming",
    stage: "Building Depth",
    focus:
      "Primary language for OOP, Data Structures & Algorithms, and concurrency primitives explored in MeshFlow.",
    connections: ["dsa", "oop", "backend", "distributed"],
    x: 155,
    y: 135,
  },
  {
    id: "python",
    label: "Python",
    shortLabel: "Python",
    domain: "programming",
    stage: "Applied in Projects",
    focus:
      "Used for data workflows, rapid prototyping, and the CropFlow decision-support application.",
    connections: ["ml", "data-science", "rest-apis"],
    x: 155,
    y: 280,
  },
  {
    id: "sql",
    label: "SQL",
    shortLabel: "SQL",
    domain: "programming",
    stage: "Foundation",
    focus:
      "Relational modeling, schema design, indexing fundamentals, and structured querying across PostgreSQL and SQLite.",
    connections: ["dbms", "postgresql"],
    x: 185,
    y: 410,
  },

  // Core CS
  {
    id: "dsa",
    label: "Data Structures & Algorithms",
    shortLabel: "DSA",
    domain: "core-cs",
    stage: "Building Depth",
    focus:
      "Systematic practice across arrays, hashing, two pointers, sliding window, binary search, and prefix sums.",
    connections: ["java", "oop", "distributed"],
    x: 375,
    y: 100,
  },
  {
    id: "oop",
    label: "Object-Oriented Programming",
    shortLabel: "OOP",
    domain: "core-cs",
    stage: "Foundation",
    focus:
      "Encapsulation, composition, interfaces, and clean modular architecture for maintainable Java codebases.",
    connections: ["java", "dsa", "backend"],
    x: 365,
    y: 195,
  },
  {
    id: "os",
    label: "Operating Systems",
    shortLabel: "OS",
    domain: "core-cs",
    stage: "Foundation",
    focus:
      "Processes, threads, scheduling, synchronization, deadlocks, and memory management fundamentals.",
    connections: ["distributed", "docker", "java"],
    x: 380,
    y: 295,
  },
  {
    id: "dbms",
    label: "Database Management Systems",
    shortLabel: "DBMS",
    domain: "core-cs",
    stage: "Foundation",
    focus:
      "Transactions, ACID guarantees, normalization, concurrency control, and durable state storage.",
    connections: ["sql", "postgresql", "redis"],
    x: 365,
    y: 390,
  },
  {
    id: "networks",
    label: "Computer Networks",
    shortLabel: "Networks",
    domain: "core-cs",
    stage: "Foundation",
    focus:
      "TCP/IP, HTTP semantics, latency, timeouts, heartbeats, and communication reliability in distributed nodes.",
    connections: ["rest-apis", "distributed"],
    x: 395,
    y: 470,
  },

  // Software Engineering
  {
    id: "backend",
    label: "Backend Development",
    shortLabel: "Backend",
    domain: "engineering",
    stage: "Building Depth",
    focus:
      "Designing service layers, validation boundaries, background task execution, and resilient data pipelines.",
    connections: ["java", "oop", "rest-apis", "postgresql", "distributed"],
    x: 615,
    y: 115,
  },
  {
    id: "rest-apis",
    label: "REST APIs",
    shortLabel: "REST APIs",
    domain: "engineering",
    stage: "Applied in Projects",
    focus:
      "Designing predictable HTTP contracts, idempotent job submission endpoints, and external weather API integrations.",
    connections: ["backend", "networks", "python"],
    x: 635,
    y: 210,
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    shortLabel: "Distributed",
    domain: "engineering",
    stage: "Building Depth",
    focus:
      "Worker coordination, heartbeat monitoring, lease-based failure detection, retries, and dependency scheduling in MeshFlow.",
    connections: ["java", "os", "networks", "redis", "postgresql", "docker"],
    x: 605,
    y: 305,
  },
  {
    id: "postgresql",
    label: "PostgreSQL",
    shortLabel: "PostgreSQL",
    domain: "engineering",
    stage: "Applied in Projects",
    focus:
      "Persistent relational state store for job metadata, dependency edges, and execution history.",
    connections: ["dbms", "sql", "backend", "distributed"],
    x: 610,
    y: 400,
  },
  {
    id: "redis",
    label: "Redis",
    shortLabel: "Redis",
    domain: "engineering",
    stage: "Applied in Projects",
    focus:
      "In-memory task coordination, worker heartbeats, fast queue dispatch, and transient execution state.",
    connections: ["distributed", "dbms"],
    x: 735,
    y: 350,
  },
  {
    id: "docker",
    label: "Docker",
    shortLabel: "Docker",
    domain: "engineering",
    stage: "Building Depth",
    focus:
      "Reproducible multi-service development environments isolating API, workers, queue, and database components.",
    connections: ["os", "distributed", "git"],
    x: 735,
    y: 245,
  },
  {
    id: "git",
    label: "Git & GitHub",
    shortLabel: "Git / GitHub",
    domain: "engineering",
    stage: "Applied in Projects",
    focus:
      "Structured version control, branching discipline, readable commit history, and collaborative source hosting.",
    connections: ["docker", "backend"],
    x: 745,
    y: 135,
  },

  // Artificial Intelligence
  {
    id: "ml",
    label: "Machine Learning Fundamentals",
    shortLabel: "ML Basics",
    domain: "ai",
    stage: "Foundation",
    focus:
      "Supervised learning concepts, evaluation methodology, feature reasoning, and forecasting fundamentals.",
    connections: ["python", "ai-core", "data-science"],
    x: 880,
    y: 195,
  },
  {
    id: "ai-core",
    label: "Artificial Intelligence",
    shortLabel: "AI",
    domain: "ai",
    stage: "Foundation",
    focus:
      "Core B.Tech coursework exploring intelligent decision-support systems and search/reasoning paradigms.",
    connections: ["ml", "data-science"],
    x: 890,
    y: 310,
  },
  {
    id: "data-science",
    label: "Data Science",
    shortLabel: "Data Science",
    domain: "ai",
    stage: "Applied in Projects",
    focus:
      "Exploratory analysis, scenario modeling, attribution reasoning, and interactive visualizations used in CropFlow.",
    connections: ["python", "ml", "ai-core"],
    x: 870,
    y: 420,
  },
];
