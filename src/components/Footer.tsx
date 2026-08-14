import { Github, Linkedin, Mail } from 'lucide-react'
import { getProfile } from '@/data/profile'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

export function Footer() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const profile = getProfile(lang)

  return (
    <footer className="border-t border-ink/10 py-10 dark:border-paper/10">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-base font-medium text-ink dark:text-paper">{profile.name}</p>
          <p className="font-mono text-xs uppercase tracking-wide text-slateline">
            {t.footer.tagline}
          </p>
        </div>
        <div className="flex items-center gap-4 text-ink/50 dark:text-paper/50">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-ledger dark:hover:text-ledger-light">
            <Linkedin size={17} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-ledger dark:hover:text-ledger-light">
            <Github size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-ledger dark:hover:text-ledger-light">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
