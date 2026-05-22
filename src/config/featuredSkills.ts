import { skills, type Skill } from "../data/skills";

export const FEATURED_SKILL_IDS = [
  "browser-automation",
  "figma-bridge",
  "security-auditor",
  "workflow-orchestrator",
  "mcp-gateway"
] as const;

export function resolveFeaturedSkills(allSkills: Skill[] = skills): Skill[] {
  const byId = new Map(allSkills.map((skill) => [skill.id, skill]));

  return FEATURED_SKILL_IDS.map((id) => byId.get(id)).filter((skill): skill is Skill => Boolean(skill));
}
