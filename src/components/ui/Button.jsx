import React from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-600 focus:ring-primary',
  secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200 focus:ring-gray-300',
  outline: 'border border-gray-300 bg-surface text-text-primary hover:bg-gray-50 focus:ring-primary',
  destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  ...props 
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200 ease-out
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}