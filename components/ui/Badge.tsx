import { cn } from '@/lib/utils'
import type { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  dark?: boolean
}

export function Badge({ children, className, dark, ...rest }: BadgeProps) {
  return (
    <span
      {...rest}
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        dark ? 'bg-[#2A2A2A] text-[#86868B]' : 'bg-[#E8E8ED] text-[#3A3A3C]',
        className
      )}
    >
      {children}
    </span>
  )
}
