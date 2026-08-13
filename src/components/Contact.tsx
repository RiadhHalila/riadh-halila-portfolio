import { useState } from 'react'
import { Mail, Linkedin, Github } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { profile } from '@/data/profile'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // NOTE: no backend is wired up yet. Connect this to a form service
    // (Formspree, Resend, a serverless function, etc.) — see README.md.
    setStatus('sent')
  }

  return (
    <Section id="contact" index="07" eyebrow="Contact" title="Let's build something useful.">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 text-sm text-ink/75 hover:text-ledger dark:text-paper/75 dark:hover:text-ledger-light"
          >
            <Mail size={17} /> {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-sm text-ink/75 hover:text-ledger dark:text-paper/75 dark:hover:text-ledger-light"
          >
            <Linkedin size={17} /> LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 text-sm text-ink/75 hover:text-ledger dark:text-paper/75 dark:hover:text-ledger-light"
          >
            <Github size={17} /> GitHub
          </a>
          <p className="pt-2 text-sm text-ink/50 dark:text-paper/50">{profile.location}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-sm border border-ink/15 bg-transparent px-3 py-2.5 text-sm text-ink outline-none focus:border-ledger dark:border-paper/15 dark:text-paper dark:focus:border-ledger-light"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full rounded-sm border border-ink/15 bg-transparent px-3 py-2.5 text-sm text-ink outline-none focus:border-ledger dark:border-paper/15 dark:text-paper dark:focus:border-ledger-light"
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-ink/60 dark:text-paper/60">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full rounded-sm border border-ink/15 bg-transparent px-3 py-2.5 text-sm text-ink outline-none focus:border-ledger dark:border-paper/15 dark:text-paper dark:focus:border-ledger-light"
            />
          </div>
          <Button type="submit">{status === 'sent' ? 'Message sent' : 'Send message'}</Button>
          {status === 'sent' && (
            <p className="text-sm text-ledger dark:text-ledger-light">
              Thanks — this form isn't wired to a backend yet, so please also reach out by email directly.
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}
