import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { getExperience } from '@/data/experience'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

const domainColor: Record<string, string> = {
  Finance: 'text-ledger dark:text-ledger-light border-ledger/40',
  HR: 'text-seal dark:text-seal-light border-seal/40',
  Technology: 'text-slateline border-slateline/40',
  Education: 'text-slateline border-slateline/40',
}

export function Experience() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const experience = getExperience(lang)

  return (
    <Section
      id="experience"
      index="02"
      eyebrow={t.experience.eyebrow}
      title={t.experience.title}
    >
      <div className="relative border-l border-ink/10 pl-5 dark:border-paper/10 sm:pl-8 md:pl-10">
        {experience.map((entry, i) => (
          <motion.article
            key={entry.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative pb-12 last:pb-0"
          >
            <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ledger bg-paper dark:border-ledger-light dark:bg-navy sm:-left-[41px] md:-left-[49px]" />
            <div className="mb-1 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wide">
              <span className="text-slateline">{entry.period}</span>
              <span className={`rounded-sm border px-1.5 py-0.5 ${domainColor[entry.domain]}`}>{t.experience.domains[entry.domain]}</span>
            </div>
            <h3 className="font-display text-xl font-medium text-ink dark:text-paper">{entry.title}</h3>
            <p className="mt-0.5 text-sm text-ink/60 dark:text-paper/60">
              {entry.organization} — {entry.location}
            </p>
            <ul className="mt-3 space-y-1.5">
              {entry.points.map((point, idx) => (
                <li key={idx} className="flex gap-2 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ledger dark:bg-ledger-light" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
