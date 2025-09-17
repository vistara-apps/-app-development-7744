import React from 'react'

const Avatar = ({ 
  src, 
  alt, 
  name, 
  size = 'md',
  className = '' 
}) => {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base'
  }
  
  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '?'
  
  if (src) {
    return (
      <img
        src={src}
        alt={alt || name}
        className={`${sizes[size]} rounded-full object-cover ${className}`}
      />
    )
  }
  
  return (
    <div className={`
      ${sizes[size]} rounded-full bg-primary text-white
      flex items-center justify-center font-medium ${className}
    `}>
      {initials}
    </div>
  )
}

export default Avatar