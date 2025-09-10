import React from 'react'
import { useApp } from '../contexts/AppContext'
import { User, Bell, Search } from 'lucide-react'

const Header = () => {
  const { user, activeView } = useApp()

  const getViewTitle = () => {
    switch (activeView) {
      case 'dashboard':
        return 'Dashboard'
      case 'editor':
        return 'Create Video'
      case 'branding':
        return 'Brand Kits'
      case 'projects':
        return 'Projects'
      case 'settings':
        return 'Settings'
      default:
        return 'VidSpark AI'
    }
  }

  return (
    <header className="h-16 bg-surface border-b border-gray-200 flex items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-semibold text-text">{getViewTitle()}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <button className="relative p-2 text-muted hover:text-text transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium text-text">{user?.email || 'Demo User'}</div>
            <div className="text-xs text-muted">{user?.subscriptionPlan || 'Creator'} Plan</div>
          </div>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header