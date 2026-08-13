import { GraduationCap } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { education } from '@/data/education'

export function Education() {
  return (
    <Section id="education" index="06" eyebrow="Education" title="Academic grounding across finance, business and IT.">
      <div className="divide-y divide-ink/10 dark:divide-paper/10">
        {education.map((entry, i) => (
          <div key={i} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <GraduationCap size={18} className="mt-0.5 flex-shrink-0 text-ledger dark:text-ledger-light" />
              <div>
                <h3 className="font-display text-base font-medium leading-snug text-ink dark:text-paper">
                  {entry.degree} — {entry.field}
                </h3>
                <p className="mt-0.5 text-sm text-ink/60 dark:text-paper/60">{entry.institution}</p>
                {entry.note && (
                  <p className="mt-1.5 inline-block rounded-sm bg-ledger/10 px-2 py-1 font-mono text-[11px] text-ledger dark:bg-ledger-light/10 dark:text-ledger-light">
                    {entry.note}
                  </p>
                )}
              </div>
            </div>
            <span className="flex-shrink-0 font-mono text-xs text-slateline sm:pl-4 sm:pt-0.5">{entry.period}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
