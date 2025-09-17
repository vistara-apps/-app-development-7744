import React, { useState } from 'react'
import { 
  Home, 
  Route, 
  Users, 
  Calendar, 
  Settings, 
  Menu, 
  X,
  Bell,
  Search
} from 'lucide-react'
import Button from '../ui/Button'
import Avatar from '../ui/Avatar'

const AppShell = ({ children, currentPage = 'dashboard' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  const navigation = [
    { name: 'Dashboard', href: 'dashboard', icon: Home },
    { name: 'Routes & Jobs', href: 'routes', icon: Route },
    { name: 'Technicians', href: 'technicians', icon: Users },
    { name: 'Schedule', href: 'schedule', icon: Calendar },
    { name: 'Settings', href: 'settings', icon: Settings },
  ]
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-neutral-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Route className="h-5 w-5 text-white" />
            </div>
            <span className="heading3 text-neutral-900">RouteCraft AI</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.href
              return (
                <a
                  key={item.name}
                  href="#"
                  className={`
                    group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                    ${isActive 
                      ? 'bg-primary text-white' 
                      : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
                    }
                  `}
                >
                  <Icon className={`
                    mr-3 h-5 w-5 flex-shrink-0
                    ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-900'}
                  `} />
                  {item.name}
                </a>
              )
            })}
          </div>
        </nav>
      </div>
      
      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="bg-surface shadow-sm border-b border-neutral-100">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              
              <div className="hidden sm:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="Search jobs, customers..."
                    className="pl-10 pr-4 py-2 w-80 border border-neutral-100 rounded-md focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar 
                name="John Admin" 
                size="md"
              />
            </div>
          </div>
        </div>
        
        {/* Page content */}
        <main className="p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell