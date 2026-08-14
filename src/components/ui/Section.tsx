import type { PropsWithChildren } from "react";

interface SectionProps {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  descriptionClassName?: string;
  className?: string;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  descriptionClassName = "",
  className = "",
  children,
}: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 md:py-20 ${className}`}>
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="mb-9 md:mb-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ledger dark:text-ledger-light">
            {index && <span className="text-slateline">{index}</span>}
            <span>{eyebrow}</span>
            <span className="h-px flex-1 bg-ink/10 dark:bg-paper/10" />
          </div>
          <h2 className="max-w-none font-display text-3xl font-medium leading-tight text-ink dark:text-paper md:text-4xl">
            {title}
          </h2>
          {description && (
            <p className={`mt-4 max-w-5xl text-base leading-relaxed text-ink/70 dark:text-paper/70 text-justify text-justify-last-left ${descriptionClassName}`}>
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
