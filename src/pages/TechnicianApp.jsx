import React, { useState } from 'react'
import { 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Navigation,
  Camera,
  Wrench,
  FileText,
  Phone,
  MessageCircle
} from 'lucide-react'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'

export default function TechnicianApp() {
  const [activeJob, setActiveJob] = useState(null)
  const [jobNotes, setJobNotes] = useState('')

  const todaysJobs = [
    {
      id: 'job-1',
      customer: 'Sarah Johnson',
      address: '123 Oak Street, Downtown',
      service: 'HVAC Repair',
      priority: 'High',
      status: 'Next',
      estimatedTime: '2 hours',
      arrivalTime: '10:00 AM',
      description: 'AC unit not cooling properly',
      equipment: 'Central Air Unit #AC-001',
      phone: '(555) 123-4567'
    },
    {
      id: 'job-2',
      customer: 'Robert Chen',
      address: '456 Pine Avenue, Midtown',
      service: 'Plumbing Maintenance',
      priority: 'Medium',
      status: 'Scheduled',
      estimatedTime: '1.5 hours',
      arrivalTime: '2:00 PM',
      description: 'Routine pipe inspection',
      equipment: 'Main Water Line #PL-003',
      phone: '(555) 234-5678'
    }
  ]

  const completedJobs = [
    {
      id: 'job-c1',
      customer: 'Emily Davis',
      service: 'Electrical Repair',
      completedAt: '8:30 AM',
      notes: 'Circuit breaker replaced successfully'
    }
  ]

  const handleStartJob = (job) => {
    setActiveJob(job)
  }

  const handleCompleteJob = () => {
    setActiveJob(null)
    setJobNotes('')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-heading1 font-semibold text-neutral-900">Technician Dashboard</h1>
        <p className="mt-2 text-body1 text-neutral-500">
          Welcome back, Mike! You have {todaysJobs.length} jobs scheduled for today.
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 text-center">
          <Clock className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">On Schedule</h3>
          <p className="text-body2 text-neutral-500">Next job in 15 minutes</p>
        </Card>

        <Card className="p-6 text-center">
          <CheckCircle className="h-8 w-8 text-success mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">Completed</h3>
          <p className="text-body2 text-neutral-500">{completedJobs.length} jobs today</p>
        </Card>

        <Card className="p-6 text-center">
          <Navigation className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">Optimized Route</h3>
          <p className="text-body2 text-neutral-500">42.8 miles total</p>
        </Card>
      </div>

      {/* Active Job */}
      {activeJob && (
        <Card className="p-6 border-l-4 border-l-primary">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-heading2 font-semibold text-neutral-900">Active Job</h2>
            <StatusBadge status="In Progress" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-heading3 font-semibold text-neutral-900">{activeJob.customer}</h3>
                <p className="text-body1 text-neutral-500">{activeJob.service}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-neutral-500" />
                  <span className="text-body2 text-neutral-900">{activeJob.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-neutral-500" />
                  <span className="text-body2 text-neutral-900">{activeJob.phone}</span>
                </div>
              </div>

              <div className="p-3 bg-neutral-100 rounded-md">
                <p className="text-body2 text-neutral-900 font-medium">Problem Description:</p>
                <p className="text-body2 text-neutral-600">{activeJob.description}</p>
                <p className="text-caption text-neutral-500 mt-1">Equipment: {activeJob.equipment}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-body2 font-medium text-neutral-900 mb-2">
                  Job Notes
                </label>
                <textarea
                  rows={4}
                  value={jobNotes}
                  onChange={(e) => setJobNotes(e.target.value)}
                  className="w-full border border-neutral-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Add notes about the service..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="btn-outline flex items-center justify-center space-x-2">
                  <Camera className="h-4 w-4" />
                  <span>Take Photo</span>
                </button>
                <button className="btn-outline flex items-center justify-center space-x-2">
                  <Wrench className="h-4 w-4" />
                  <span>Inventory</span>
                </button>
              </div>

              <button 
                onClick={handleCompleteJob}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>Complete Job</span>
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Today's Jobs */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-6">Today's Schedule</h2>
        <div className="space-y-4">
          {todaysJobs.map(job => (
            <div key={job.id} className="border border-neutral-100 rounded-lg p-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-4">
                    <h3 className="text-heading3 font-semibold text-neutral-900">{job.customer}</h3>
                    <StatusBadge status={job.priority} />
                    <StatusBadge status={job.status} />
                  </div>
                  
                  <p className="text-body1 text-neutral-600">{job.service}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-body2 text-neutral-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{job.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{job.arrivalTime} ({job.estimatedTime})</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>{job.phone}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-100 rounded-md">
                    <p className="text-body2 text-neutral-700">{job.description}</p>
                    <p className="text-caption text-neutral-500 mt-1">Equipment: {job.equipment}</p>
                  </div>
                </div>
                
                <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                  <button 
                    onClick={() => handleStartJob(job)}
                    className="btn-primary text-sm flex items-center justify-center space-x-1"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Start Job</span>
                  </button>
                  <button className="btn-outline text-sm flex items-center justify-center space-x-1">
                    <Navigation className="h-4 w-4" />
                    <span>Navigate</span>
                  </button>
                  <button className="btn-outline text-sm flex items-center justify-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>Contact</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Completed Jobs */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-6">Completed Today</h2>
        {completedJobs.length > 0 ? (
          <div className="space-y-3">
            {completedJobs.map(job => (
              <div key={job.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <div>
                    <p className="text-body2 font-medium text-neutral-900">{job.customer}</p>
                    <p className="text-caption text-neutral-500">{job.service} - {job.completedAt}</p>
                  </div>
                </div>
                <button className="btn-outline text-sm">View Details</button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
            <p className="text-body1 text-neutral-500">No completed jobs yet today</p>
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button className="btn-outline flex flex-col items-center space-y-2 p-4">
          <Wrench className="h-6 w-6" />
          <span className="text-sm">Inventory</span>
        </button>
        <button className="btn-outline flex flex-col items-center space-y-2 p-4">
          <FileText className="h-6 w-6" />
          <span className="text-sm">Reports</span>
        </button>
        <button className="btn-outline flex flex-col items-center space-y-2 p-4">
          <Camera className="h-6 w-6" />
          <span className="text-sm">Photo</span>
        </button>
        <button className="btn-outline flex flex-col items-center space-y-2 p-4">
          <AlertCircle className="h-6 w-6" />
          <span className="text-sm">Emergency</span>
        </button>
      </div>
    </div>
  )
}