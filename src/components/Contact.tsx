import { useEffect, useState } from 'react'
import { Mail, Linkedin, Github, MapPin, Phone } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { getProfile } from '@/data/profile'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'
import { onCvMessageRequest } from '@/lib/contactPrefill'

type FormErrors = Partial<Record<'name' | 'email' | 'message', string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const profile = getProfile(lang)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FormErrors>({})
  const [message, setMessage] = useState('')

  useEffect(() => onCvMessageRequest(setMessage), [])

  const validate = (form: HTMLFormElement): FormErrors => {
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    const nextErrors: FormErrors = {}
    if (!name) nextErrors.name = t.contact.errors.name
    if (!email) nextErrors.email = t.contact.errors.email
    else if (!emailPattern.test(email)) nextErrors.email = t.contact.errors.emailInvalid
    if (!message) nextErrors.message = t.contact.errors.message
    return nextErrors
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const data = new FormData(form)
    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') ?? '').trim(),
          email: String(data.get('email') ?? '').trim(),
          message: String(data.get('message') ?? '').trim(),
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      form.reset()
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-sm border bg-transparent px-3 py-2.5 text-sm text-ink outline-none dark:text-paper ${
      hasError
        ? 'border-red-500/70 focus:border-red-500 dark:border-red-400/70 dark:focus:border-red-400'
        : 'border-ink/15 focus:border-ledger dark:border-paper/15 dark:focus:border-ledger-light'
    }`

  return (
    <Section id="contact" index="07" eyebrow={t.contact.eyebrow} title={t.contact.title} className="!pb-8 md:!pb-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:justify-start">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-2 text-sm text-ink/75 transition-colors hover:border-ledger hover:text-ledger dark:border-paper/15 dark:text-paper/75 dark:hover:border-ledger-light dark:hover:text-ledger-light"
          >
            <Mail size={15} className="flex-shrink-0" /> {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-2 text-sm text-ink/75 transition-colors hover:border-ledger hover:text-ledger dark:border-paper/15 dark:text-paper/75 dark:hover:border-ledger-light dark:hover:text-ledger-light"
          >
            <Phone size={15} className="flex-shrink-0" /> {profile.phone}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-2 text-sm text-ink/75 transition-colors hover:border-ledger hover:text-ledger dark:border-paper/15 dark:text-paper/75 dark:hover:border-ledger-light dark:hover:text-ledger-light"
          >
            <Linkedin size={15} className="flex-shrink-0" /> {t.contact.linkedin}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-2 text-sm text-ink/75 transition-colors hover:border-ledger hover:text-ledger dark:border-paper/15 dark:text-paper/75 dark:hover:border-ledger-light dark:hover:text-ledger-light"
          >
            <Github size={15} className="flex-shrink-0" /> {t.contact.github}
          </a>
          <span className="inline-flex items-center gap-2 rounded-sm border border-ink/10 px-3 py-2 text-sm text-ink/50 dark:border-paper/10 dark:text-paper/50">
            <MapPin size={15} className="flex-shrink-0" /> {profile.location}
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
              {t.contact.name}
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
              {t.contact.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={fieldClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
            {t.contact.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={fieldClass(Boolean(errors.message))}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {errors.message}
            </p>
          )}
        </div>
        <Button type="submit" disabled={status === 'sending'} className="disabled:cursor-not-allowed disabled:opacity-60">
          {status === 'sent' ? t.contact.messageSent : status === 'sending' ? t.contact.sending : t.contact.sendMessage}
        </Button>
        {status === 'sent' && (
          <p className="max-w-md text-sm text-ledger dark:text-ledger-light text-justify text-justify-last-left">{t.contact.sentNote}</p>
        )}
        {status === 'error' && (
          <p className="max-w-md text-sm text-red-600 dark:text-red-400 text-justify text-justify-last-left">{t.contact.errorNote}</p>
        )}
        </form>
      </div>
    </Section>
  )
}
