import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Visual thumbnail */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#F5F5FA]/[0.06] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#168BFF]"
        aria-label={`View ${project.title} project details`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ProjectVisual projectId={project.id} />
        )}

        {/* Concept label pill */}
        <span className="glass-panel absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F5FA]">
          {project.statusLabel}
        </span>
      </button>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#168BFF]">
            {project.category}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold text-[#F5F5FA]">
          {project.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#969BAE]">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#F5F5FA]/[0.08] bg-[#080A12]/70 px-2.5 py-1 text-[11px] text-[#969BAE]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 border-t border-[#F5F5FA]/[0.06] pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#F5F5FA] transition-colors hover:text-[#168BFF]"
          >
            <span>View Project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
