import React from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'

export function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  variant = 'default',
  className = '' 
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
        
        <div className={`
          relative bg-surface rounded-lg shadow-lg w-full max-w-lg mx-auto
          ${variant === 'fullscreen' ? 'max-w-4xl max-h-[90vh] overflow-y-auto' : ''}
          ${className}
        `}>
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-text-primary">{title}</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}