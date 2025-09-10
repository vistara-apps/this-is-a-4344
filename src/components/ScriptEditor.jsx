import React, { useState } from 'react'
import { FileText, Upload, Wand2 } from 'lucide-react'

const ScriptEditor = ({ script, onScriptChange }) => {
  const [isGeneratingScript, setIsGeneratingScript] = useState(false)

  const handleGenerateScript = async () => {
    setIsGeneratingScript(true)
    
    try {
      // Simulate AI script generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const sampleScript = `Welcome to our amazing product demo!

In today's fast-paced world, efficiency is everything. That's why we created this revolutionary solution that will transform how you work.

Our platform offers:
• Seamless integration with your existing tools
• AI-powered automation that saves hours daily  
• Intuitive design that anyone can master

Don't just take our word for it - see the results for yourself. Join thousands of satisfied customers who have already made the switch.

Ready to get started? Click the link below and transform your workflow today!`

      onScriptChange(sampleScript)
    } catch (error) {
      alert('Error generating script: ' + error.message)
    } finally {
      setIsGeneratingScript(false)
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (e) => {
        onScriptChange(e.target.result)
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Script</h3>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-3 py-1 text-sm border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <Upload className="w-4 h-4" />
            Upload
            <input
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <button
            onClick={handleGenerateScript}
            disabled={isGeneratingScript}
            className="flex items-center gap-2 px-3 py-1 text-sm bg-primary text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isGeneratingScript ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            AI Generate
          </button>
        </div>
      </div>

      <textarea
        value={script}
        onChange={(e) => onScriptChange(e.target.value)}
        placeholder="Enter your video script here, or use AI to generate one..."
        className="w-full h-96 p-4 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />

      <div className="mt-4 text-sm text-muted">
        <div className="flex items-center gap-4">
          <span>Words: {script.split(' ').filter(word => word.length > 0).length}</span>
          <span>Characters: {script.length}</span>
          <span>Est. duration: {Math.ceil(script.split(' ').filter(word => word.length > 0).length / 150)}m</span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">💡 Script Tips</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Keep sentences short and clear</li>
          <li>• Use active voice for better engagement</li>
          <li>• Include a strong call-to-action</li>
          <li>• Aim for 150-200 words per minute</li>
        </ul>
      </div>
    </div>
  )
}

export default ScriptEditor