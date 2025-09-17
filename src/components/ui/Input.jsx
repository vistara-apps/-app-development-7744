import React from 'react'

const Input = ({ 
  label,
  icon: Icon,
  error,
  className = '',
  ...props 
}) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-900">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-4 w-4 text-neutral-500" />
          </div>
        )}
        <input
          className={`
            block w-full px-3 py-2 border border-neutral-100 rounded-md shadow-sm
            placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
            disabled:bg-neutral-100 disabled:cursor-not-allowed
            ${Icon ? 'pl-10' : ''}
            ${error ? 'border-error focus:ring-error/50 focus:border-error' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  )
}

export default Input