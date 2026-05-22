import { describe, expect, it } from "vitest";
import { FEATURED_SKILL_IDS, resolveFeaturedSkills } from "./featuredSkills";
import { skills } from "../data/skills";

describe("featured skills config", () => {
  it("keeps the curated homepage set between four and six skills", () => {
    expect(FEATURED_SKILL_IDS.length).toBeGreaterThanOrEqual(4);
    expect(FEATURED_SKILL_IDS.length).toBeLessThanOrEqual(6);
  });

  it("points every featured id at a real skill", () => {
    expect(resolveFeaturedSkills(skills).map((skill) => skill.id)).toEqual([...FEATURED_SKILL_IDS]);
  });

  it("does not include duplicate featured skills", () => {
    expect(new Set(FEATURED_SKILL_IDS).size).toBe(FEATURED_SKILL_IDS.length);
  });
});
