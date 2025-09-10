import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Check } from 'lucide-react'

const TemplateSelector = ({ selectedTemplate, onTemplateSelect }) => {
  const { videoTemplates } = useApp()

  return (
    <div className="p-6">
      <h3 className="font-semibold mb-4">Choose Template</h3>
      
      <div className="grid grid-cols-1 gap-4">
        {videoTemplates.map((template) => (
          <div
            key={template.id}
            className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all ${
              selectedTemplate?.id === template.id
                ? 'border-primary bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => onTemplateSelect(template)}
          >
            {selectedTemplate?.id === template.id && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
            
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                <div className={`w-12 h-16 bg-gray-300 rounded ${
                  template.layoutType === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'
                }`}></div>
              </div>
              
              <div className="flex-1">
                <h4 className="font-medium text-text mb-1">{template.name}</h4>
                <p className="text-sm text-muted mb-2">
                  {template.layoutType === 'vertical' ? 'Vertical (9:16)' : 'Horizontal (16:9)'}
                </p>
                <div className="flex flex-wrap gap-1">
                  {template.zones.map((zone, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-xs rounded-full text-gray-700"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedTemplate && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h4 className="font-medium text-green-900 mb-2">Selected: {selectedTemplate.name}</h4>
          <p className="text-sm text-green-700">
            This template includes {selectedTemplate.zones.join(', ')} zones and is optimized for {' '}
            {selectedTemplate.layoutType === 'vertical' ? 'social media stories and shorts' : 'YouTube and presentations'}.
          </p>
        </div>
      )}
    </div>
  )
}

export default TemplateSelector