import { GraduationCap, BadgeCheck, ExternalLink } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { getEducation } from '@/data/education'
import { getProfile } from '@/data/profile'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'
import { requestCvMessage } from '@/lib/contactPrefill'
import { openMailtoWithFallback } from '@/lib/mailto'

const CREDLY_BADGE_URL = 'https://www.credly.com/badges/016dd08a-7187-4fec-83ec-c0a4b4ffc5b4'

export function Education() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const education = getEducation(lang)
  const profile = getProfile(lang)

  const handleRequestReport = () => {
    openMailtoWithFallback(
      { to: profile.email, subject: t.education.reportEmailSubject, body: t.education.reportPrefillMessage },
      () => {
        requestCvMessage(t.education.reportPrefillMessage)
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      },
    )
  }

  return (
    <Section id="education" index="05" eyebrow={t.education.eyebrow} title={t.education.title}>
      <div className="mb-8 flex flex-col items-start gap-4 rounded-sm border border-ink/10 bg-ink/[0.015] p-4 dark:border-paper/10 dark:bg-paper/[0.02] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/images/gallery/verified-international-academic-qualifications.1.png"
            alt={t.education.wesBadgeAlt}
            className="h-20 w-auto flex-shrink-0 drop-shadow-sm sm:h-24"
          />
          <div>
            <p className="text-sm leading-snug text-ink/70 dark:text-paper/70 text-justify text-justify-last-left">{t.education.wesText}</p>
            <a
              href={CREDLY_BADGE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wide text-ledger hover:text-ledger-dark dark:text-ledger-light"
            >
              {t.education.verifyOnCredly} <ExternalLink size={12} />
            </a>
          </div>
        </div>
        <button
          onClick={handleRequestReport}
          className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-sm border border-ink/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-ink hover:border-ledger hover:text-ledger dark:border-paper/20 dark:text-paper dark:hover:border-ledger-light dark:hover:text-ledger-light"
        >
          {t.education.requestReport}
        </button>
      </div>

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
                {entry.equivalency && (
                  <p className="mt-1.5 inline-flex items-center gap-1 rounded-sm bg-ledger/10 px-2 py-1 font-mono text-[11px] text-ledger dark:bg-ledger-light/10 dark:text-ledger-light">
                    <BadgeCheck size={12} className="flex-shrink-0" />
                    {t.education.equivalencyLabel}: {entry.equivalency}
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
