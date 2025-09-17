import React, { useState } from 'react'
import { toast } from 'react-hot-toast'
import { SearchBar } from '../components/SearchBar'
import { AssetGridItem } from '../components/AssetGridItem'
import { ImageUploader } from '../components/ImageUploader'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Modal } from '../components/ui/Modal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/Tabs'
import useStore from '../store/useStore'

export function Discovery() {
  const { searchResults, isSearching, setSearchResults, setSearching, addAsset } = useStore()
  const [saveModalOpen, setSaveModalOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)

  // Mock search function - in real app, this would call Unsplash API
  const handleSearch = async (query) => {
    if (!query.trim()) return

    setSearching(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock results
      const mockResults = [
        {
          id: '1',
          urls: { small: '/api/placeholder/300/200' },
          alt_description: 'Minimalist workspace design',
          user: { name: 'John Designer' },
          tags: [{ title: 'minimalist' }, { title: 'workspace' }],
        },
        {
          id: '2',
          urls: { small: '/api/placeholder/300/200' },
          alt_description: 'Modern UI interface',
          user: { name: 'Sarah UX' },
          tags: [{ title: 'UI' }, { title: 'modern' }],
        },
        {
          id: '3',
          urls: { small: '/api/placeholder/300/200' },
          alt_description: 'Abstract geometric pattern',
          user: { name: 'Alex Artist' },
          tags: [{ title: 'abstract' }, { title: 'geometric' }],
        },
        {
          id: '4',
          urls: { small: '/api/placeholder/300/200' },
          alt_description: 'Brand identity showcase',
          user: { name: 'Brand Studio' },
          tags: [{ title: 'branding' }, { title: 'identity' }],
        },
      ]
      
      setSearchResults(mockResults)
      toast.success(`Found ${mockResults.length} results for "${query}"`)
    } catch (error) {
      toast.error('Search failed. Please try again.')
    } finally {
      setSearching(false)
    }
  }

  const handleSaveAsset = (asset) => {
    setSelectedAsset(asset)
    setSaveModalOpen(true)
  }

  const handleDownload = (asset) => {
    toast.success(`Downloaded: ${asset.alt_description}`)
  }

  const handleImageUpload = (uploadedImage) => {
    toast.success(`Uploaded: ${uploadedImage.name}`)
    // In real app, this would process the image and find similar results
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Discover</h1>
        <p className="text-lg text-text-secondary mt-2">
          Find visual inspiration with AI-powered search and discovery.
        </p>
      </div>

      {/* Search Interface */}
      <Card>
        <CardContent className="p-6">
          <Tabs defaultValue="search" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="search">Text Search</TabsTrigger>
              <TabsTrigger value="image">Image Search</TabsTrigger>
            </TabsList>

            <TabsContent value="search">
              <SearchBar
                onSearch={handleSearch}
                variant="withFilters"
                placeholder="Describe the visual style you're looking for..."
              />
            </TabsContent>

            <TabsContent value="image">
              <div className="space-y-4">
                <p className="text-sm text-text-secondary">
                  Upload an image to find similar visual inspiration
                </p>
                <ImageUploader
                  onUpload={handleImageUpload}
                  variant="drag-and-drop"
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Search Results */}
      {isSearching && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-text-secondary">Searching for inspiration...</p>
          </CardContent>
        </Card>
      )}

      {searchResults.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-6">
            Search Results ({searchResults.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchResults.map((asset) => (
              <AssetGridItem
                key={asset.id}
                asset={asset}
                onSave={handleSaveAsset}
                onDownload={handleDownload}
              />
            ))}
          </div>
        </div>
      )}

      {searchResults.length === 0 && !isSearching && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">Start discovering</h3>
            <p className="text-text-secondary">
              Search for visual inspiration or upload an image to find similar designs.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Save Asset Modal */}
      <Modal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title="Save to Collection"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Choose a project and collection to save this asset.
          </p>
          {/* In real app, this would have project/collection selectors */}
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setSaveModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              addAsset({
                ...selectedAsset,
                projectId: '1',
                collectionId: '1',
              })
              setSaveModalOpen(false)
              toast.success('Asset saved to collection!')
            }}>
              Save Asset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}