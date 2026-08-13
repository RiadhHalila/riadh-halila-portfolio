import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-ledger text-paper hover:bg-ledger-dark dark:bg-ledger-light dark:text-navy dark:hover:bg-ledger',
  secondary:
    'border border-ink/15 text-ink hover:border-ledger hover:text-ledger dark:border-paper/20 dark:text-paper dark:hover:border-ledger-light dark:hover:text-ledger-light',
  ghost: 'text-ink/70 hover:text-ledger dark:text-paper/70 dark:hover:text-ledger-light',
}

const base =
  'inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  children: ReactNode
}

export function LinkButton({ variant = 'primary', className = '', children, ...props }: LinkButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}
