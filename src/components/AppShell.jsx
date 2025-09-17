import React, { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { 
  Menu, 
  X, 
  Home, 
  Briefcase, 
  Users, 
  UserCheck, 
  Route, 
  BarChart3,
  Globe,
  Smartphone,
  Settings
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Jobs', href: '/jobs', icon: Briefcase },
  { name: 'Technicians', href: '/technicians', icon: UserCheck },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Routes', href: '/routes', icon: Route },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

const portals = [
  { name: 'Customer Portal', href: '/customer-portal', icon: Globe },
  { name: 'Technician App', href: '/technician-app', icon: Smartphone },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { state } = useApp()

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
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-neutral-100">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Route className="w-5 h-5 text-white" />
              </div>
              <span className="text-heading3 font-semibold">RouteCraft AI</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md hover:bg-neutral-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            <div className="space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`
                      flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                      ${isActive 
                        ? 'bg-primary text-white' 
                        : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                      }
                    `}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                )
              })}
            </div>

            <div className="pt-6">
              <h3 className="px-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Quick Access
              </h3>
              <div className="mt-2 space-y-1">
                {portals.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`
                        flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                        ${isActive 
                          ? 'bg-accent text-white' 
                          : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
                        }
                      `}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            </div>
          </nav>

          {/* User info */}
          <div className="border-t border-neutral-100 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                {state.user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 truncate">
                  {state.user.name}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  {state.user.role}
                </p>
              </div>
              <Settings className="w-4 h-4 text-neutral-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 items-center justify-between bg-surface px-4 shadow-sm sm:px-6 lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1 rounded-md hover:bg-neutral-100"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-4 ml-auto">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-neutral-500">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>All systems operational</span>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6 px-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}