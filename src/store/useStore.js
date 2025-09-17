import { create } from 'zustand'

const useStore = create((set, get) => ({
  // User state
  user: {
    id: '1',
    email: 'user@example.com',
    subscriptionTier: 'pro',
  },

  // Workspaces
  workspaces: [
    {
      id: '1',
      name: 'My Workspace',
      ownerId: '1',
      createdAt: new Date().toISOString(),
    },
  ],
  currentWorkspace: '1',

  // Projects
  projects: [
    {
      id: '1',
      workspaceId: '1',
      name: 'Brand Redesign',
      description: 'Visual inspiration for brand redesign project',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      workspaceId: '1',
      name: 'Website Mockups',
      description: 'UI inspiration and assets',
      createdAt: new Date().toISOString(),
    },
  ],

  // Collections
  collections: [
    {
      id: '1',
      projectId: '1',
      name: 'Logo Inspiration',
      description: 'Modern logo designs',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      projectId: '1',
      name: 'Color Palettes',
      description: 'Brand color schemes',
      createdAt: new Date().toISOString(),
    },
  ],

  // Assets
  assets: [],

  // Search results
  searchResults: [],
  isSearching: false,

  // Actions
  createProject: (project) => set((state) => ({
    projects: [...state.projects, {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }]
  })),

  createCollection: (collection) => set((state) => ({
    collections: [...state.collections, {
      ...collection,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }]
  })),

  addAsset: (asset) => set((state) => ({
    assets: [...state.assets, {
      ...asset,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }]
  })),

  setSearchResults: (results) => set({ searchResults: results }),
  setSearching: (searching) => set({ isSearching: searching }),

  // Get functions
  getProjectsByWorkspace: (workspaceId) => {
    const { projects } = get()
    return projects.filter(p => p.workspaceId === workspaceId)
  },

  getCollectionsByProject: (projectId) => {
    const { collections } = get()
    return collections.filter(c => c.projectId === projectId)
  },

  getAssetsByCollection: (collectionId) => {
    const { assets } = get()
    return assets.filter(a => a.collectionId === collectionId)
  },
}))

export default useStore