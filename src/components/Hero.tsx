import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { getProfile, getStats } from "@/data/profile";
import { LinkButton } from "@/components/ui/Button";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { useLanguage } from "@/i18n/LanguageContext";
import { useUi } from "@/i18n/ui";

export function Hero() {
  const { lang } = useLanguage();
  const t = useUi(lang);
  const profile = getProfile(lang);
  const stats = getStats(lang);

  return (
    <section
      id="home"
      className="ledger-bg relative flex min-h-[86vh] scroll-mt-20 items-center overflow-hidden bg-gradient-to-b from-paper via-paper to-paper pt-16 dark:from-navy dark:via-navy dark:to-navy md:min-h-[92vh]"
    >
      <div className="mx-auto grid w-full max-w-content items-center gap-10 px-6 py-14 md:px-10 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mx-auto mb-5 inline-flex items-center gap-2 rounded-sm border border-ledger/30 bg-ledger/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ledger dark:text-ledger-light"
          >
            {profile.heroKicker}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
            className="max-w-4xl font-display text-3xl font-medium leading-[1.15] text-ink dark:text-paper sm:text-5xl md:text-6xl"
          >
            {profile.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-paper/70 text-justify text-justify-last-left"
          >
            {profile.subTagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.25 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <LinkButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {t.hero.viewProjects} <ArrowDown size={15} />
            </LinkButton>
            <LinkButton href={profile.resumeUrl} variant="secondary" download>
              {t.hero.downloadResume}
            </LinkButton>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={t.hero.linkedinProfile}
              className="rounded-sm p-2.5 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ledger dark:text-paper/60 dark:hover:bg-paper/10 dark:hover:text-ledger-light"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label={t.hero.githubProfile}
              className="rounded-sm p-2.5 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ledger dark:text-paper/60 dark:hover:bg-paper/10 dark:hover:text-ledger-light"
            >
              <Github size={20} />
            </a>
          </motion.div>

          {/* Ledger-style stat line — the hero's signature element */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
            className="mt-11 max-w-2xl border-t border-ink/15 pt-6 font-mono dark:border-paper/15"
          >
            <dl className="grid grid-cols-3 gap-3 sm:gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center border-l border-ink/10 pl-2 text-center dark:border-paper/10 sm:pl-4"
                >
                  <dt className="text-2xl font-medium text-ledger dark:text-ledger-light">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-ink/60 dark:text-paper/60">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="mx-auto w-full max-w-[240px] sm:max-w-xs lg:mx-0 lg:max-w-sm"
        >
          <ProfilePhoto />
        </motion.div>
      </div>
    </section>
  );
}
