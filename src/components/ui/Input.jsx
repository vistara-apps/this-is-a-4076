import React from 'react'

export function Input({ 
  className = '', 
  label,
  error,
  ...props 
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        className={`
          block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
          placeholder-text-secondary text-text-primary
          focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
          disabled:bg-gray-50 disabled:text-text-secondary
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}