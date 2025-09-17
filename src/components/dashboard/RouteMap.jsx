import React from 'react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { MapPin, Navigation, MoreHorizontal } from 'lucide-react'

const RouteMap = () => {
  const routes = [
    { id: 1, technician: 'Mike Johnson', jobs: 6, eta: '2:30 PM', status: 'on-track' },
    { id: 2, technician: 'Sarah Chen', jobs: 4, eta: '4:15 PM', status: 'delayed' },
    { id: 3, technician: 'David Wilson', jobs: 5, eta: '3:45 PM', status: 'ahead' },
  ]
  
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="heading3">Live Route Tracking</h3>
        <Button variant="outline" size="sm">
          <Navigation className="h-4 w-4 mr-2" />
          Optimize Routes
        </Button>
      </div>
      
      {/* Mock map area */}
      <div className="bg-neutral-100 rounded-lg h-64 mb-4 flex items-center justify-center">
        <div className="text-center text-neutral-500">
          <MapPin className="h-12 w-12 mx-auto mb-2" />
          <p>Interactive Route Map</p>
          <p className="text-sm">Real-time technician tracking</p>
        </div>
      </div>
      
      {/* Route list */}
      <div className="space-y-3">
        {routes.map((route) => (
          <div key={route.id} className="flex items-center justify-between p-3 bg-neutral-100/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                route.status === 'on-track' ? 'bg-success' :
                route.status === 'delayed' ? 'bg-error' : 'bg-accent'
              }`} />
              <div>
                <p className="font-medium text-neutral-900">{route.technician}</p>
                <p className="text-sm text-neutral-500">{route.jobs} jobs remaining</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-neutral-900">ETA: {route.eta}</p>
              <p className={`text-xs capitalize ${
                route.status === 'on-track' ? 'text-success' :
                route.status === 'delayed' ? 'text-error' : 'text-accent'
              }`}>
                {route.status === 'on-track' ? 'On Track' :
                 route.status === 'delayed' ? 'Delayed' : 'Ahead of Schedule'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default RouteMap