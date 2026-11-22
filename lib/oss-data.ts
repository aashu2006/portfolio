export interface OSSWork {
  /** Shown after the project as "project / org". Omit for a company. */
  org?: string;
  project: string;
  role: string;
  period: string;
  description: string;
  link: string;
  tags: string[];
}

export const ossWork: OSSWork[] = [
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
      "Designed and implemented the instances(n).model() API and instanceIndex system for WebGPU instanced rendering, shipped in p5.js 2.4. Also shipped GPU-to-CPU storage-buffer reads, buffer updates and automatic compute dispatch. 40+ merged PRs across core, the web editor and the website. Now Developer in Residence for the 2.6 release, working on shapes and colors performance.",
    link: "https://github.com/processing/p5.js",
    tags: ["WebGL", "WebGPU", "JavaScript", "Open Source"],
  },
];
