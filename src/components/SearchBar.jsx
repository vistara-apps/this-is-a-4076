import React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'

export function SearchBar({ 
  onSearch, 
  placeholder = "Search for visual inspiration...", 
  variant = 'default',
  className = '' 
}) {
  const [query, setQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <Input
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button type="submit">Search</Button>
        {variant === 'withFilters' && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" />
          </Button>
        )}
      </form>

      {showFilters && variant === 'withFilters' && (
        <div className="p-4 bg-surface rounded-lg border border-gray-200 space-y-4">
          <h3 className="font-medium text-text-primary">Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input label="Style" placeholder="e.g., minimalist, abstract" />
            <Input label="Color" placeholder="e.g., blue, warm tones" />
            <Input label="Type" placeholder="e.g., photography, illustration" />
          </div>
        </div>
      )}
    </div>
  )
}