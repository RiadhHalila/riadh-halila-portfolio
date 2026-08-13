import { projectCategories } from '@/data/projects'

interface ProjectFilterProps {
  active: string
  onChange: (category: string) => void
}

export function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  return (
    <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
      {projectCategories.map((cat) => (
        <button
          key={cat}
          role="tab"
          aria-selected={active === cat}
          onClick={() => onChange(cat)}
          className={`rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
            active === cat
              ? 'border-ledger bg-ledger text-paper dark:border-ledger-light dark:bg-ledger-light dark:text-navy'
              : 'border-ink/15 text-ink/60 hover:border-ledger hover:text-ledger dark:border-paper/15 dark:text-paper/60 dark:hover:border-ledger-light dark:hover:text-ledger-light'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
