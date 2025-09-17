import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Discovery } from './pages/Discovery'
import { Projects } from './pages/Projects'
import { ProjectDetail } from './pages/ProjectDetail'
import { Collections } from './pages/Collections'
import { Generate } from './pages/Generate'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/discovery" element={<Discovery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/generate" element={<Generate />} />
        </Routes>
      </AppShell>
    </div>
  )
}

export default App