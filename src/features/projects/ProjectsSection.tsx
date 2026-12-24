import { useMemo, useState } from "react";
import { ProjectCard } from "../../components/ui/ProjectCard";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { PROJECT_CATEGORIES, PROJECTS } from "../../data/portfolio";
import { useLanguage } from "../../hooks/useLanguage";
import type { ProjectCategory } from "../../types/portfolio";

export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <SectionContainer id="work" className="bg-surface text-center">
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow={t.work.eyebrow} title={t.work.title} />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label={t.work.eyebrow}
          className="flex justify-center flex-wrap gap-2.5 sm:gap-3 mb-12"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-abel uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-accent text-white shadow-md"
                    : "bg-surface-elevated text-secondary border border-subtle hover:text-primary hover:border-accent/50"
                }`}
              >
                {t.work.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              categoryLabel={t.work.categories[project.category]}
              description={t.work.projects[project.id]?.description ?? ""}
              viewLabel={t.work.viewOnGithub}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
