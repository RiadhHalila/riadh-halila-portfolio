import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { getProfile, getStats } from "@/data/profile";
import { LinkButton } from "@/components/ui/Button";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { useLanguage } from "@/i18n/LanguageContext";
import { useUi } from "@/i18n/ui";
import { requestCvMessage } from "@/lib/contactPrefill";
import { openMailtoWithFallback } from "@/lib/mailto";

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
            <LinkButton
              href="#contact"
              variant="secondary"
              onClick={(e) => {
                e.preventDefault();
                openMailtoWithFallback(
                  { to: profile.email, subject: t.contact.cvEmailSubject, body: t.contact.cvPrefillMessage },
                  () => {
                    requestCvMessage(t.contact.cvPrefillMessage);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  },
                );
              }}
            >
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
                  tabIndex={0}
                  className="group flex cursor-default flex-col items-center justify-center rounded-sm border-l border-ink/10 pl-2 text-center outline-none transition-all duration-300 hover:border-l-ledger hover:bg-ledger/5 hover:shadow-[0_0_24px_-6px_rgba(31,111,92,0.55)] focus-visible:border-l-ledger focus-visible:bg-ledger/5 focus-visible:shadow-[0_0_24px_-6px_rgba(31,111,92,0.55)] active:border-l-ledger active:bg-ledger/10 active:shadow-[0_0_28px_-6px_rgba(31,111,92,0.7)] dark:border-paper/10 dark:hover:border-l-ledger-light dark:hover:shadow-[0_0_24px_-6px_rgba(46,140,116,0.5)] dark:focus-visible:border-l-ledger-light dark:active:border-l-ledger-light dark:active:shadow-[0_0_28px_-6px_rgba(46,140,116,0.65)] sm:pl-4"
                >
                  <dt className="text-2xl font-medium text-ledger transition-colors duration-300 group-hover:text-ledger-dark group-active:text-ledger-dark dark:text-ledger-light dark:group-hover:text-ledger dark:group-active:text-ledger">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-ink/60 transition-colors duration-300 group-hover:text-ink/80 dark:text-paper/60 dark:group-hover:text-paper/80">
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
