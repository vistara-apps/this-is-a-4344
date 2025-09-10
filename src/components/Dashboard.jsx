import React from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Plus, 
  Video, 
  Clock, 
  TrendingUp,
  Eye,
  Download,
  Share2
} from 'lucide-react'

const Dashboard = () => {
  const { projects, setActiveView, createProject, setCurrentProject } = useApp()

  const handleCreateNewVideo = () => {
    const newProject = createProject({
      title: 'New Video Project',
      script: '',
      assets: [],
      layoutConfig: {}
    })
    setActiveView('editor')
  }

  const recentProjects = projects.slice(0, 4)

  const stats = [
    {
      label: 'Videos Created',
      value: projects.length,
      icon: Video,
      color: 'bg-blue-500'
    },
    {
      label: 'Total Views',
      value: '12.5k',
      icon: Eye,
      color: 'bg-green-500'
    },
    {
      label: 'Downloads',
      value: projects.filter(p => p.status === 'completed').length,
      icon: Download,
      color: 'bg-purple-500'
    },
    {
      label: 'Shares',
      value: '89',
      icon: Share2,
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="container py-8 space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
        <p className="text-blue-100 mb-6">Ready to create amazing videos with AI? Let's get started.</p>
        <button
          onClick={handleCreateNewVideo}
          className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create New Video
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-text">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Projects */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-text">Recent Projects</h3>
            <button
              onClick={() => setActiveView('projects')}
              className="text-primary hover:text-blue-700 text-sm font-medium"
            >
              View All
            </button>
          </div>
        </div>

        <div className="p-6">
          {recentProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentProjects.map((project) => (
                <div
                  key={project.projectId}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => {
                    setCurrentProject(project)
                    setActiveView('editor')
                  }}
                >
                  <div className="aspect-video bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    {project.outputUrl ? (
                      <img src={project.outputUrl} alt={project.title} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Video className="w-8 h-8 text-muted" />
                    )}
                  </div>
                  <h4 className="font-medium text-text mb-1 truncate">{project.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      project.status === 'completed' ? 'bg-green-100 text-green-700' :
                      project.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Video className="w-12 h-12 text-muted mx-auto mb-4" />
              <h4 className="text-lg font-medium text-text mb-2">No projects yet</h4>
              <p className="text-muted mb-4">Create your first AI-powered video to get started</p>
              <button
                onClick={handleCreateNewVideo}
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Your First Video
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          onClick={() => setActiveView('editor')}
          className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow text-left"
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mb-4">
            <Video className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-semibold text-text mb-2">Create Video</h4>
          <p className="text-muted text-sm">Transform your script into engaging videos with AI</p>
        </button>

        <button
          onClick={() => setActiveView('branding')}
          className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow text-left"
        >
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-semibold text-text mb-2">Manage Branding</h4>
          <p className="text-muted text-sm">Set up your brand colors, fonts, and logos</p>
        </button>

        <button
          onClick={() => setActiveView('projects')}
          className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow text-left"
        >
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-4">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-semibold text-text mb-2">View Projects</h4>
          <p className="text-muted text-sm">Manage and edit your video projects</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard