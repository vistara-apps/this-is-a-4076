import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Folder, Collection, Sparkles, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import useStore from '../store/useStore'

export function Dashboard() {
  const { projects, collections, assets } = useStore()

  const stats = [
    {
      name: 'Projects',
      value: projects.length,
      icon: Folder,
      href: '/projects',
    },
    {
      name: 'Collections',
      value: collections.length,
      icon: Collection,
      href: '/collections',
    },
    {
      name: 'Assets',
      value: assets.length,
      icon: Sparkles,
      href: '/generate',
    },
  ]

  const recentProjects = projects.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Welcome back!</h1>
          <p className="text-lg text-text-secondary mt-2">
            Continue your creative journey with AI-powered inspiration.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <Button asChild>
            <Link to="/discovery">
              <Sparkles className="w-4 h-4 mr-2" />
              Discover
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/projects">
              <Plus className="w-4 h-4 mr-2" />
              New Project
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.name} className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                    <p className="text-3xl font-bold text-text-primary">{stat.value}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Link
                    to={stat.href}
                    className="text-sm text-primary hover:text-blue-600 font-medium"
                  >
                    View all →
                  </Link>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-semibold text-text-primary">Recent Projects</h2>
          <Button variant="outline" asChild>
            <Link to="/projects">View all</Link>
          </Button>
        </div>

        {recentProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <Card key={project.id} className="hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-text-secondary mb-4">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                    <Button size="sm" asChild>
                      <Link to={`/projects/${project.id}`}>Open</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Folder className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
              <p className="text-text-secondary mb-6">
                Create your first project to start organizing your visual inspiration.
              </p>
              <Button asChild>
                <Link to="/projects">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </Link>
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
                <Sparkles className="w-6 h-6 mb-2" />
                <span className="text-sm">Discover Images</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col" asChild>
              <Link to="/generate">
                <TrendingUp className="w-6 h-6 mb-2" />
                <span className="text-sm">Generate Assets</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col" asChild>
              <Link to="/projects">
                <Plus className="w-6 h-6 mb-2" />
                <span className="text-sm">New Project</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col" asChild>
              <Link to="/collections">
                <Collection className="w-6 h-6 mb-2" />
                <span className="text-sm">Browse Collections</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}