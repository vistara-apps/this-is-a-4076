import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image } from 'lucide-react'

export function ImageUploader({ 
  onUpload, 
  variant = 'default',
  className = '' 
}) {
  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        onUpload({
          file,
          url: reader.result,
          name: file.name,
        })
      }
      reader.readAsDataURL(file)
    })
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: variant === 'drag-and-drop'
  })

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer
        transition-colors duration-200 ease-out
        ${isDragActive ? 'border-primary bg-blue-50' : 'hover:border-gray-400'}
        ${className}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="space-y-4">
        {variant === 'drag-and-drop' ? (
          <Upload className="w-12 h-12 text-text-secondary mx-auto" />
        ) : (
          <Image className="w-12 h-12 text-text-secondary mx-auto" />
        )}
        
        <div>
          <p className="text-base font-medium text-text-primary">
            {isDragActive ? 'Drop images here...' : 'Upload images'}
          </p>
          <p className="text-sm text-text-secondary mt-1">
            {variant === 'drag-and-drop' 
              ? 'Drag and drop multiple images, or click to select'
              : 'Click to select an image file'
            }
          </p>
        </div>
      </div>
    </div>
  )
}