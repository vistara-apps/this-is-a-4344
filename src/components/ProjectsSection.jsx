import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Play,
  Edit,
  Trash2,
  Download,
  Share2,
  Clock,
  Video,
  Plus
} from 'lucide-react'

const ProjectsSection = () => {
  const { 
    projects, 
    setCurrentProject, 
    setActiveView, 
    deleteProject, 
    createProject 
  } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.script.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const handleCreateNewProject = () => {
    const newProject = createProject({
      title: 'New Video Project',
      script: '',
      assets: [],
      layoutConfig: {}
    })
    setActiveView('editor')
  }

  const handleEditProject = (project) => {
    setCurrentProject(project)
    setActiveView('editor')
  }

  const handleDeleteProject = (projectId) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(projectId)
    }
  }

  const handleDownloadProject = (project) => {
    if (project.outputUrl) {
      // Simulate download
      alert('Downloading video...')
    } else {
      alert('Video not ready yet')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700'
      case 'processing':
        return 'bg-blue-100 text-blue-700'
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      case 'error':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const ProjectCard = ({ project }) => (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden">
      <div className="aspect-video bg-gray-100 relative group">
        {project.outputUrl ? (
          <img src={project.outputUrl} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Video className="w-12 h-12 text-muted" />
          </div>
        )}
        
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex gap-2">
            {project.outputUrl && (
              <button className="p-2 bg-white rounded-full shadow-lg hover:scale-105 transition-transform">
                <Play className="w-5 h-5 text-primary" />
              </button>
            )}
            <button
              onClick={() => handleEditProject(project)}
              className="p-2 bg-white rounded-full shadow-lg hover:scale-105 transition-transform"
            >
              <Edit className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-text truncate flex-1">{project.title}</h3>
          <span className={`px-2 py-1 rounded-full text-xs ml-2 ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>
        
        <p className="text-sm text-muted mb-3 line-clamp-2">
          {project.script ? project.script.substring(0, 100) + '...' : 'No script added yet'}
        </p>
        
        <div className="flex items-center justify-between text-xs text-muted mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
          </div>
          <span>{project.script.split(' ').filter(word => word.length > 0).length} words</span>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => handleEditProject(project)}
            className="flex-1 text-sm bg-primary text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit
          </button>
          {project.outputUrl && (
            <button
              onClick={() => handleDownloadProject(project)}
              className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4 text-muted" />
            </button>
          )}
          <button
            onClick={() => handleDeleteProject(project.projectId)}
            className="p-2 border border-gray-200 rounded-lg hover:bg-red-50 hover:border-red-200 transition-colors"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  )

  const ProjectRow = ({ project }) => (
    <div className="bg-surface border border-gray-200 rounded-lg p-4 flex items-center gap-4">
      <div className="w-16 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
        {project.outputUrl ? (
          <img src={project.outputUrl} alt={project.title} className="w-full h-full object-cover rounded" />
        ) : (
          <Video className="w-6 h-6 text-muted" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-text truncate">{project.title}</h3>
        <p className="text-sm text-muted truncate">
          {project.script ? project.script.substring(0, 80) + '...' : 'No script added yet'}
        </p>
      </div>
      
      <div className="text-sm text-muted">
        {new Date(project.updatedAt).toLocaleDateString()}
      </div>
      
      <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(project.status)}`}>
        {project.status}
      </span>
      
      <div className="flex gap-2">
        <button
          onClick={() => handleEditProject(project)}
          className="p-2 text-muted hover:text-primary transition-colors"
        >
          <Edit className="w-4 h-4" />
        </button>
        {project.outputUrl && (
          <button
            onClick={() => handleDownloadProject(project)}
            className="p-2 text-muted hover:text-primary transition-colors"
          >
            <Download className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => handleDeleteProject(project.projectId)}
          className="p-2 text-muted hover:text-red-500 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-text mb-2">Projects</h2>
          <p className="text-muted">Manage and organize your video projects</p>
        </div>
        <button
          onClick={handleCreateNewProject}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          New Project
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="error">Error</option>
        </select>
        
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Projects Display */}
      {filteredProjects.length > 0 ? (
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        }>
          {filteredProjects.map((project) => (
            viewMode === 'grid' ? (
              <ProjectCard key={project.projectId} project={project} />
            ) : (
              <ProjectRow key={project.projectId} project={project} />
            )
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Video className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">
            {searchTerm || filterStatus !== 'all' ? 'No projects found' : 'No projects yet'}
          </h3>
          <p className="text-muted mb-6">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Create your first video project to get started'
            }
          </p>
          <button
            onClick={handleCreateNewProject}
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Project
          </button>
        </div>
      )}
    </div>
  )
}

export default ProjectsSection