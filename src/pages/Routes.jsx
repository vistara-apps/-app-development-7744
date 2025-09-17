import React from 'react'
import { 
  Navigation, 
  Clock, 
  MapPin,
  TrendingUp,
  Route as RouteIcon,
  Zap
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import Card from '../components/Card'

export default function Routes() {
  const { state, dispatch } = useApp()
  const { routes, technicians } = state

  const handleOptimizeRoutes = () => {
    dispatch({ type: 'OPTIMIZE_ROUTES' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-heading1 font-semibold text-neutral-900">Route Optimization</h1>
          <p className="mt-1 text-body1 text-neutral-500">
            AI-powered route planning for maximum efficiency
          </p>
        </div>
        <button 
          onClick={handleOptimizeRoutes}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Zap className="h-4 w-4" />
          <span>Optimize All Routes</span>
        </button>
      </div>

      {/* Optimization Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Total Travel Time</p>
              <p className="text-heading2 font-semibold text-neutral-900">4.2 hrs</p>
              <p className="text-caption text-success">↓ 28% optimized</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Navigation className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Total Distance</p>
              <p className="text-heading2 font-semibold text-neutral-900">42.8 mi</p>
              <p className="text-caption text-success">↓ 15% optimized</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Efficiency Score</p>
              <p className="text-heading2 font-semibold text-neutral-900">94%</p>
              <p className="text-caption text-success">↑ 12% improved</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Route Visualization */}
      <Card className="p-6">
        <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Route Visualization</h2>
        <div className="bg-neutral-100 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-12 w-12 text-neutral-400 mx-auto mb-2" />
            <p className="text-body1 text-neutral-500">Interactive map visualization</p>
            <p className="text-caption text-neutral-400">Google Maps integration would appear here</p>
          </div>
        </div>
      </Card>

      {/* Routes List */}
      <div className="space-y-4">
        <h2 className="text-heading3 font-semibold text-neutral-900">Today's Routes</h2>
        {routes.map((route) => (
          <Card key={route.id} className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {route.technicianName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="text-heading3 font-semibold text-neutral-900">{route.technicianName}</h3>
                  </div>
                  <StatusBadge status={route.status} />
                </div>
                
                <div className="flex items-center space-x-2">
                  <RouteIcon className="h-4 w-4 text-neutral-500" />
                  <div>
                    <p className="text-body2 text-neutral-900">{route.jobs.length} jobs</p>
                    <p className="text-caption text-neutral-500">Scheduled stops</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Navigation className="h-4 w-4 text-neutral-500" />
                  <div>
                    <p className="text-body2 text-neutral-900">{route.totalDistance}</p>
                    <p className="text-caption text-neutral-500">Total distance</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-neutral-500" />
                  <div>
                    <p className="text-body2 text-neutral-900">{route.estimatedTime}</p>
                    <p className="text-caption text-neutral-500">Estimated time</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 lg:mt-0 lg:ml-6 flex space-x-2">
                <button className="btn-outline text-sm">
                  View Details
                </button>
                <button className="btn-secondary text-sm">
                  Re-optimize
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Insights */}
      <Card className="p-6">
        <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">AI Optimization Insights</h2>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div>
              <p className="text-body2 text-neutral-900 font-medium">Traffic Pattern Analysis</p>
              <p className="text-caption text-neutral-600">
                Routes optimized considering real-time traffic data. Peak congestion avoided on Route 2.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
            <div>
              <p className="text-body2 text-neutral-900 font-medium">Skill-Based Assignment</p>
              <p className="text-caption text-neutral-600">
                HVAC specialist Mike Rodriguez assigned to priority AC repair jobs for optimal efficiency.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-amber-50 rounded-lg">
            <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div>
              <p className="text-body2 text-neutral-900 font-medium">Predictive Scheduling</p>
              <p className="text-caption text-neutral-600">
                Maintenance window identified for equipment #AC-003. Recommend scheduling within 2 weeks.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}