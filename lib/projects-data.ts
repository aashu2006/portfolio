export interface Project {
  title: string;
  description: string;
  githubLink: string;
  pypiLink?: string;
  techStack: string[];
  /**
   * Path under `public/` to a screenshot. Optional: an entry without one
   * renders as a card with no image. Shoot these 16:9 and at least 860 wide,
   * which is 2x the ~430px card they fill. `.card-shot` in globals.css crops
   * rather than squashes, so a different ratio loses edges instead of
   * distorting.
   */
  image?: string;
  /**
   * Deployed URL, when there is one. Drives the Live dot and the globe icon
   * on the card. Omit it and the card shows GitHub alone, which is the honest
   * result for anything that has no running instance.
   */
  liveLink?: string;
}

export const projects: Project[] = [
  {
    title: "Agent Output Guardrails",
    description:
      "A Python library that checks AI replies before users see them. It redacts 11 types of personal data by default, validates JSON and can flag unsupported claims.",
    githubLink: "https://github.com/aashu2006/agent-output-guardrails",
    pypiLink: "https://pypi.org/project/agent-output-guardrails/",
    liveLink: "https://agent-output-guardrails.streamlit.app/",
    techStack: ["Python", "Pydantic", "FastAPI", "Streamlit"],
    image: "/projects/agent-output-guardrails.png",
  },
  {
    title: "Dune",
    description:
      "Ask where a change belongs in any codebase and get the file, the reason and cited lines. Remembers what your team already ruled out, and serves AI agents over MCP.",
    githubLink: "https://github.com/aashu2006/dune",
    liveLink: "https://main.ds3vblvj49p71.amplifyapp.com/",
    techStack: ["TypeScript", "AWS Lambda", "DynamoDB", "tree-sitter", "MCP"],
    image: "/projects/dune.jpg",
  },
  {
    title: "Split-it-Wise",
    description:
      "I built this for my hostel floor so we could split shared expenses and see who owes whom.",
    githubLink: "https://github.com/aashu2006/split-it-wise",
    liveLink: "https://split-it-wise.vercel.app",
    techStack: ["Next.js", "Firebase", "TailwindCSS", "TypeScript"],
    image: "/projects/split-it-wise.png",
  },
  {
    title: "Paro Studio",
    description:
      "Premium design prompts. See the image, copy the prompt. Open source with 10+ contributors, and part of Mintlify's OSS program '26.",
    githubLink: "https://github.com/paro-studio/web",
    liveLink: "https://parostudios.in",
    techStack: ["React", "TypeScript", "Vite", "Supabase", "TailwindCSS"],
    image: "/projects/paro.jpg",
  },
];
