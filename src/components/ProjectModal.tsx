import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, ExternalLink, ArrowRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const closeRef = useRef<HTMLButtonElement>(null)
  const workflow = project?.workflow ?? []

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-navy/50 p-4 backdrop-blur-sm md:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="my-6 w-full max-w-2xl rounded-sm border border-ink/10 bg-paper p-7 dark:border-paper/10 dark:bg-navy-soft md:p-10"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {project.categories.map((c) => (
                    <span
                      key={c}
                      className="rounded-sm bg-ink/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink/60 dark:bg-paper/10 dark:text-paper/60"
                    >
                      {t.projects.categories[c] ?? c}
                    </span>
                  ))}
                </div>
                <h3 id="project-modal-title" className="font-display text-2xl font-medium text-ink dark:text-paper md:text-3xl">
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                aria-label={t.projectModal.close}
                className="rounded-sm p-1.5 text-ink/50 hover:bg-ink/5 hover:text-ink dark:text-paper/50 dark:hover:bg-paper/10 dark:hover:text-paper"
              >
                <X size={20} />
              </button>
            </div>

            <dl className="space-y-5">
              <div>
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.problem}
                </dt>
                <dd className="text-sm leading-relaxed text-ink/75 dark:text-paper/75 text-justify text-justify-last-left">{project.problem}</dd>
              </div>
              <div>
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.objective}
                </dt>
                <dd className="text-sm leading-relaxed text-ink/75 dark:text-paper/75 text-justify text-justify-last-left">{project.objective}</dd>
              </div>
              <div>
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.solution}
                </dt>
                <dd className="text-sm leading-relaxed text-ink/75 dark:text-paper/75 text-justify text-justify-last-left">{project.solution}</dd>
              </div>
              <div>
                <dt className="mb-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.contribution}
                </dt>
                <dd className="text-sm leading-relaxed text-ink/75 dark:text-paper/75 text-justify text-justify-last-left">{project.contribution}</dd>
              </div>
            </dl>

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-7">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.screenshots}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {project.gallery.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${project.title} screenshot`}
                      className="aspect-video w-full rounded-sm border border-ink/10 object-cover dark:border-paper/10"
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>
            )}

            {project.workflow && (
              <div className="mt-7">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-ledger dark:text-ledger-light">
                  {t.projectModal.workflow}
                </p>
                <div className="overflow-x-auto rounded-sm border border-ink/10 bg-ink/[0.02] p-4 dark:border-paper/10 dark:bg-paper/[0.03]">
                  <div className="inline-flex items-center gap-2 min-w-max">
                    {workflow.map((step, i) => (
                      <div key={step.label} className="flex items-center gap-2 whitespace-nowrap">
                        <span className="rounded-sm border border-ink/15 bg-paper px-2.5 py-1.5 font-mono text-xs text-ink/80 dark:border-paper/15 dark:bg-navy dark:text-paper/80">
                          {step.label}
                        </span>
                        {i < workflow.length - 1 && (
                          <ArrowRight size={13} className="text-slateline" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {project.results.length > 0 && (
              <div className="mt-7 grid gap-3 border-t border-ink/10 pt-6 dark:border-paper/10 sm:grid-cols-2">
                {project.results.map((r) => (
                  <div key={r.label}>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink/60 dark:text-paper/60">{r.label}</p>
                    <p className="mt-1 text-sm font-medium text-ink dark:text-paper">{r.value}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-1.5 border-t border-ink/10 pt-6 dark:border-paper/10">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-sm border border-ink/10 px-2.5 py-1 font-mono text-[11px] text-ink/60 dark:border-paper/10 dark:text-paper/60"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-4 py-2 text-sm text-ink hover:border-ledger hover:text-ledger dark:border-paper/20 dark:text-paper dark:hover:border-ledger-light dark:hover:text-ledger-light"
                >
                  <Github size={16} /> {t.projectModal.repository}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-ink/15 px-4 py-2 text-sm text-ink/40 dark:border-paper/15 dark:text-paper/40">
                  <Github size={16} /> {t.projectModal.repositoryComingSoon}
                </span>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-ledger px-4 py-2 text-sm text-paper hover:bg-ledger-dark dark:bg-ledger-light dark:text-navy"
                >
                  <ExternalLink size={16} /> {t.projectModal.liveDemo}
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
