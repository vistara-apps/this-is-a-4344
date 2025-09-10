import React from 'react'
import { useApp } from '../contexts/AppContext'
import Sidebar from './Sidebar'
import Header from './Header'
import Dashboard from './Dashboard'
import VideoEditor from './VideoEditor'
import BrandingSection from './BrandingSection'
import ProjectsSection from './ProjectsSection'

const AppShell = () => {
  const { activeView } = useApp()

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'editor':
        return <VideoEditor />
      case 'branding':
        return <BrandingSection />
      case 'projects':
        return <ProjectsSection />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto">
          {renderMainContent()}
        </main>
      </div>
    </div>
  )
}

export default AppShell