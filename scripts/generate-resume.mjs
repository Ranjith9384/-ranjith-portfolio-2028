import fs from "node:fs";
import path from "node:path";

/**
 * Generates a clean, ATS-ready 1-page PDF resume strictly from verified facts.
 * Zero external dependencies — emits standards-compliant PDF 1.4 with Helvetica.
 */

function escapePdfText(text) {
  return String(text)
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)")
    .replace(/[^\x20-\x7E]/g, "-");
}

function wrapLine(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if ((current + " " + w).length <= maxChars) {
      current += " " + w;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const cmds = [];
let y = 784;
const left = 48;
const right = 547;

function rule(thickness = 0.7, gray = 0.75) {
  cmds.push(`${gray} G ${thickness} w ${left} ${y} m ${right} ${y} l S`);
  y -= 14;
}

function text(str, size = 10, font = "F1", x = left, color = 0.12) {
  cmds.push(
    `BT /${font} ${size} Tf ${color} g 1 0 0 1 ${x} ${y} Tm (${escapePdfText(
      str
    )}) Tj ET`
  );
}

function section(title) {
  y -= 10;
  text(title.toUpperCase(), 9.5, "F2", left, 0.1);
  y -= 5;
  rule(0.8, 0.25);
}

function paragraph(str, size = 9.2, maxChars = 98, leading = 12.5, color = 0.22) {
  const lines = wrapLine(str, maxChars);
  for (const line of lines) {
    text(line, size, "F1", left, color);
    y -= leading;
  }
}

function bullet(str, size = 9.1, maxChars = 94, leading = 12.2) {
  const lines = wrapLine(str, maxChars);
  lines.forEach((line, idx) => {
    text(idx === 0 ? "- " + line : "  " + line, size, "F1", left + 4, 0.2);
    y -= leading;
  });
}

// Header
text("RANJITH KRISHNAMOORTHI", 20, "F2", left, 0.05);
y -= 17;
text("Aspiring Software Development Engineer  |  Coimbatore, Tamil Nadu, India", 9.6, "F1", left, 0.3);
y -= 13;
text(
  "ranjithkrishnamoorthi01@gmail.com  |  github.com/Ranjith9384  |  linkedin.com/in/ranjith-krishnamoorthi-541510335",
  8.4,
  "F1",
  left,
  0.32
);
y -= 10;
rule(1.2, 0.1);

// Summary
section("Summary");
paragraph(
  "Artificial Intelligence and Data Science undergraduate (Class of 2028, CGPA 8.5) focused on building strong software engineering foundations across Java, Data Structures and Algorithms, backend engineering, distributed systems, and applied machine learning. Driven by understanding how systems work, not simply making them work."
);

// Education
section("Education");
text("V.S.B. College of Engineering Technical Campus", 10, "F2", left, 0.08);
text("2024 - 2028 (Expected)", 8.8, "F1", 435, 0.35);
y -= 12.5;
text("B.Tech in Artificial Intelligence and Data Science  |  CGPA: 8.5 / 10  |  Coimbatore, India", 9.2, "F1", left, 0.25);
y -= 13;
paragraph(
  "Relevant Coursework & Focus: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, Computer Networks, Machine Learning Fundamentals.",
  8.8,
  100,
  12,
  0.3
);

// Technical Foundations
section("Technical Foundations");
bullet("Programming: Java, Python, SQL");
bullet("Core CS: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, DBMS, Computer Networks");
bullet("Software Engineering: Backend Development, REST APIs, Distributed Systems, PostgreSQL, Redis, Docker, Git & GitHub");
bullet("AI / Data: Machine Learning Fundamentals, Artificial Intelligence, Data Science");
bullet("DSA Focus Patterns: Arrays & Hashing, Two Pointers, Sliding Window, Binary Search, Prefix Sums");

// Projects
section("Selected Projects");
text("MESHFLOW - Self-Healing Distributed Job Execution System", 9.8, "F2", left, 0.08);
y -= 12;
text("Java Concurrency, Redis, PostgreSQL, REST APIs, Docker", 8.4, "F1", left, 0.38);
y -= 12;
bullet("Distributed task execution system designed to detect worker failures, manage interrupted jobs, and redistribute workloads.");
bullet("Models job scheduling and dependency management while pairing Redis coordination with PostgreSQL durable state tracking.");
bullet("Explores heartbeat-based fault tolerance and failure recovery across concurrent worker nodes.");
y -= 5;

text("CROPFLOW - Post-Harvest Loss Prediction & Storage Decision Support System", 9.8, "F2", left, 0.08);
y -= 12;
text("Python, Streamlit, SQLite, Plotly, Open-Meteo API", 8.4, "F1", left, 0.38);
y -= 12;
bullet("Decision-support application helping small-scale onion farmers evaluate selling, storage, and market trade-offs.");
bullet("Integrates Open-Meteo weather signals with what-if scenario simulation, price/revenue analysis, and loss attribution.");
bullet("Stores scenario snapshots in SQLite and visualizes comparisons through interactive Plotly dashboards.");

// Achievements
section("Achievements & Discipline");
bullet("600 km World-Record Achievement in endurance roller skating.");
bullet("Two Silver Medals - 2nd All India Championship (2017-18), roller skating.");
bullet("District-Level Championship achievements demonstrating consistency, resilience, and discipline.");

// Note about placeholder certifications / profile links
section("Notes");
paragraph(
  "Generated strictly from verified portfolio information. Replace this file or extend with verified certificate links, repository URLs, and LeetCode progress counts before submitting applications.",
  8.2,
  106,
  11,
  0.42
);

const stream = cmds.join("\n");
const objects = [
  "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
  "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
  "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj",
  "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
  `6 0 obj << /Length ${Buffer.byteLength(stream, "utf8")} >> stream\n${stream}\nendstream endobj`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (const obj of objects) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += obj + "\n";
}

const xrefOffset = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += "0000000000 65535 f \n";
for (let i = 1; i < offsets.length; i++) {
  pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
}
pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

const outDir = path.join(process.cwd(), "public", "resume");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "Ranjith-Krishnamoorthi-Resume.pdf");
fs.writeFileSync(outPath, pdf, "utf8");
console.log(`Generated resume PDF: ${outPath}`);
