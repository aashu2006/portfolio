export interface WorkEntry {
  /** Shown after the project as "project / org". Omit for a company. */
  org?: string;
  project: string;
  role: string;
  period: string;
  description: string;
  link: string;
  tags: string[];
}

export const jobs: WorkEntry[] = [
  {
    project: "StayIn",
    role: "Full Stack Developer Intern",
    period: "since Nov 2026",
    description:
      "Building features across StayIn's consumer, business and admin web apps for flat and PG rentals. Optimizing admin workflows like listing moderation and pagination across 10 data-heavy pages.",
    link: "https://stayin.co.in/",
    tags: [],
  },
  {
    org: "Processing Foundation",
    project: "p5.js",
    role: "Developer in Residence (p5.js 2.6), Software Grantee 2026, Org Member",
    period: "since Dec 2025",
    description:
      "I’ve had 40+ pull requests merged across p5.js, its web editor and its website. For p5.js 2.4, I built the WebGPU instancing API so one draw call can render many copies of a model. For 2.6, I’m profiling how p5.js draws shapes and handles color.",
    link: "https://github.com/processing/p5.js",
    tags: ["WebGL", "WebGPU", "JavaScript"],
  },
];
