import { useState } from 'react'
import type { ReactNode } from 'react'
import { Award, Trophy, Users, X, Maximize2 } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { getCertifications } from '@/data/certifications'
import { getAchievements } from '@/data/achievements'
import { Gallery } from '@/components/Gallery'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

function CertThumb() {
  return (
    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm bg-seal/10 text-seal">
      <Award size={18} />
    </div>
  )
}

function AchievementThumb({ icon }: { icon: ReactNode }) {
  return (
    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm bg-ledger/10 text-ledger dark:text-ledger-light">
      {icon}
    </div>
  )
}

export function Certifications() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const certifications = getCertifications(lang)
  const achievements = getAchievements(lang)
  const [lightbox, setLightbox] = useState<{ title: string; src: string } | null>(null)

  return (
    <Section
      id="certifications"
      index="06"
      eyebrow={t.certifications.eyebrow}
      title={t.certifications.title}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <div
            key={cert.title}
            role="button"
            aria-label={`Open certificate for ${cert.title}`}
            tabIndex={0}
            onClick={() => cert.image && setLightbox({ title: cert.title, src: cert.image })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                cert.image && setLightbox({ title: cert.title, src: cert.image })
              }
            }}
            className="group hover-lift flex cursor-pointer items-start gap-4 rounded-sm border border-ink/10 bg-paper/70 p-5 transition-colors duration-300 hover:border-ledger/40 hover:bg-ledger/5 dark:border-paper/10 dark:bg-navy/70 dark:hover:border-ledger-light/40 dark:hover:bg-ledger-light/10"
          >
            <CertThumb />
            <div className="min-w-0">
              <h3 className="font-display text-base font-medium text-ink dark:text-paper">
                {cert.title}
              </h3>
              <p className="mt-0.5 text-sm text-ink/60 dark:text-paper/60 text-justify text-justify-last-left">
                {cert.issuer} · {cert.date}
              </p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-1 inline-block font-mono text-xs uppercase tracking-wide text-ledger hover:text-ledger-dark dark:text-ledger-light"
                >
                  {t.certifications.viewCredential}
                </a>
              )}
              {!cert.image && (
                <p className="mt-1 text-xs text-ink/40 dark:text-paper/40">{t.certifications.imageUnavailable}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 rounded-sm border border-paper/10 bg-navy/80 p-2 text-paper hover:bg-paper/10 hover:text-paper"
          >
            <X size={22} />
          </button>
          <div className="max-w-3xl overflow-hidden rounded-sm bg-paper p-4 shadow-2xl dark:bg-navy" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[75vh] w-full rounded-sm object-contain"
            />
            <p className="mt-3 text-center text-sm text-ink/70 dark:text-paper/70">{lightbox.title}</p>
          </div>
        </div>
      )}

      <div className="mt-14 border-t border-ink/10 pt-10 dark:border-paper/10">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slateline">
          {t.certifications.achievementsHeading}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {achievements.map((a) => (
            <div
              key={a.id}
              role={a.detailImage ? 'button' : undefined}
              aria-label={a.detailImage ? `Open photo for ${a.title}` : undefined}
              tabIndex={a.detailImage ? 0 : undefined}
              onClick={() => a.detailImage && setLightbox({ title: a.title, src: a.detailImage })}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && a.detailImage) {
                  e.preventDefault()
                  setLightbox({ title: a.title, src: a.detailImage })
                }
              }}
              className={`group relative hover-lift flex items-start gap-4 rounded-sm border border-ink/10 bg-paper/70 p-5 transition-colors duration-300 hover:border-ledger/40 hover:bg-ledger/5 dark:border-paper/10 dark:bg-navy/70 dark:hover:border-ledger-light/40 dark:hover:bg-ledger-light/10 ${
                a.detailImage ? 'cursor-pointer' : ''
              }`}
            >
              <AchievementThumb icon={a.id === 'hackathon' ? <Trophy size={18} /> : <Users size={18} />} />
              <div className="min-w-0">
                <h3 className="font-display text-base font-medium text-ink dark:text-paper">{a.title}</h3>
                <p className="mt-0.5 text-sm text-ink/60 dark:text-paper/60 text-justify text-justify-last-left">
                  {a.organization} · {a.period}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-paper/70 text-justify text-justify-last-left">{a.description}</p>
              </div>
              {a.detailImage && (
                <span className="absolute right-4 top-4 flex-shrink-0 rounded-sm bg-ink/5 p-1.5 text-ink/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-paper/10 dark:text-paper/50">
                  <Maximize2 size={13} />
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Gallery />
        </div>
      </div>
    </Section>
  )
}
