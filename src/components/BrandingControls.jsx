import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Plus, Upload, Palette } from 'lucide-react'

const BrandingControls = ({ brandKit, onBrandingChange }) => {
  const { brandKits, createBrandKit } = useApp()
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [newBrandKit, setNewBrandKit] = useState({
    name: '',
    colors: {
      primary: '#3b82f6',
      secondary: '#ef4444',
      background: '#ffffff',
      text: '#1f2937'
    },
    fontFamily: 'Inter'
  })

  const handleCreateBrandKit = () => {
    if (!newBrandKit.name) {
      alert('Please enter a brand kit name')
      return
    }
    
    const created = createBrandKit(newBrandKit)
    onBrandingChange(created)
    setIsCreatingNew(false)
    setNewBrandKit({
      name: '',
      colors: {
        primary: '#3b82f6',
        secondary: '#ef4444',
        background: '#ffffff',
        text: '#1f2937'
      },
      fontFamily: 'Inter'
    })
  }

  const fonts = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Montserrat',
    'Lato',
    'Poppins'
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Branding</h3>
        <button
          onClick={() => setIsCreatingNew(true)}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-primary text-white rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          New Kit
        </button>
      </div>

      {isCreatingNew && (
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Create Brand Kit</h4>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={newBrandKit.name}
                onChange={(e) => setNewBrandKit({...newBrandKit, name: e.target.value})}
                placeholder="My Brand Kit"
                className="w-full p-2 border border-gray-200 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Colors</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-muted mb-1">Primary</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={newBrandKit.colors.primary}
                      onChange={(e) => setNewBrandKit({
                        ...newBrandKit,
                        colors: {...newBrandKit.colors, primary: e.target.value}
                      })}
                      className="w-8 h-8 rounded border border-gray-200"
                    />
                    <input
                      type="text"
                      value={newBrandKit.colors.primary}
                      onChange={(e) => setNewBrandKit({
                        ...newBrandKit,
                        colors: {...newBrandKit.colors, primary: e.target.value}
                      })}
                      className="flex-1 p-1 text-xs border border-gray-200 rounded"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1">Secondary</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={newBrandKit.colors.secondary}
                      onChange={(e) => setNewBrandKit({
                        ...newBrandKit,
                        colors: {...newBrandKit.colors, secondary: e.target.value}
                      })}
                      className="w-8 h-8 rounded border border-gray-200"
                    />
                    <input
                      type="text"
                      value={newBrandKit.colors.secondary}
                      onChange={(e) => setNewBrandKit({
                        ...newBrandKit,
                        colors: {...newBrandKit.colors, secondary: e.target.value}
                      })}
                      className="flex-1 p-1 text-xs border border-gray-200 rounded"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Font</label>
              <select
                value={newBrandKit.fontFamily}
                onChange={(e) => setNewBrandKit({...newBrandKit, fontFamily: e.target.value})}
                className="w-full p-2 border border-gray-200 rounded-lg"
              >
                {fonts.map(font => (
                  <option key={font} value={font}>{font}</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCreateBrandKit}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-blue-700"
              >
                Create
              </button>
              <button
                onClick={() => setIsCreatingNew(false)}
                className="flex-1 border border-gray-200 py-2 px-4 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Brand Kits */}
      <div className="space-y-3">
        {brandKits.length > 0 ? (
          brandKits.map((kit) => (
            <div
              key={kit.brandKitId}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                brandKit?.brandKitId === kit.brandKitId
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onBrandingChange(kit)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{kit.name}</h4>
                <div className="flex gap-1">
                  <div
                    className="w-4 h-4 rounded-full border border-gray-200"
                    style={{ backgroundColor: kit.colors.primary }}
                  ></div>
                  <div
                    className="w-4 h-4 rounded-full border border-gray-200"
                    style={{ backgroundColor: kit.colors.secondary }}
                  ></div>
                </div>
              </div>
              <p className="text-sm text-muted">{kit.fontFamily} • {Object.keys(kit.colors).length} colors</p>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Palette className="w-12 h-12 text-muted mx-auto mb-4" />
            <p className="text-muted mb-4">No brand kits yet</p>
            <button
              onClick={() => setIsCreatingNew(true)}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Create Your First Brand Kit
            </button>
          </div>
        )}
      </div>

      {brandKit && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h4 className="font-medium text-green-900 mb-2">Selected: {brandKit.name}</h4>
          <div className="text-sm text-green-700">
            <div className="flex items-center gap-2 mb-1">
              <span>Colors:</span>
              {Object.entries(brandKit.colors).map(([key, color]) => (
                <div
                  key={key}
                  className="w-4 h-4 rounded border border-green-200"
                  style={{ backgroundColor: color }}
                  title={`${key}: ${color}`}
                ></div>
              ))}
            </div>
            <div>Font: {brandKit.fontFamily}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BrandingControls