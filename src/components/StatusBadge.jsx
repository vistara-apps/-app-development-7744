import React from 'react'
import { clsx } from 'clsx'

const statusConfig = {
  'Scheduled': {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    dot: 'bg-blue-500'
  },
  'In Progress': {
    bg: 'bg-accent/10',
    text: 'text-amber-800',
    dot: 'bg-accent'
  },
  'Completed': {
    bg: 'bg-green-100',
    text: 'text-green-800',
    dot: 'bg-success'
  },
  'Cancelled': {
    bg: 'bg-red-100',
    text: 'text-red-800',
    dot: 'bg-error'
  },
  'On Hold': {
    bg: 'bg-gray-100',
    text: 'text-gray-800',
    dot: 'bg-neutral-500'
  },
  'Available': {
    bg: 'bg-green-100',
    text: 'text-green-800',
    dot: 'bg-success'
  },
  'On Job': {
    bg: 'bg-accent/10',
    text: 'text-amber-800',
    dot: 'bg-accent'
  },
  'High': {
    bg: 'bg-red-100',
    text: 'text-red-800',
    dot: 'bg-error'
  },
  'Medium': {
    bg: 'bg-accent/10',
    text: 'text-amber-800',
    dot: 'bg-accent'
  },
  'Low': {
    bg: 'bg-green-100',
    text: 'text-green-800',
    dot: 'bg-success'
  }
}

export default function StatusBadge({ status, className }) {
  const config = statusConfig[status] || statusConfig['Scheduled']
  
  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      config.bg,
      config.text,
      className
    )}>
      <span className={clsx('w-1.5 h-1.5 rounded-full mr-1.5', config.dot)} />
      {status}
    </span>
  )
}