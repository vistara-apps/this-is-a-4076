import React, { useState } from 'react'
import { Sparkles, Download, Save, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { AssetGridItem } from '../components/AssetGridItem'
import { toast } from 'react-hot-toast'
import useStore from '../store/useStore'

export function Generate() {
  const { addAsset } = useStore()
  const [prompt, setPrompt] = useState('')
  const [assetType, setAssetType] = useState('image')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAssets, setGeneratedAssets] = useState([])
  const [saveModalOpen, setSaveModalOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)

  const assetTypes = [
    { id: 'image', name: 'Image', description: 'Generate visual artwork' },
    { id: 'palette', name: 'Color Palette', description: 'Create color schemes' },
    { id: 'icon', name: 'Icon', description: 'Design icons and symbols' },
    { id: 'texture', name: 'Texture', description: 'Generate background textures' },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock generated assets
      const mockAssets = [
        {
          id: Date.now().toString(),
          type: assetType,
          url: '/api/placeholder/400/300',
          name: `Generated ${assetType}`,
          promptUsed: prompt,
          colors: assetType === 'palette' ? ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'] : undefined,
        }
      ]
      
      setGeneratedAssets(mockAssets)
      toast.success('Asset generated successfully!')
    } catch (error) {
      toast.error('Generation failed. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveAsset = (asset) => {
    setSelectedAsset(asset)
    setSaveModalOpen(true)
  }

  const handleDownload = (asset) => {
    toast.success('Asset downloaded!')
  }

  const confirmSaveAsset = () => {
    addAsset({
      ...selectedAsset,
      projectId: '1',
      collectionId: '1',
    })
    setSaveModalOpen(false)
    toast.success('Asset saved to collection!')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Generate</h1>
        <p className="text-lg text-text-secondary mt-2">
          Transform your ideas into visual assets with AI generation.
        </p>
      </div>

      {/* Generation Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Generation Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Asset Type Selection */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-3">
                  Asset Type
                </label>
                <div className="space-y-2">
                  {assetTypes.map((type) => (
                    <div
                      key={type.id}
                      className={`
                        p-3 rounded-lg border cursor-pointer transition-colors duration-200
                        ${assetType === type.id 
                          ? 'border-primary bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                      onClick={() => setAssetType(type.id)}
                    >
                      <div className="font-medium text-text-primary">{type.name}</div>
                      <div className="text-sm text-text-secondary">{type.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prompt Input */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">
                  Prompt
                </label>
                <textarea
                  placeholder="Describe what you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-text-secondary text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  rows={4}
                />
              </div>

              {/* Generate Button */}
              <Button 
                className="w-full"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Asset
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Prompts */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Quick Prompts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  'Minimalist logo design',
                  'Modern color palette',
                  'Abstract background',
                  'UI icon set',
                ].map((quickPrompt) => (
                  <Button
                    key={quickPrompt}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start"
                    onClick={() => setPrompt(quickPrompt)}
                  >
                    {quickPrompt}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Generated Assets</CardTitle>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-text-secondary">Generating your asset...</p>
                  </div>
                </div>
              ) : generatedAssets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {generatedAssets.map((asset) => (
                    <AssetGridItem
                      key={asset.id}
                      asset={asset}
                      variant={asset.type}
                      onSave={handleSaveAsset}
                      onDownload={handleDownload}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-text-secondary" />
                    </div>
                    <h3 className="text-lg font-medium text-text-primary mb-2">Ready to generate</h3>
                    <p className="text-text-secondary">
                      Choose an asset type, enter a prompt, and click generate to create AI-powered assets.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Save Asset Modal */}
      <Modal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title="Save Generated Asset"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Save this generated asset to a project collection for future use.
          </p>
          
          {selectedAsset && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm font-medium text-text-primary">
                {selectedAsset.name}
              </div>
              <div className="text-xs text-text-secondary mt-1">
                Prompt: {selectedAsset.promptUsed}
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setSaveModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmSaveAsset}>
              <Save className="w-4 h-4 mr-2" />
              Save Asset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}