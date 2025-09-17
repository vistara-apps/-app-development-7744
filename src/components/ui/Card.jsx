import React from 'react'

const Card = ({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-neutral-100'
  
  const variants = {
    default: 'shadow-sm',
    elevated: 'shadow-md'
  }
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card