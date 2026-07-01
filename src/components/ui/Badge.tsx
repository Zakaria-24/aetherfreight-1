import { ReactNode } from 'react'

type BadgeVariant = 'blue' | 'gold' | 'green' | 'gray' | 'glass'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  blue: 'bg-electric/10 text-electric border border-electric/20',
  gold: 'bg-gold/10 text-gold border border-gold/20',
  green: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
  gray: 'bg-slate-100 text-slate-600 border border-slate-200',
  glass: 'bg-white/10 text-white border border-white/20 backdrop-blur-sm',
}

export default function Badge({
  children,
  variant = 'blue',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
