import React, { useState } from 'react'
import { Play, Pause, Volume2, Maximize, RotateCcw } from 'lucide-react'

const VideoPreview = ({ project, isGenerating }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(30) // Mock duration

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const renderPreviewContent = () => {
    if (isGenerating) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-text mb-2">Generating Your Video</h3>
            <p className="text-muted">AI is creating your video masterpiece...</p>
            <div className="mt-4 bg-gray-200 rounded-full h-2 w-64 mx-auto">
              <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
            </div>
          </div>
        </div>
      )
    }

    if (project.outputUrl) {
      return (
        <div className="w-full h-full bg-black flex items-center justify-center relative">
          <img 
            src={project.outputUrl} 
            alt="Generated video"
            className="max-w-full max-h-full object-contain"
          />
          <button
            onClick={handlePlayPause}
            className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 hover:bg-opacity-40 transition-all group"
          >
            {isPlaying ? (
              <Pause className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
            ) : (
              <Play className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
            )}
          </button>
        </div>
      )
    }

    // Preview mockup
    return (
      <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
        <div className="text-center max-w-md mx-auto p-8">
          {project.selectedTemplate ? (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto bg-white rounded-lg shadow-md flex items-center justify-center">
                <div className={`w-16 h-20 bg-primary rounded ${
                  project.selectedTemplate.layoutType === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
                }`}></div>
              </div>
              <h3 className="text-lg font-semibold text-text">Preview: {project.selectedTemplate.name}</h3>
              <p className="text-muted">Template: {project.selectedTemplate.layoutType === 'vertical' ? 'Vertical (9:16)' : 'Horizontal (16:9)'}</p>
              {project.script && (
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-sm text-gray-700 line-clamp-3">{project.script.substring(0, 120)}...</p>
                </div>
              )}
              {project.brandKit && (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm text-muted">Brand:</span>
                  <span className="text-sm font-medium">{project.brandKit.name}</span>
                  <div className="flex gap-1 ml-2">
                    {Object.values(project.brandKit.colors).slice(0, 3).map((color, index) => (
                      <div
                        key={index}
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-24 h-24 mx-auto bg-gray-300 rounded-lg flex items-center justify-center">
                <Play className="w-12 h-12 text-gray-500" />
              </div>
              <h3 className="text-lg font-semibold text-text">Video Preview</h3>
              <p className="text-muted">Select a template and add your script to see a preview</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Preview Area */}
      <div className="flex-1 p-6">
        <div className="w-full h-full max-w-4xl mx-auto">
          <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-card">
            {renderPreviewContent()}
          </div>
        </div>
      </div>

      {/* Video Controls */}
      {(project.outputUrl || isGenerating) && (
        <div className="border-t border-gray-200 bg-surface p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
              <button
                onClick={handlePlayPause}
                disabled={isGenerating}
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-700 disabled:opacity-50"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              <div className="flex-1 flex items-center gap-2">
                <span className="text-sm text-muted min-w-0">
                  {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
                </span>
                <div className="flex-1 bg-gray-200 rounded-full h-2 relative">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-muted min-w-0">
                  {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 text-muted hover:text-text transition-colors">
                  <Volume2 className="w-5 h-5" />
                </button>
                <button className="p-2 text-muted hover:text-text transition-colors">
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button className="p-2 text-muted hover:text-text transition-colors">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPreview