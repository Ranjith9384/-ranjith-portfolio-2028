export interface Achievement {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  timeframe: string;
  description: string;
  takeaway: string;
  mediaPlaceholderLabel: string;
  /** Add image path under /public/media/ and set here when available */
  imagePath?: string;
}

export const achievements: Achievement[] = [
  {
    id: "world-record",
    index: "01",
    title: "600 km World-Record Achievement",
    subtitle: "Endurance Roller Skating",
    metricLabel: "Distance Record",
    metricValue: "600 km",
    timeframe: "Verified Milestone",
    description:
      "Completed a 600 km endurance roller-skating world-record milestone demanding sustained physical resilience, pacing strategy, and unwavering mental discipline.",
    takeaway: "Sustained focus under prolonged pressure.",
    mediaPlaceholderLabel: "Record certificate / photograph slot — add in public/media/",
  },
  {
    id: "national-silver",
    index: "02",
    title: "2nd All India Championship",
    subtitle: "National-Level Roller Skating",
    metricLabel: "Medal Tally",
    metricValue: "2 Silver",
    timeframe: "2017–18",
    description:
      "Awarded two silver medals competing at the national level in the 2nd All India Championship (2017–18).",
    takeaway: "Preparation, consistency, and competitive composure.",
    mediaPlaceholderLabel: "Championship medal photo / certificate slot — add in public/media/",
  },
  {
    id: "district-level",
    index: "03",
    title: "District-Level Championships",
    subtitle: "Competitive Skating Circuit",
    metricLabel: "Tier",
    metricValue: "District",
    timeframe: "Ongoing Foundation",
    description:
      "Consistent district-level championship achievements built through disciplined training routines and steady incremental improvement.",
    takeaway: "Daily habits compound into measurable outcomes.",
    mediaPlaceholderLabel: "District certificate archive slot — add in public/media/",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  /**
   * Only entries marked verified: true are presented as verified completed certifications.
   * Toggle to true once the certificate image and/or verification URL is added.
   */
  verified: boolean;
  issueDate?: string;
  verificationUrl?: string;
  imagePath?: string;
  note: string;
}

export const certifications: Certification[] = [
  {
    id: "nptel-iot",
    title: "Internet of Things",
    issuer: "NPTEL",
    category: "Systems & Hardware",
    verified: false,
    note: "Pending upload of certificate image and verification link in src/data/achievements.ts.",
  },
  {
    id: "infosys-python",
    title: "Python Foundation",
    issuer: "Infosys Springboard",
    category: "Programming",
    verified: false,
    note: "Pending upload of certificate image and verification link in src/data/achievements.ts.",
  },
  {
    id: "infosys-ai",
    title: "AI for All",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    verified: false,
    note: "Pending upload of certificate image and verification link in src/data/achievements.ts.",
  },
  {
    id: "digital-marketing-elite-70",
    title: "Digital Marketing Elite 70",
    issuer: "Issued Credential (Add Issuer)",
    category: "Communication & Strategy",
    verified: false,
    note: "Pending upload of certificate image, issuer confirmation, and verification link.",
  },
  {
    id: "data-structures",
    title: "Data Structures Certification",
    issuer: "Issued Credential (Add Issuer)",
    category: "Core Computer Science",
    verified: false,
    note: "Pending upload of certificate image, issuer confirmation, and verification link.",
  },
];

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  location: string;
  highlights: string[];
  metricLabel?: string;
  metricValue?: string;
  current?: boolean;
}

export const educationTimeline: EducationItem[] = [
  {
    period: "2024 — 2028 (Expected)",
    title: "B.Tech — Artificial Intelligence and Data Science",
    institution: "V.S.B. College of Engineering Technical Campus",
    location: "Coimbatore, Tamil Nadu, India",
    metricLabel: "CGPA",
    metricValue: "8.5",
    current: true,
    highlights: [
      "Core focus on Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, DBMS, and Computer Networks.",
      "Applying engineering fundamentals to distributed job execution (MeshFlow) and decision-support software (CropFlow).",
      "Complementing software development engineering goals with Machine Learning and Data Science coursework.",
    ],
  },
  {
    period: "Ongoing Self-Directed Track",
    title: "Systems Engineering & Algorithmic Problem-Solving",
    institution: "Independent Practice & Engineering Builds",
    location: "Coimbatore, India",
    highlights: [
      "Consistent Java programming and algorithmic pattern practice across arrays, pointers, sliding window, binary search, and prefix sums.",
      "Hands-on exploration of Java concurrency, Redis, PostgreSQL, REST APIs, and containerized workflows with Docker.",
    ],
  },
];
