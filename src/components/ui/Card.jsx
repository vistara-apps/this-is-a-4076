import React from 'react'

const variants = {
  default: 'bg-surface shadow-sm border border-gray-200',
  elevated: 'bg-surface shadow-md border border-gray-200',
}

export function Card({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}) {
  return (
    <div
      className={`
        rounded-lg transition-shadow duration-200 ease-out
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  )
}

export function CardContent({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-lg font-semibold text-text-primary ${className}`}>
      {children}
    </h3>
  )
}