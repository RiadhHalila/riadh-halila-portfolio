import { motion } from 'framer-motion'
import { Github, ExternalLink, Star, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

const categoryAccent: Record<string, string> = {
  Finance: 'border-l-ledger',
  Automation: 'border-l-ledger-light',
  'Data & BI': 'border-l-slateline',
  'AI & Machine Learning': 'border-l-seal',
  'Web Development': 'border-l-ink/30 dark:border-l-paper/30',
}

interface ProjectCardProps {
  project: Project
  onOpen: () => void
  index: number
}

export function ProjectCard({ project, onOpen, index }: ProjectCardProps) {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const primaryCategory = project.categories[0]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.06 }}
      className={`hover-lift group flex h-full flex-col rounded-sm border border-l-4 border-ink/10 bg-ink/[0.015] p-6 dark:border-paper/10 dark:bg-paper/[0.02] ${categoryAccent[primaryCategory] ?? ''}`}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {project.categories.map((c) => (
          <span
            key={c}
            className="rounded-sm bg-ink/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink/60 dark:bg-paper/10 dark:text-paper/60"
          >
            {t.projects.categories[c] ?? c}
          </span>
        ))}
        {project.featured && (
          <span className="rounded-sm bg-seal/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-seal">
            {t.projects.featured}
          </span>
        )}
      </div>

      <h3 className="font-display text-xl font-medium text-ink dark:text-paper">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-paper/65">{project.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 4).map((t) => (
          <span key={t} className="font-mono text-[11px] text-ink/45 dark:text-paper/45">
            {t}
            {project.technologies.indexOf(t) < Math.min(3, project.technologies.length - 1) ? ' ·' : ''}
          </span>
        ))}
      </div>

        <div className="mt-auto flex items-center justify-between pt-4">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wide text-ledger transition-colors hover:text-ledger-dark dark:text-ledger-light dark:hover:text-ledger"
        >
          {t.projects.viewDetails} <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <div className="flex items-center gap-3 text-ink/40 dark:text-paper/40">
          {project.githubStars !== null && (
            <span className="inline-flex items-center gap-1 font-mono text-xs">
              <Star size={13} /> {project.githubStars}
            </span>
          )}
          <a
            href={project.repoUrl ?? '#'}
            target={project.repoUrl ? '_blank' : undefined}
            rel={project.repoUrl ? 'noreferrer' : undefined}
            aria-label={project.repoUrl ? t.projects.repository : t.projects.repositoryUnavailable}
            className={`inline-flex items-center ${project.repoUrl ? 'hover:text-ledger dark:hover:text-ledger-light' : 'opacity-40 cursor-not-allowed'}`}
            onClick={(e) => {
              if (!project.repoUrl) e.preventDefault()
            }}
          >
            <Github size={16} />
          </a>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={t.projects.liveDemo} className="hover:text-ledger dark:hover:text-ledger-light">
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}
