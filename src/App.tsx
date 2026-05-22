import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star
} from "lucide-react";
import { categories, skills, type Skill, type SkillCategory } from "./data/skills";
import { resolveFeaturedSkills } from "./config/featuredSkills";

const featuredSkills = resolveFeaturedSkills(skills);

function formatInstalls(installs: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(installs);
}

function skillMatchesQuery(skill: Skill, query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return [
    skill.name,
    skill.publisher,
    skill.category,
    skill.summary,
    ...skill.tags,
    ...skill.compatibility
  ].some((value) => value.toLowerCase().includes(normalizedQuery));
}

function SkillMeta({ skill }: { skill: Skill }) {
  return (
    <div className="skill-meta" aria-label={`${skill.name} marketplace metrics`}>
      <span>
        <Download size={15} aria-hidden="true" />
        {formatInstalls(skill.installs)}
      </span>
      <span>
        <Star size={15} aria-hidden="true" />
        {skill.rating.toFixed(1)}
      </span>
      {skill.verified ? (
        <span>
          <ShieldCheck size={15} aria-hidden="true" />
          Verified
        </span>
      ) : null}
    </div>
  );
}

function SkillCard({ skill, featured = false }: { skill: Skill; featured?: boolean }) {
  return (
    <article className={featured ? "skill-card featured-card" : "skill-card"}>
      <div className="card-topline">
        <span className="category-chip">{skill.category}</span>
        {featured ? (
          <span className="featured-chip">
            <Sparkles size={14} aria-hidden="true" />
            Featured
          </span>
        ) : null}
      </div>
      <div>
        <h3>{skill.name}</h3>
        <p className="publisher">{skill.publisher}</p>
      </div>
      <p className="summary">{skill.summary}</p>
      <div className="tag-row">
        {skill.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <code className="install-command">{skill.installCommand}</code>
      <SkillMeta skill={skill} />
    </article>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | "All">("All");

  const browseSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
      return matchesCategory && skillMatchesQuery(skill, query);
    });
  }, [query, selectedCategory]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Agent Skills Marketplace</p>
          <h1>Discover installable skills for agent workflows</h1>
        </div>
        <div className="topbar-actions" aria-label="Marketplace status">
          <span>
            <CheckCircle2 size={16} aria-hidden="true" />
            {skills.filter((skill) => skill.verified).length} verified
          </span>
          <span>{skills.length} listed</span>
        </div>
      </header>

      <section className="featured-section" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated</p>
            <h2 id="featured-heading">Featured skills</h2>
          </div>
          <p>Manually selected skills surfaced above the full browse list.</p>
        </div>
        <div className="featured-grid">
          {featuredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} featured />
          ))}
        </div>
      </section>

      <section className="browse-section" aria-labelledby="browse-heading">
        <div className="section-heading browse-heading">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 id="browse-heading">All skills</h2>
          </div>
          <div className="search-control">
            <Search size={18} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills, tags, publishers"
              aria-label="Search skills"
            />
          </div>
        </div>

        <div className="category-row" aria-label="Filter skills by category">
          <button
            type="button"
            className={selectedCategory === "All" ? "active" : ""}
            aria-pressed={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? "active" : ""}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="browse-grid">
          {browseSkills.length > 0 ? (
            browseSkills.map((skill) => <SkillCard key={skill.id} skill={skill} />)
          ) : (
            <div className="empty-state">
              <h3>No matching skills</h3>
              <p>Try another search or clear the current category filter.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
