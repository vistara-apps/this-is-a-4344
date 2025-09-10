import React, { useState } from 'react'
import { Download, Share2, Youtube, Instagram, Upload, CheckCircle } from 'lucide-react'

const ExportOptions = ({ project, onExport, isGenerating }) => {
  const [exportSettings, setExportSettings] = useState({
    quality: '1080p',
    format: 'mp4',
    includeSubtitles: true,
    includeBranding: true
  })
  const [isUploading, setIsUploading] = useState(false)

  const handleDirectPublish = async (platform) => {
    setIsUploading(true)
    
    try {
      // Simulate API call to social media platform
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert(`Successfully published to ${platform}!`)
    } catch (error) {
      alert(`Error publishing to ${platform}: ${error.message}`)
    } finally {
      setIsUploading(false)
    }
  }

  const qualityOptions = [
    { value: '4k', label: '4K (3840x2160)', size: '~100MB' },
    { value: '1080p', label: '1080p (1920x1080)', size: '~50MB' },
    { value: '720p', label: '720p (1280x720)', size: '~25MB' },
    { value: '480p', label: '480p (854x480)', size: '~15MB' }
  ]

  const formatOptions = [
    { value: 'mp4', label: 'MP4 (Recommended)', description: 'Best compatibility' },
    { value: 'mov', label: 'MOV', description: 'High quality' },
    { value: 'webm', label: 'WebM', description: 'Web optimized' }
  ]

  return (
    <div className="p-6 space-y-6">
      <h3 className="font-semibold">Export & Publish</h3>

      {/* Export Settings */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Quality</label>
          <div className="space-y-2">
            {qualityOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="radio"
                  name="quality"
                  value={option.value}
                  checked={exportSettings.quality === option.value}
                  onChange={(e) => setExportSettings({...exportSettings, quality: e.target.value})}
                  className="text-primary"
                />
                <div className="flex-1">
                  <div className="font-medium text-sm">{option.label}</div>
                  <div className="text-xs text-muted">{option.size}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Format</label>
          <select
            value={exportSettings.format}
            onChange={(e) => setExportSettings({...exportSettings, format: e.target.value})}
            className="w-full p-2 border border-gray-200 rounded-lg"
          >
            {formatOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} - {option.description}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={exportSettings.includeSubtitles}
              onChange={(e) => setExportSettings({...exportSettings, includeSubtitles: e.target.checked})}
              className="rounded text-primary"
            />
            <span className="text-sm">Include subtitles/captions</span>
          </label>
          
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={exportSettings.includeBranding}
              onChange={(e) => setExportSettings({...exportSettings, includeBranding: e.target.checked})}
              className="rounded text-primary"
            />
            <span className="text-sm">Include branding elements</span>
          </label>
        </div>
      </div>

      {/* Export Actions */}
      <div className="space-y-4">
        <button
          onClick={onExport}
          disabled={isGenerating || !project.script}
          className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Generating...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Generate & Download
            </>
          )}
        </button>

        {project.outputUrl && (
          <div className="pt-4 border-t border-gray-200">
            <h4 className="font-medium mb-3">Direct Publishing</h4>
            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={() => handleDirectPublish('YouTube')}
                disabled={isUploading}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                  <Youtube className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">YouTube</div>
                  <div className="text-sm text-muted">Upload directly to your channel</div>
                </div>
                {isUploading ? (
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Upload className="w-4 h-4 text-muted" />
                )}
              </button>

              <button
                onClick={() => handleDirectPublish('Instagram')}
                disabled={isUploading}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">Instagram</div>
                  <div className="text-sm text-muted">Share to Stories or Reels</div>
                </div>
                {isUploading ? (
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Upload className="w-4 h-4 text-muted" />
                )}
              </button>

              <button
                onClick={() => handleDirectPublish('TikTok')}
                disabled={isUploading}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                  <Share2 className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium">TikTok</div>
                  <div className="text-sm text-muted">Post to your TikTok account</div>
                </div>
                {isUploading ? (
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Upload className="w-4 h-4 text-muted" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {project.status === 'completed' && (
        <div className="p-4 bg-green-50 rounded-lg">
          <div className="flex items-center gap-2 text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Video Ready!</span>
          </div>
          <p className="text-sm text-green-600 mt-1">
            Your video has been generated successfully. You can now download it or publish directly to social media.
          </p>
        </div>
      )}
    </div>
  )
}

export default ExportOptions