import React from 'react'
import { 
  Briefcase, 
  UserCheck, 
  Clock, 
  TrendingUp,
  MapPin,
  AlertCircle,
  CheckCircle,
  Calendar
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import Card from '../components/Card'

export default function Dashboard() {
  const { state } = useApp()
  const { jobs, technicians } = state

  const metrics = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter(job => job.status === 'In Progress').length,
    completedToday: jobs.filter(job => job.status === 'Completed').length,
    availableTechs: technicians.filter(tech => tech.status === 'Available').length
  }

  const upcomingJobs = jobs
    .filter(job => job.status === 'Scheduled')
    .slice(0, 5)

  const activeTechnicians = technicians
    .filter(tech => tech.status === 'On Job')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-heading1 font-semibold text-neutral-900">Dashboard</h1>
        <p className="mt-1 text-body1 text-neutral-500">
          Welcome back! Here's what's happening with your field operations today.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-500">Total Jobs</p>
              <p className="text-2xl font-semibold text-neutral-900">{metrics.totalJobs}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-8 w-8 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-500">Active Jobs</p>
              <p className="text-2xl font-semibold text-neutral-900">{metrics.activeJobs}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-500">Completed Today</p>
              <p className="text-2xl font-semibold text-neutral-900">{metrics.completedToday}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserCheck className="h-8 w-8 text-secondary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-neutral-500">Available Techs</p>
              <p className="text-2xl font-semibold text-neutral-900">{metrics.availableTechs}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Upcoming Jobs */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading3 font-semibold text-neutral-900">Upcoming Jobs</h2>
            <Calendar className="h-5 w-5 text-neutral-500" />
          </div>
          <div className="space-y-4">
            {upcomingJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-3 bg-neutral-100 rounded-md">
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-900">{job.customerName}</p>
                  <p className="text-xs text-neutral-500">{job.serviceType}</p>
                  <div className="flex items-center mt-1 text-xs text-neutral-500">
                    <MapPin className="h-3 w-3 mr-1" />
                    {job.address}
                  </div>
                </div>
                <div className="ml-4 text-right">
                  <StatusBadge status={job.status} />
                  <p className="text-xs text-neutral-500 mt-1">{job.technicianName}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Active Technicians */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading3 font-semibold text-neutral-900">Active Technicians</h2>
            <UserCheck className="h-5 w-5 text-neutral-500" />
          </div>
          <div className="space-y-4">
            {activeTechnicians.map((tech) => (
              <div key={tech.id} className="flex items-center justify-between p-3 bg-neutral-100 rounded-md">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                    {tech.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{tech.name}</p>
                    <p className="text-xs text-neutral-500">{tech.skills.join(', ')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={tech.status} />
                  <p className="text-xs text-neutral-500 mt-1">
                    {tech.completedToday} completed today
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-heading3 font-semibold text-neutral-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button className="btn-primary flex items-center justify-center space-x-2">
            <Briefcase className="h-4 w-4" />
            <span>Create Job</span>
          </button>
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Optimize Routes</span>
          </button>
          <button className="btn-outline flex items-center justify-center space-x-2">
            <UserCheck className="h-4 w-4" />
            <span>Assign Technician</span>
          </button>
          <button className="btn-outline flex items-center justify-center space-x-2">
            <AlertCircle className="h-4 w-4" />
            <span>Emergency Dispatch</span>
          </button>
        </div>
      </Card>
    </div>
  )
}