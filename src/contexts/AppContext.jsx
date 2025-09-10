import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [projects, setProjects] = useState([])
  const [brandKits, setBrandKits] = useState([])
  const [currentProject, setCurrentProject] = useState(null)
  const [activeView, setActiveView] = useState('dashboard')
  const [videoTemplates] = useState([
    {
      id: 'template-1',
      name: 'Social Media Story',
      layoutType: 'vertical',
      thumbnail: '/api/placeholder/200/300',
      zones: ['header', 'main', 'footer'],
      presetStyles: { background: 'gradient', textOverlay: true }
    },
    {
      id: 'template-2', 
      name: 'YouTube Short',
      layoutType: 'vertical',
      thumbnail: '/api/placeholder/200/300',
      zones: ['title', 'content', 'cta'],
      presetStyles: { background: 'video', textOverlay: true }
    },
    {
      id: 'template-3',
      name: 'Product Demo',
      layoutType: 'horizontal',
      thumbnail: '/api/placeholder/300/200',
      zones: ['product', 'description', 'features'],
      presetStyles: { background: 'clean', textOverlay: false }
    },
    {
      id: 'template-4',
      name: 'Educational',
      layoutType: 'horizontal',
      thumbnail: '/api/placeholder/300/200',
      zones: ['title', 'content', 'summary'],
      presetStyles: { background: 'minimal', textOverlay: true }
    }
  ])

  // Initialize with demo user
  useEffect(() => {
    setUser({
      userId: 'user-1',
      email: 'demo@vidspark.ai',
      subscriptionPlan: 'Creator',
      brandKitId: null
    })
  }, [])

  const createProject = (projectData) => {
    const newProject = {
      projectId: `project-${Date.now()}`,
      userId: user?.userId,
      title: projectData.title || 'Untitled Project',
      script: projectData.script || '',
      assets: projectData.assets || [],
      layoutConfig: projectData.layoutConfig || {},
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      outputUrl: null
    }
    setProjects(prev => [newProject, ...prev])
    setCurrentProject(newProject)
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? { ...p, ...updates, updatedAt: new Date().toISOString() }
        : p
    ))
    if (currentProject?.projectId === projectId) {
      setCurrentProject(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }))
    }
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.projectId !== projectId))
    if (currentProject?.projectId === projectId) {
      setCurrentProject(null)
    }
  }

  const createBrandKit = (brandData) => {
    const newBrandKit = {
      brandKitId: `brand-${Date.now()}`,
      userId: user?.userId,
      name: brandData.name,
      logoUrl: brandData.logoUrl || null,
      fontFamily: brandData.fontFamily || 'Inter',
      colors: brandData.colors || {
        primary: '#3b82f6',
        secondary: '#ef4444', 
        background: '#ffffff',
        text: '#1f2937'
      }
    }
    setBrandKits(prev => [newBrandKit, ...prev])
    return newBrandKit
  }

  const updateBrandKit = (brandKitId, updates) => {
    setBrandKits(prev => prev.map(b => 
      b.brandKitId === brandKitId ? { ...b, ...updates } : b
    ))
  }

  const deleteBrandKit = (brandKitId) => {
    setBrandKits(prev => prev.filter(b => b.brandKitId !== brandKitId))
  }

  const value = {
    user,
    setUser,
    projects,
    setProjects,
    brandKits,
    setBrandKits,
    currentProject,
    setCurrentProject,
    activeView,
    setActiveView,
    videoTemplates,
    createProject,
    updateProject,
    deleteProject,
    createBrandKit,
    updateBrandKit,
    deleteBrandKit
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}