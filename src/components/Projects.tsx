import { useMemo, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectFilter } from '@/components/ProjectFilter'
import { ProjectModal } from '@/components/ProjectModal'
import { GitHubRepos } from '@/components/GitHubRepos'
import { getProjects, type Project } from '@/data/projects'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

export function Projects() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const projects = getProjects(lang)
  const [category, setCategory] = useState<string>('All')
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const selected: Project | null = projects.find((p) => p.slug === selectedSlug) ?? null

  const filtered = useMemo(() => {
    const list =
      category === 'All' ? projects : projects.filter((p) => p.categories.includes(category as never))
    // featured projects surface first, preserving the Business → AI progression otherwise
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [category, projects])

  return (
    <Section
      id="projects"
      index="03"
      eyebrow={t.projects.eyebrow}
      title={t.projects.title}
      description={t.projects.description}
      descriptionClassName="max-w-none"
    >
      <ProjectFilter active={category} onChange={setCategory} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} onOpen={() => setSelectedSlug(project.slug)} />
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelectedSlug(null)} />

      {/* GitHub repo preview temporarily disabled per design request */}
      {false && <GitHubRepos />}
    </Section>
  )
}
