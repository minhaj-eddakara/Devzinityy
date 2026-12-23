import { useState } from 'react';
import { FolderOpen, Info, RotateCcw } from 'lucide-react';
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { Button } from '../components/Button';
import {
  PageTransition,
  Reveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <PageMeta
        title="Portfolio — DEVZINITY | Concept Showcase & Demo Projects"
        description="Browse DEVZINITY's demo and concept projects across web development, UI/UX design, e-commerce, and web applications."
      />

      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-24">
        <div
          className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_20%,transparent_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-[#7B35FF]/14 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Portfolio"
            title="Concept & Demo"
            highlight="Showcase."
            description="Filter our concept directions by discipline. Click any project card to review the design challenge, approach, highlights, and technical stack."
          />

          {/* Clear honest disclaimer */}
          <Reveal delay={0.08} className="mt-8">
            <div className="flex max-w-3xl items-start gap-3 rounded-2xl border border-[#168BFF]/25 bg-[#168BFF]/[0.06] p-4 text-xs leading-relaxed text-[#C9D6F2]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#168BFF]" aria-hidden="true" />
              <span>
                All entries below are <strong>demo/concept projects</strong> created to showcase
                DEVZINITY&apos;s visual language and frontend structure until live client
                projects are added.
              </span>
            </div>
          </Reveal>

          {/* Filters — smooth horizontal swipe strip on mobile */}
          <Reveal delay={0.12} className="mt-8 sm:mt-10">
            <div className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {projectCategories.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all active:scale-95 ${
                      active
                        ? 'bg-gradient-to-r from-[#168BFF] to-[#7B35FF] text-[#F5F5FA] shadow-[0_8px_24px_-8px_rgba(22,139,255,0.6)]'
                        : 'border border-[#F5F5FA]/10 bg-[#101426]/70 text-[#969BAE] hover:border-[#168BFF]/40 hover:text-[#F5F5FA]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? 'bg-[#080A12]/30 text-[#F5F5FA]' : 'bg-[#080A12]/60 text-[#969BAE]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Grid or Polished Empty State */}
          {filteredProjects.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.05}>
                  <ProjectCard project={project} onSelect={setSelectedProject} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="surface-card mt-12 flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F5F5FA]/10 bg-[#101426]">
                <FolderOpen className="h-6 w-6 text-[#969BAE]" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-semibold text-[#F5F5FA]">
                No projects match this filter yet
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#969BAE]">
                Try resetting the category filter to view all available DEVZINITY concept
                projects.
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="mt-6"
                onClick={() => setActiveCategory('All')}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show All Projects</span>
              </Button>
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </PageTransition>
  );
}
