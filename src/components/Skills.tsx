import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { skillGroups } from '@/data/skills'

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="Capabilities organized by domain, not a wall of logos."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.domain}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="hover-lift rounded-sm border border-ink/10 p-5 dark:border-paper/10"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-base font-medium text-ink dark:text-paper">{group.domain}</h3>
              <span className="font-mono text-[10px] uppercase tracking-wide text-slateline">{group.code}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm bg-ink/5 px-2.5 py-1 text-xs text-ink/70 dark:bg-paper/10 dark:text-paper/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
