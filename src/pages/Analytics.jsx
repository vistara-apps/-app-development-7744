import React from 'react'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign,
  Target,
  Award,
  Calendar,
  BarChart3
} from 'lucide-react'
import Card from '../components/Card'

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-heading1 font-semibold text-neutral-900">Analytics</h1>
        <p className="mt-1 text-body1 text-neutral-500">
          Performance insights and business intelligence
        </p>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Revenue (MTD)</p>
              <p className="text-heading2 font-semibold text-neutral-900">$124,500</p>
              <p className="text-caption text-success">↑ 18% vs last month</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Target className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">First-Time Fix Rate</p>
              <p className="text-heading2 font-semibold text-neutral-900">87%</p>
              <p className="text-caption text-success">↑ 5% vs last month</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Avg Response Time</p>
              <p className="text-heading2 font-semibold text-neutral-900">2.4 hrs</p>
              <p className="text-caption text-success">↓ 12% improved</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-caption text-neutral-500">Customer Satisfaction</p>
              <p className="text-heading2 font-semibold text-neutral-900">4.8/5</p>
              <p className="text-caption text-success">↑ 0.3 improved</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Revenue Trend</h2>
          <div className="bg-neutral-100 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-neutral-400 mx-auto mb-2" />
              <p className="text-body1 text-neutral-500">Revenue chart visualization</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Job Distribution</h2>
          <div className="bg-neutral-100 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-neutral-400 mx-auto mb-2" />
              <p className="text-body1 text-neutral-500">Service type distribution</p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Technician Performance</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">Mike Rodriguez</span>
              <span className="text-body2 font-medium text-neutral-900">94% efficiency</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">Lisa Thompson</span>
              <span className="text-body2 font-medium text-neutral-900">91% efficiency</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '91%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">David Wilson</span>
              <span className="text-body2 font-medium text-neutral-900">88% efficiency</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: '88%' }}></div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Service Types</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">HVAC Services</span>
              <span className="text-body2 font-medium text-neutral-900">45%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">Plumbing</span>
              <span className="text-body2 font-medium text-neutral-900">28%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">Electrical</span>
              <span className="text-body2 font-medium text-neutral-900">18%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body2 text-neutral-900">Other</span>
              <span className="text-body2 font-medium text-neutral-900">9%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Monthly Goals</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-body2 text-neutral-900">Revenue Target</span>
                <span className="text-body2 font-medium text-neutral-900">83%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '83%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-body2 text-neutral-900">Jobs Completed</span>
                <span className="text-body2 font-medium text-neutral-900">76%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '76%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-body2 text-neutral-900">Customer Satisfaction</span>
                <span className="text-body2 font-medium text-neutral-900">96%</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '96%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Insights */}
      <Card className="p-6">
        <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">AI-Powered Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-body1 font-medium text-neutral-900">Optimization Opportunities</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  Route optimization could save 15% more travel time
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  Predictive maintenance could prevent 3 emergency calls this month
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-success rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  Skill-based assignments improving first-time fix rates
                </span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-body1 font-medium text-neutral-900">Trending Patterns</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  HVAC service requests peak on Mondays and Fridays
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  Customer satisfaction highest for morning appointments
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-success rounded-full mt-2"></div>
                <span className="text-body2 text-neutral-600">
                  Revenue growth accelerating in commercial segment
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}