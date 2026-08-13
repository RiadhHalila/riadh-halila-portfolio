import { useMemo, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectFilter } from '@/components/ProjectFilter'
import { ProjectModal } from '@/components/ProjectModal'
import { GitHubRepos } from '@/components/GitHubRepos'
import { projects, type Project } from '@/data/projects'

export function Projects() {
  const [category, setCategory] = useState<string>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered = useMemo(() => {
    const list =
      category === 'All' ? projects : projects.filter((p) => p.categories.includes(category as never))
    // featured projects surface first, preserving the Business → AI progression otherwise
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured))
  }, [category])

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured Projects"
      title="From real business operations to AI-driven automation."
      description="Each project traces the same line: business and finance knowledge, applied through automation, data and AI."
      descriptionClassName="max-w-none"
    >
      <ProjectFilter active={category} onChange={setCategory} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} onOpen={() => setSelected(project)} />
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />

      {/* GitHub repo preview temporarily disabled per design request */}
      {false && <GitHubRepos />}
    </Section>
  )
}
