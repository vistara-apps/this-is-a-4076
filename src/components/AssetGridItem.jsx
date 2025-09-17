import React from 'react'
import { Heart, Download, MoreVertical } from 'lucide-react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'

export function AssetGridItem({ 
  asset, 
  variant = 'image',
  onSave,
  onDownload,
  className = '' 
}) {
  const renderContent = () => {
    switch (variant) {
      case 'palette':
        return (
          <div className="h-32 flex">
            {asset.colors?.map((color, index) => (
              <div
                key={index}
                className="flex-1 first:rounded-l-lg last:rounded-r-lg"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )
      
      case 'icon':
        return (
          <div className="h-32 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="w-16 h-16 bg-gray-300 rounded-lg"></div>
          </div>
        )
      
      default:
        return (
          <div className="relative h-48 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={asset.url || asset.urls?.small || '/api/placeholder/300/200'}
              alt={asset.alt_description || asset.name || 'Asset'}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => onSave?.(asset)}
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => onDownload?.(asset)}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <Card className={`group hover:shadow-md transition-shadow duration-200 ${className}`}>
      {renderContent()}
      
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-text-primary truncate">
              {asset.alt_description || asset.name || 'Untitled'}
            </h3>
            {asset.user && (
              <p className="text-xs text-text-secondary truncate mt-1">
                by {asset.user.name}
              </p>
            )}
            {asset.tags && (
              <div className="flex flex-wrap gap-1 mt-2">
                {asset.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block px-2 py-1 text-xs bg-gray-100 text-text-secondary rounded-md"
                  >
                    {tag.title || tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <Button variant="outline" size="sm" className="ml-2">
            <MoreVertical className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </Card>
  )
}