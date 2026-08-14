import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react'
import { getAchievements } from '@/data/achievements'
import { getGalleryPhotos } from '@/data/gallery'
import { useLanguage } from '@/i18n/LanguageContext'
import { useUi } from '@/i18n/ui'

interface Photo {
  src: string
  caption: string
}

export function Gallery() {
  const { lang } = useLanguage()
  const t = useUi(lang)
  const achievements = getAchievements(lang)
  const galleryPhotos = getGalleryPhotos(lang)

  const allPhotos: Photo[] = useMemo(
    () => [
      ...achievements.filter((a) => a.image).map((a) => ({ src: a.image!, caption: a.title })),
      ...galleryPhotos,
    ],
    [achievements, galleryPhotos],
  )

  const [broken, setBroken] = useState<Set<string>>(new Set())
  const visible = allPhotos.filter((p) => !broken.has(p.src))
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const markBroken = (src: string) => setBroken((prev) => new Set(prev).add(src))

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null)
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? null : (i + 1) % visible.length))
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length))
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex, visible.length])

  if (visible.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center gap-2 rounded-sm border border-dashed border-ink/15 py-10 text-center dark:border-paper/15">
        <ImagePlus size={22} className="text-ink/30 dark:text-paper/30" />
        <p className="font-mono text-xs uppercase tracking-wide text-ink/40 dark:text-paper/40">
          {t.gallery.empty}
        </p>
      </div>
    )
  }

  return (
    <div className="mt-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {visible.map((photo, i) => (
          <button
            key={photo.src}
            onClick={() => setOpenIndex(i)}
            className="hover-lift group relative aspect-square overflow-hidden rounded-sm border border-ink/10 dark:border-paper/10"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              onError={() => markBroken(photo.src)}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-navy/80 p-2 transition-transform duration-300 group-hover:translate-y-0">
              <p className="line-clamp-2 text-[11px] leading-snug text-paper">{photo.caption}</p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && visible[openIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm"
            onClick={() => setOpenIndex(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setOpenIndex(null)}
              aria-label={t.gallery.close}
              className="absolute right-5 top-5 rounded-sm p-2 text-paper/70 hover:bg-paper/10 hover:text-paper"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setOpenIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length))
              }}
              aria-label={t.gallery.previous}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-sm p-2 text-paper/70 hover:bg-paper/10 hover:text-paper sm:left-6"
            >
              <ChevronLeft size={26} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setOpenIndex((i) => (i === null ? null : (i + 1) % visible.length))
              }}
              aria-label={t.gallery.next}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm p-2 text-paper/70 hover:bg-paper/10 hover:text-paper sm:right-6"
            >
              <ChevronRight size={26} />
            </button>

            <motion.div
              key={visible[openIndex].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl"
            >
              <img
                src={visible[openIndex].src}
                alt={visible[openIndex].caption}
                className="max-h-[75vh] w-full rounded-sm object-contain"
              />
              <p className="mt-3 text-center text-sm text-paper/80">{visible[openIndex].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
