export const siteConfig = {
  name: "Ranjith Krishnamoorthi",
  shortName: "RK",
  firstName: "RANJITH",
  lastName: "KRISHNAMOORTHI",
  role: "Aspiring Software Development Engineer",
  heroTitle: "SOFTWARE ENGINEER IN THE MAKING.",
  taglineLines: [
    "Building intelligent systems.",
    "Solving complex problems.",
    "Engineering what comes next.",
  ],
  location: "Coimbatore, Tamil Nadu, India",
  timezone: "Asia/Kolkata",
  email: "ranjithkrishnamoorthi01@gmail.com",
  github: "https://github.com/Ranjith9384",
  linkedin: "https://www.linkedin.com/in/ranjith-krishnamoorthi-541510335/",
  resumeUrl: "/resume/Ranjith-Krishnamoorthi-Resume.pdf",
  // Set your live Vercel or custom domain URL after deployment via NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  education: {
    institution: "V.S.B. College of Engineering Technical Campus",
    degree: "B.Tech Artificial Intelligence and Data Science",
    graduationYear: "2028",
    cgpa: "8.5",
    location: "Coimbatore, Tamil Nadu, India",
  },
  aboutParagraphs: [
    "I am an Artificial Intelligence and Data Science undergraduate focused on developing strong software engineering foundations.",
    "My interests revolve around problem-solving, backend engineering, distributed systems and building intelligent applications.",
    "I believe in understanding how systems work, not simply making them work.",
  ],
  principles: [
    {
      index: "01",
      title: "First-Principles Understanding",
      description:
        "Tracing abstractions down to memory, concurrency, protocols, and failure modes instead of treating libraries as black boxes.",
    },
    {
      index: "02",
      title: "Reliability Over Novelty",
      description:
        "Designing systems around fault tolerance, clear state transitions, and predictable behavior under partial failure.",
    },
    {
      index: "03",
      title: "Measured Problem-Solving",
      description:
        "Approaching algorithmic and architectural problems systematically — framing constraints, invariants, and trade-offs first.",
    },
    {
      index: "04",
      title: "Disciplined Consistency",
      description:
        "Applying the same long-horizon consistency forged in endurance roller skating to software craft and daily engineering study.",
    },
  ],
  navItems: [
    { label: "About", href: "#about" },
    { label: "Systems", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Algorithms", href: "#algorithms" },
    { label: "Recognition", href: "#achievements" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
