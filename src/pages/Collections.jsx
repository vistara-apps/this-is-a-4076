import React from 'react'
import { Collection, Folder } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import useStore from '../store/useStore'

export function Collections() {
  const { collections, projects } = useStore()

  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId)
    return project?.name || 'Unknown Project'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Collections</h1>
        <p className="text-lg text-text-secondary mt-2">
          Browse and manage all your collections across projects.
        </p>
      </div>

      {/* Collections Grid */}
      {collections.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Card key={collection.id} className="hover:shadow-md transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                    <Collection className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{collection.name}</CardTitle>
                    <p className="text-sm text-text-secondary">
                      {getProjectName(collection.projectId)}
                    </p>
                  </div>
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
              Collections will appear here once you create them in your projects.
            </p>
            <Button asChild>
              <a href="/projects">
                <Folder className="w-4 h-4 mr-2" />
                Go to Projects
              </a>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}