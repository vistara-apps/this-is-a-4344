import React, { useState, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Play, 
  Pause, 
  Download, 
  Share2, 
  Settings,
  Upload,
  Mic,
  Type,
  Palette,
  Layout,
  Wand2
} from 'lucide-react'
import ScriptEditor from './ScriptEditor'
import TemplateSelector from './TemplateSelector'
import BrandingControls from './BrandingControls'
import VideoPreview from './VideoPreview'
import ExportOptions from './ExportOptions'

const VideoEditor = () => {
  const { currentProject, updateProject, createProject } = useApp()
  const [activeTab, setActiveTab] = useState('script')
  const [isGenerating, setIsGenerating] = useState(false)
  const [project, setProject] = useState(currentProject || {
    title: 'New Video Project',
    script: '',
    selectedTemplate: null,
    brandKit: null,
    voiceSettings: {
      language: 'en-US',
      voice: 'neural',
      speed: 1.0
    },
    status: 'draft'
  })

  useEffect(() => {
    if (currentProject) {
      setProject(currentProject)
    } else {
      // Create new project if none exists
      const newProject = createProject({
        title: 'New Video Project',
        script: '',
        assets: [],
        layoutConfig: {}
      })
      setProject(newProject)
    }
  }, [currentProject])

  const handleProjectUpdate = (updates) => {
    const updatedProject = { ...project, ...updates }
    setProject(updatedProject)
    if (project.projectId) {
      updateProject(project.projectId, updates)
    }
  }

  const handleGenerateVideo = async () => {
    if (!project.script || !project.selectedTemplate) {
      alert('Please add a script and select a template first')
      return
    }

    setIsGenerating(true)
    
    try {
      // Simulate AI video generation
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const videoUrl = `/api/placeholder/600/400?text=Generated+Video`
      
      handleProjectUpdate({
        status: 'completed',
        outputUrl: videoUrl
      })
      
      alert('Video generated successfully!')
    } catch (error) {
      alert('Error generating video: ' + error.message)
    } finally {
      setIsGenerating(false)
    }
  }

  const tabs = [
    { id: 'script', label: 'Script', icon: Type },
    { id: 'template', label: 'Template', icon: Layout },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'voice', label: 'Voice', icon: Mic },
    { id: 'export', label: 'Export', icon: Download }
  ]

  return (
    <div className="h-full flex">
      {/* Left Panel - Controls */}
      <div className="w-1/3 border-r border-gray-200 bg-surface flex flex-col">
        {/* Project Header */}
        <div className="p-6 border-b border-gray-200">
          <input
            type="text"
            value={project.title}
            onChange={(e) => handleProjectUpdate({ title: e.target.value })}
            className="text-xl font-semibold bg-transparent border-none outline-none w-full text-text"
            placeholder="Project Title"
          />
          <div className="flex items-center gap-2 mt-2">
            <span className={`px-2 py-1 rounded-full text-xs ${
              project.status === 'completed' ? 'bg-green-100 text-green-700' :
              project.status === 'processing' ? 'bg-blue-100 text-blue-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {project.status}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted hover:text-text'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-auto">
          {activeTab === 'script' && (
            <ScriptEditor
              script={project.script}
              onScriptChange={(script) => handleProjectUpdate({ script })}
            />
          )}
          {activeTab === 'template' && (
            <TemplateSelector
              selectedTemplate={project.selectedTemplate}
              onTemplateSelect={(template) => handleProjectUpdate({ selectedTemplate: template })}
            />
          )}
          {activeTab === 'branding' && (
            <BrandingControls
              brandKit={project.brandKit}
              onBrandingChange={(brandKit) => handleProjectUpdate({ brandKit })}
            />
          )}
          {activeTab === 'voice' && (
            <div className="p-6">
              <h3 className="font-semibold mb-4">Voice Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Language</label>
                  <select 
                    value={project.voiceSettings?.language || 'en-US'}
                    onChange={(e) => handleProjectUpdate({
                      voiceSettings: { ...project.voiceSettings, language: e.target.value }
                    })}
                    className="w-full p-2 border border-gray-200 rounded-lg"
                  >
                    <option value="en-US">English (US)</option>
                    <option value="en-GB">English (UK)</option>
                    <option value="es-ES">Spanish</option>
                    <option value="fr-FR">French</option>
                    <option value="de-DE">German</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Voice Type</label>
                  <select 
                    value={project.voiceSettings?.voice || 'neural'}
                    onChange={(e) => handleProjectUpdate({
                      voiceSettings: { ...project.voiceSettings, voice: e.target.value }
                    })}
                    className="w-full p-2 border border-gray-200 rounded-lg"
                  >
                    <option value="neural">Neural (Premium)</option>
                    <option value="standard">Standard</option>
                    <option value="conversational">Conversational</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Speed</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={project.voiceSettings?.speed || 1.0}
                    onChange={(e) => handleProjectUpdate({
                      voiceSettings: { ...project.voiceSettings, speed: parseFloat(e.target.value) }
                    })}
                    className="w-full"
                  />
                  <div className="text-sm text-muted mt-1">
                    {project.voiceSettings?.speed || 1.0}x
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'export' && (
            <ExportOptions
              project={project}
              onExport={handleGenerateVideo}
              isGenerating={isGenerating}
            />
          )}
        </div>

        {/* Generate Button */}
        <div className="p-6 border-t border-gray-200">
          <button
            onClick={handleGenerateVideo}
            disabled={isGenerating || !project.script || !project.selectedTemplate}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Video
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="flex-1 flex flex-col">
        <VideoPreview project={project} isGenerating={isGenerating} />
      </div>
    </div>
  )
}

export default VideoEditor