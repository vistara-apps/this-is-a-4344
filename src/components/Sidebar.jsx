import React from 'react'
import { useApp } from '../contexts/AppContext'
import { 
  Home, 
  Video, 
  Palette, 
  FolderOpen, 
  Settings,
  Sparkles
} from 'lucide-react'

const Sidebar = () => {
  const { activeView, setActiveView } = useApp()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'editor', label: 'Create Video', icon: Video },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'branding', label: 'Brand Kits', icon: Palette },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <aside className="w-64 bg-surface border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-text">VidSpark AI</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive 
                      ? 'bg-primary text-white shadow-sm' 
                      : 'text-muted hover:text-text hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-sm font-medium text-text">Creator Plan</div>
          <div className="text-xs text-muted">42/50 videos this month</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-primary h-2 rounded-full" style={{width: '84%'}}></div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar