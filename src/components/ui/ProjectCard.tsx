import type { ProjectItem } from "../../types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  categoryLabel: string;
  description: string;
  viewLabel: string;
}

export function ProjectCard({
  project,
  categoryLabel,
  description,
  viewLabel,
}: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl overflow-hidden bg-surface-card border border-subtle hover:border-accent/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 animate-fade-in">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-surface-elevated"
        aria-label={`${project.title} — ${viewLabel}`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Category pill */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-abel uppercase tracking-wider bg-black/70 text-white backdrop-blur-sm">
          {categoryLabel}
        </span>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white">
          <i className="bx bxl-github text-2xl" aria-hidden="true" />
          <span className="text-xs font-abel uppercase tracking-[0.2em]">
            {viewLabel}
          </span>
          <i className="bx bx-link-external text-base" aria-hidden="true" />
        </div>
      </a>

      <div className="flex flex-col flex-1 p-5 text-left">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-lg font-roboto font-medium text-primary group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-accent transition-colors"
            aria-label={`GitHub ${project.title}`}
          >
            <i className="bx bxl-github text-xl" aria-hidden="true" />
          </a>
        </div>

        <p className="text-sm font-abel text-secondary leading-relaxed mb-4 flex-1">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-[11px] font-abel uppercase tracking-wider rounded-md bg-surface-elevated text-secondary border border-subtle"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
