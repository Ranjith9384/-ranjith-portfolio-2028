export interface DsaTopic {
  name: string;
  status: "Active Focus" | "Next Up";
  summary: string;
  complexityNote: string;
}

export const dsaConfig = {
  // Update these two fields directly whenever you want to publish verified progress.
  leetcodeProfileUrl: "", // e.g., "https://leetcode.com/u/YOUR_HANDLE/"
  solvedCount: null as number | null, // Set to a verified number (e.g., 150) once ready to display
  lastUpdatedLabel: "Update verified count in src/data/dsa.ts",
  primaryLanguage: "Java",
};

export const dsaTopics: DsaTopic[] = [
  {
    name: "Arrays & Hashing",
    status: "Active Focus",
    summary: "Frequency maps, collision trade-offs, and constant-time lookup patterns.",
    complexityNote: "O(n) time · O(n) space",
  },
  {
    name: "Two Pointers",
    status: "Active Focus",
    summary: "Converging and fast/slow pointer scans across sorted and linear sequences.",
    complexityNote: "O(n) time · O(1) space",
  },
  {
    name: "Sliding Window",
    status: "Active Focus",
    summary: "Fixed and variable windows maintaining running invariants on contiguous subarrays.",
    complexityNote: "O(n) time · O(1) space",
  },
  {
    name: "Binary Search",
    status: "Active Focus",
    summary: "Monotonic predicate search across sorted arrays and search-on-answer spaces.",
    complexityNote: "O(log n) time · O(1) space",
  },
  {
    name: "Prefix Sums",
    status: "Active Focus",
    summary: "Precomputing cumulative aggregates for fast range sum and equilibrium queries.",
    complexityNote: "O(n) build · O(1) query",
  },
  {
    name: "Linked Lists & Stacks",
    status: "Next Up",
    summary: "Pointer manipulation, monotonic stacks, and LIFO expression/state tracking.",
    complexityNote: "Structured progression",
  },
  {
    name: "Trees & Graphs",
    status: "Next Up",
    summary: "BFS/DFS traversals, topological sorting, and shortest-path reasoning.",
    complexityNote: "Structured progression",
  },
  {
    name: "Dynamic Programming",
    status: "Next Up",
    summary: "Optimal substructure, memoization, and state-transition tabulation.",
    complexityNote: "Structured progression",
  },
];
