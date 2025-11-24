import { ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  ariaLabel?: string
}

/**
 * Neo-brutalist button component with hard shadows
 * Can be used as link or button
 */
export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
}: ButtonProps) {
  const baseStyles = 'font-mono uppercase tracking-wide transition-all duration-200 inline-flex items-center justify-center border-2'

  const variantStyles = {
    primary: 'bg-accent text-background border-foreground hover:bg-foreground hover:text-background shadow-hard-sm hover:shadow-hard-lg hover:translate-x-[-2px] hover:translate-y-[-2px]',
    secondary: 'bg-background text-accent border-accent hover:bg-accent hover:text-background shadow-hard-sm hover:shadow-hard-lg hover:translate-x-[-2px] hover:translate-y-[-2px]',
    ghost: 'bg-transparent text-foreground border-foreground hover:bg-foreground hover:text-background',
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  )

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
