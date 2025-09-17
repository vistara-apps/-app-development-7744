import React from 'react'

const StatusBadge = ({ status, className = '' }) => {
  const statusConfig = {
    scheduled: {
      label: 'Scheduled',
      classes: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    'in-progress': {
      label: 'In Progress',
      classes: 'bg-accent/20 text-orange-800 border-accent/30'
    },
    completed: {
      label: 'Completed',
      classes: 'bg-success/20 text-green-800 border-success/30'
    },
    cancelled: {
      label: 'Cancelled',
      classes: 'bg-error/20 text-red-800 border-error/30'
    },
    'on-hold': {
      label: 'On Hold',
      classes: 'bg-neutral-100 text-neutral-800 border-neutral-200'
    }
  }
  
  const config = statusConfig[status] || statusConfig.scheduled
  
  return (
    <span className={`
      inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
      ${config.classes} ${className}
    `}>
      {config.label}
    </span>
  )
}

export default StatusBadge