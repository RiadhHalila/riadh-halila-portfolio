import { useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'
import { requestCvMessage } from '@/lib/contactPrefill'
import { openMailtoWithFallback } from '@/lib/mailto'
import { getProfile } from '@/data/profile'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang } = useLanguage()
  const t = useUi(lang)
  const profile = getProfile(lang)

  const NAV_ITEMS = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'education', label: t.nav.education },
    { id: 'certifications', label: t.nav.certifications },
    { id: 'contact', label: t.nav.contact },
  ]

  const active = useActiveSection(NAV_ITEMS.map((i) => i.id))

  const handleNavigate = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleRequestCv = () => {
    openMailtoWithFallback(
      { to: profile.email, subject: t.contact.cvEmailSubject, body: t.contact.cvPrefillMessage },
      () => {
        requestCvMessage(t.contact.cvPrefillMessage)
        handleNavigate('contact')
      },
    )
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md dark:border-paper/10 dark:bg-navy/85">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6 md:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavigate('home')
          }}
          className="whitespace-nowrap font-display text-lg font-medium tracking-tight text-ink dark:text-paper"
        >
          Riadh Halila
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.navbar.primary}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`relative whitespace-nowrap rounded-sm px-3 py-2 font-mono text-[13px] uppercase tracking-wide transition-colors hover:bg-ledger/10 hover:text-ledger dark:hover:bg-ledger-light/10 dark:hover:text-ledger-light ${
                active === item.id
                  ? 'text-ledger dark:text-ledger-light'
                  : 'text-ink/60 dark:text-paper/60'
              }`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
              {active === item.id && (
                <span className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-ledger dark:bg-ledger-light" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label={t.navbar.langLabel}
            className="inline-flex w-9 flex-shrink-0 items-center justify-center rounded-sm py-2 font-mono text-[13px] uppercase tracking-wide text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink dark:text-paper/70 dark:hover:bg-paper/10 dark:hover:text-paper"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.navbar.switchToLight : t.navbar.switchToDark}
            className="rounded-sm p-2 text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink dark:text-paper/70 dark:hover:bg-paper/10 dark:hover:text-paper"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={handleRequestCv}
            className="hidden w-[120px] flex-shrink-0 justify-center whitespace-nowrap rounded-sm border border-ink/15 px-4 py-2 font-mono text-[13px] uppercase tracking-wide text-ink hover:border-ledger hover:text-ledger dark:border-paper/20 dark:text-paper dark:hover:border-ledger-light dark:hover:text-ledger-light sm:inline-flex"
          >
            {t.navbar.resume}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.navbar.closeMenu : t.navbar.openMenu}
            aria-expanded={open}
            className="rounded-sm p-2 text-ink/70 hover:bg-ink/5 dark:text-paper/70 dark:hover:bg-paper/10 lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label={t.navbar.mobile}
          className="border-t border-ink/10 bg-paper px-6 py-4 dark:border-paper/10 dark:bg-navy lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full rounded-sm px-3 py-2.5 text-left font-mono text-sm uppercase tracking-wide transition-colors ${
                    active === item.id
                      ? 'bg-ledger/10 text-ledger dark:text-ledger-light'
                      : 'text-ink/70 dark:text-paper/70 hover:bg-ledger/10 dark:hover:bg-ledger-light/10 hover:text-ledger dark:hover:text-ledger-light'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-1 sm:hidden">
              <button
                onClick={handleRequestCv}
                className="block w-full rounded-sm border border-ink/15 px-3 py-2.5 text-center font-mono text-sm uppercase tracking-wide text-ink hover:border-ledger hover:text-ledger dark:border-paper/20 dark:text-paper dark:hover:border-ledger-light dark:hover:text-ledger-light"
              >
                {t.navbar.resume}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
