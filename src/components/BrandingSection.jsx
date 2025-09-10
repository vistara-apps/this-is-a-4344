import React from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Palette,
  Upload,
  Download,
  Copy
} from 'lucide-react'

const BrandingSection = () => {
  const { brandKits, createBrandKit, deleteBrandKit } = useApp()

  const handleCreateSampleBrandKit = () => {
    createBrandKit({
      name: 'Sample Brand Kit',
      logoUrl: null,
      fontFamily: 'Inter',
      colors: {
        primary: '#3b82f6',
        secondary: '#ef4444',
        background: '#ffffff',
        text: '#1f2937',
        accent: '#10b981'
      }
    })
  }

  const handleExportBrandKit = (brandKit) => {
    const dataStr = JSON.stringify(brandKit, null, 2)
    const dataBlob = new Blob([dataStr], {type: 'application/json'})
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${brandKit.name.replace(/\s+/g, '_')}_brand_kit.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-text mb-2">Brand Kits</h2>
          <p className="text-muted">Manage your brand colors, fonts, and logos for consistent video styling</p>
        </div>
        <button
          onClick={handleCreateSampleBrandKit}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create Brand Kit
        </button>
      </div>

      {/* Brand Kits Grid */}
      {brandKits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brandKits.map((brandKit) => (
            <div key={brandKit.brandKitId} className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-text">{brandKit.name}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleExportBrandKit(brandKit)}
                    className="p-2 text-muted hover:text-text transition-colors"
                    title="Export"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-muted hover:text-text transition-colors" title="Edit">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteBrandKit(brandKit.brandKitId)}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Logo Section */}
              {brandKit.logoUrl ? (
                <div className="mb-4">
                  <img src={brandKit.logoUrl} alt="Brand logo" className="h-12 object-contain" />
                </div>
              ) : (
                <div className="mb-4 p-4 border-2 border-dashed border-gray-200 rounded-lg text-center">
                  <Upload className="w-6 h-6 text-muted mx-auto mb-2" />
                  <span className="text-sm text-muted">No logo uploaded</span>
                </div>
              )}

              {/* Colors */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-text mb-2">Colors</h4>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(brandKit.colors).map(([key, color]) => (
                    <div key={key} className="group relative">
                      <div
                        className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer"
                        style={{ backgroundColor: color }}
                        title={`${key}: ${color}`}
                      ></div>
                      <button
                        onClick={() => navigator.clipboard.writeText(color)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-gray-800 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                        title="Copy color"
                      >
                        <Copy className="w-2 h-2" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Font */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-text mb-2">Typography</h4>
                <div 
                  className="text-lg"
                  style={{ fontFamily: brandKit.fontFamily }}
                >
                  {brandKit.fontFamily}
                </div>
                <div className="text-sm text-muted">Font Family</div>
              </div>

              {/* Usage Stats */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Used in projects</span>
                  <span className="font-medium text-text">0</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Palette className="w-12 h-12 text-muted" />
          </div>
          <h3 className="text-xl font-semibold text-text mb-2">No Brand Kits Yet</h3>
          <p className="text-muted mb-6 max-w-md mx-auto">
            Create your first brand kit to maintain consistent styling across all your video projects
          </p>
          <button
            onClick={handleCreateSampleBrandKit}
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Brand Kit
          </button>
        </div>
      )}

      {/* Brand Kit Templates */}
      {brandKits.length > 0 && (
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-text mb-6">Brand Kit Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Tech Startup', colors: ['#3b82f6', '#1e40af', '#f3f4f6'], font: 'Inter' },
              { name: 'Creative Agency', colors: ['#ec4899', '#be185d', '#fdf2f8'], font: 'Poppins' },
              { name: 'Corporate', colors: ['#1f2937', '#374151', '#f9fafb'], font: 'Roboto' }
            ].map((template, index) => (
              <button
                key={index}
                onClick={() => createBrandKit({
                  name: template.name,
                  fontFamily: template.font,
                  colors: {
                    primary: template.colors[0],
                    secondary: template.colors[1],
                    background: template.colors[2],
                    text: '#1f2937'
                  }
                })}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left"
              >
                <h4 className="font-medium text-text mb-2">{template.name}</h4>
                <div className="flex gap-2 mb-2">
                  {template.colors.map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: color }}
                    ></div>
                  ))}
                </div>
                <div className="text-sm text-muted">{template.font}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default BrandingSection