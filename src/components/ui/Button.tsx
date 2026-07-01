'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'gold' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  className?: string
  fullWidth?: boolean
  external?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-electric text-white hover:bg-electric-light shadow-lg shadow-electric/25',
  secondary:
    'bg-navy text-white hover:bg-navy-light',
  outline:
    'bg-transparent border border-white text-white hover:bg-white/10',
  gold:
    'bg-gold text-navy font-bold hover:bg-gold-light shadow-lg shadow-gold/25',
  ghost:
    'bg-transparent text-electric hover:bg-electric/10',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  iconLeft,
  iconRight,
  className = '',
  fullWidth = false,
  external = false,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

  const allStyles = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {loading ? (
        <Loader2 className="animate-spin" size={size === 'sm' ? 14 : size === 'md' ? 16 : 20} />
      ) : (
        iconLeft
      )}
      {children}
      {!loading && iconRight}
    </>
  )

  if (href) {
    return (
      <Link
        href={href}
        className={allStyles}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </Link>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={allStyles}
      whileTap={{ scale: 0.97 }}
    >
      {content}
    </motion.button>
  )
}
