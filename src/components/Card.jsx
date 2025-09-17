import React from 'react'
import { clsx } from 'clsx'

export default function Card({ children, className, elevated = false }) {
  return (
    <div className={clsx(
      'bg-surface rounded-lg',
      elevated ? 'shadow-lg' : 'shadow-md',
      className
    )}>
      {children}
    </div>
  )
}