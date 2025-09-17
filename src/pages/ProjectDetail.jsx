import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plus, Collection, Share } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { Input } from '../components/ui/Input'
import useStore from '../store/useStore'
import { toast } from 'react-hot-toast'

export function ProjectDetail() {
  const { id } = useParams()
  const { projects, collections, createCollection, getCollectionsByProject } = useStore()
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [newCollection, setNewCollection] = useState({ name: '', description: '' })

  const project = projects.find(p => p.id === id)
  const projectCollections = getCollectionsByProject(id)

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text-primary">Project not found</h1>
        <Button asChild className="mt-4">
          <Link to="/projects">Back to Projects</Link>
        </Button>
      </div>
    )
  }

  const handleCreateCollection = () => {
    if (!newCollection.name.trim()) {
      toast.error('Collection name is required')
      return
    }

    createCollection({
      ...newCollection,
      projectId: id,
    })

    setNewCollection({ name: '', description: '' })
    setCreateModalOpen(false)
    toast.success('Collection created successfully!')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/projects">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-text-primary">{project.name}</h1>
            <p className="text-lg text-text-secondary mt-2">{project.description}</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Button variant="outline">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              New Collection
            </Button>
          </div>
        </div>
      </div>

      {/* Collections */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Collections</h2>
        
        {projectCollections.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectCollections.map((collection) => (
              <Card key={collection.id} className="hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                      <Collection className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">{collection.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-text-secondary mb-4 line-clamp-2">
                    {collection.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      0 assets
                    </span>
                    <Button size="sm">View</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Collection className="w-8 h-8 text-text-secondary" />
              </div>
              <h3 className="text-lg font-medium text-text-primary mb-2">No collections yet</h3>
              <p className="text-text-secondary mb-6">
                Create collections to organize your visual assets and inspiration.
              </p>
              <Button onClick={() => setCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Collection
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col" asChild>
              <Link to="/discovery">
                <span className="text-2xl mb-2">🔍</span>
                <span className="text-sm">Find Inspiration</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col" asChild>
              <Link to="/generate">
                <span className="text-2xl mb-2">✨</span>
                <span className="text-sm">Generate Assets</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <span className="text-2xl mb-2">📤</span>
              <span className="text-sm">Upload Assets</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <span className="text-2xl mb-2">👥</span>
              <span className="text-sm">Invite Team</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Create Collection Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Create New Collection"
      >
        <div className="space-y-4">
          <Input
            label="Collection Name"
            placeholder="Enter collection name..."
            value={newCollection.name}
            onChange={(e) => setNewCollection(prev => ({ ...prev, name: e.target.value }))}
          />
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Description
            </label>
            <textarea
              placeholder="Describe this collection..."
              value={newCollection.description}
              onChange={(e) => setNewCollection(prev => ({ ...prev, description: e.target.value }))}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-text-secondary text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              rows={3}
            />
          </div>
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCollection}>
              Create Collection
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}