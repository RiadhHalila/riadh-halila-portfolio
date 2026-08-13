import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { about } from "@/data/profile";

const progressionColors: Record<string, string> = {
  Finance: "border-t-ledger text-ledger dark:text-ledger-light",
  Business: "border-t-seal text-seal dark:text-seal-light",
  HR: "border-t-seal text-seal dark:text-seal-light",
  "Data & BI": "border-t-slateline text-slateline",
  AI: "border-t-ledger-light text-ledger dark:text-ledger-light",
  Automation: "border-t-ledger/60 text-ledger dark:text-ledger-light",
};

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow={about.eyebrow}
      title={about.heading}
    >
      <div className="max-w-none space-y-5">
        {about.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-base leading-relaxed text-ink/75 dark:text-paper/75 text-justify text-justify-last-left"
          >
            {p}
          </motion.p>
        ))}
      </div>

      {/* Signature element: the professional journey as a full-width ledger row */}
      <div className="mt-12">
        <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slateline">
          Career ledger
        </p>
        <div className="grid grid-cols-1 gap-4 border-t border-ink/15 dark:border-paper/15 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 lg:gap-6">
          {about.progression.map((entry, i) => (
            <motion.div
              key={entry.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`hover-zoom flex h-full flex-col items-center justify-center gap-3 rounded-sm border border-ink/10 border-t-4 p-5 text-center text-ink hover:bg-ink/[0.02] dark:border-paper/10 dark:bg-navy/70 dark:hover:bg-navy/80 ${progressionColors[entry.label]}`}
            >
              <h3 className="mt-1 font-display text-base font-medium text-ink dark:text-paper">
                {entry.label}
              </h3>
              <p className="mt-1 text-xs leading-snug text-ink/55 dark:text-paper/55">
                {entry.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
