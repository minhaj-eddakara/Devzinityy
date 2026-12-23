import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ButtonLink } from './Button';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#04060B]/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 40, scale: 0.98 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-[#F5F5FA]/12 bg-[#0D1120] shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
          >
            {/* Mobile drag handle indicator */}
            <div className="flex justify-center pb-2 pt-2.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#F5F5FA]/20" />
            </div>

            {/* Header visual */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#F5F5FA]/[0.08] sm:aspect-[21/9]">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ProjectVisual projectId={project.id} />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="glass-panel absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#F5F5FA] transition hover:border-[#168BFF]/60"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="glass-panel absolute bottom-4 left-5 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5F5FA]">
                {project.statusLabel} · Demo Only
              </span>
            </div>

            <div className="p-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:p-9">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-semibold uppercase tracking-[0.2em] text-[#168BFF]">
                  {project.category}
                </span>
                <span className="text-[#969BAE]">•</span>
                <span className="text-[#969BAE]">{project.year}</span>
              </div>

              <h2
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold text-[#F5F5FA]"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#969BAE]">
                {project.overview}
              </p>

              {/* Notice confirming demo/concept status */}
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#168BFF]/25 bg-[#168BFF]/[0.07] p-4 text-xs leading-relaxed text-[#C9D6F2]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#168BFF]" aria-hidden="true" />
                <span>
                  This is an internal <strong>demo/concept project</strong> created to illustrate
                  DEVZINITY&apos;s visual direction and frontend architecture — not a commissioned
                  client case study.
                </span>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#F5F5FA]/[0.07] bg-[#101426]/65 p-5">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#F5F5FA]">
                    Design Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#969BAE]">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#F5F5FA]/[0.07] bg-[#101426]/65 p-5">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#F5F5FA]">
                    Our Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#969BAE]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5FA]">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#969BAE]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#168BFF]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#F5F5FA]/10 bg-[#101426] px-3 py-1 text-xs font-medium text-[#F5F5FA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#F5F5FA]/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] cursor-pointer rounded-full text-sm font-medium text-[#969BAE] transition hover:text-[#F5F5FA]"
                >
                  Back to Portfolio
                </button>
                <ButtonLink to="/contact" size="md" onClick={onClose} className="min-h-[48px] w-full sm:w-auto">
                  <span>Start a Similar Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
