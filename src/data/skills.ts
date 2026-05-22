export type SkillCategory =
  | "Automation"
  | "Design"
  | "Security"
  | "Data"
  | "Developer Tools";

export type Skill = {
  id: string;
  name: string;
  publisher: string;
  category: SkillCategory;
  summary: string;
  tags: string[];
  installs: number;
  rating: number;
  verified: boolean;
  compatibility: string[];
  installCommand: string;
};

export const skills: Skill[] = [
  {
    id: "browser-automation",
    name: "Browser Automation",
    publisher: "Open Tools Lab",
    category: "Automation",
    summary: "Drive browser workflows, inspect pages, and capture evidence for QA and operations.",
    tags: ["playwright", "qa", "screenshots"],
    installs: 18420,
    rating: 4.9,
    verified: true,
    compatibility: ["Codex", "Claude", "OpenAI Agents"],
    installCommand: "npx skill add browser-automation"
  },
  {
    id: "figma-bridge",
    name: "Figma Bridge",
    publisher: "Interface Guild",
    category: "Design",
    summary: "Read Figma files, sync tokens, and translate selected frames into implementation notes.",
    tags: ["figma", "design-system", "handoff"],
    installs: 12980,
    rating: 4.8,
    verified: true,
    compatibility: ["Codex", "Cursor", "MCP"],
    installCommand: "npx skill add figma-bridge"
  },
  {
    id: "security-auditor",
    name: "Security Auditor",
    publisher: "Secure Agent Works",
    category: "Security",
    summary: "Run dependency, secret, and OWASP checks with structured findings and remediation steps.",
    tags: ["owasp", "sast", "secrets"],
    installs: 10410,
    rating: 4.7,
    verified: true,
    compatibility: ["Codex", "GitHub Actions"],
    installCommand: "npx skill add security-auditor"
  },
  {
    id: "workflow-orchestrator",
    name: "Workflow Orchestrator",
    publisher: "Ops Automata",
    category: "Automation",
    summary: "Coordinate multi-step agent jobs with checkpoints, retries, and human approval gates.",
    tags: ["orchestration", "approvals", "jobs"],
    installs: 9510,
    rating: 4.8,
    verified: true,
    compatibility: ["OpenAI Agents", "MCP"],
    installCommand: "npx skill add workflow-orchestrator"
  },
  {
    id: "mcp-gateway",
    name: "MCP Gateway",
    publisher: "Protocol Kit",
    category: "Developer Tools",
    summary: "Expose internal APIs as MCP tools with scoped auth, schema validation, and observability.",
    tags: ["mcp", "api", "auth"],
    installs: 8760,
    rating: 4.6,
    verified: true,
    compatibility: ["Codex", "Claude", "MCP"],
    installCommand: "npx skill add mcp-gateway"
  },
  {
    id: "spreadsheet-analyst",
    name: "Spreadsheet Analyst",
    publisher: "Data Desk",
    category: "Data",
    summary: "Clean workbooks, profile data quality, and generate repeatable analysis summaries.",
    tags: ["excel", "csv", "analysis"],
    installs: 7210,
    rating: 4.5,
    verified: false,
    compatibility: ["Codex", "OpenAI Agents"],
    installCommand: "npx skill add spreadsheet-analyst"
  },
  {
    id: "release-notes",
    name: "Release Notes Compiler",
    publisher: "Shiproom",
    category: "Developer Tools",
    summary: "Turn merged PRs and commits into concise release notes grouped by customer impact.",
    tags: ["changelog", "github", "release"],
    installs: 6820,
    rating: 4.6,
    verified: true,
    compatibility: ["Codex", "GitHub Actions"],
    installCommand: "npx skill add release-notes"
  },
  {
    id: "incident-runbook",
    name: "Incident Runbook Builder",
    publisher: "Reliability Co",
    category: "Automation",
    summary: "Create incident response runbooks from service metadata, alerts, and ownership maps.",
    tags: ["sre", "runbooks", "alerts"],
    installs: 5480,
    rating: 4.4,
    verified: false,
    compatibility: ["Codex", "MCP"],
    installCommand: "npx skill add incident-runbook"
  },
  {
    id: "accessibility-checker",
    name: "Accessibility Checker",
    publisher: "Inclusive Web",
    category: "Design",
    summary: "Audit web interfaces for keyboard flow, contrast, landmarks, labels, and screen reader gaps.",
    tags: ["a11y", "wcag", "frontend"],
    installs: 4920,
    rating: 4.5,
    verified: true,
    compatibility: ["Codex", "Browser"],
    installCommand: "npx skill add accessibility-checker"
  },
  {
    id: "data-contracts",
    name: "Data Contracts",
    publisher: "Pipeline Labs",
    category: "Data",
    summary: "Generate and validate schema contracts for ingestion pipelines and analytics tables.",
    tags: ["schemas", "warehouse", "validation"],
    installs: 3810,
    rating: 4.3,
    verified: false,
    compatibility: ["Codex", "OpenAI Agents"],
    installCommand: "npx skill add data-contracts"
  }
];

export const categories: SkillCategory[] = [
  "Automation",
  "Design",
  "Security",
  "Data",
  "Developer Tools"
];
