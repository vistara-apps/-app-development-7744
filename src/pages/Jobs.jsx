import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Clock,
  User,
  MoreVertical
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import Card from '../components/Card'

export default function Jobs() {
  const { state, dispatch } = useApp()
  const { jobs } = state
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.serviceType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || job.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusOptions = ['All', 'Scheduled', 'In Progress', 'Completed', 'Cancelled', 'On Hold']

  const handleStatusUpdate = (jobId, newStatus) => {
    dispatch({
      type: 'UPDATE_JOB_STATUS',
      payload: { jobId, status: newStatus }
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-heading1 font-semibold text-neutral-900">Jobs</h1>
          <p className="mt-1 text-body1 text-neutral-500">
            Manage and track all service jobs
          </p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Job</span>
        </button>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-100 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-neutral-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-neutral-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Jobs List */}
      <div className="grid gap-4">
        {filteredJobs.map((job) => (
          <Card key={job.id} className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 space-y-3 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-4">
                <div>
                  <h3 className="text-heading3 font-semibold text-neutral-900">{job.customerName}</h3>
                  <p className="text-body2 text-neutral-500">{job.serviceType}</p>
                  <StatusBadge status={job.priority} className="mt-1" />
                </div>
                
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-neutral-500 mt-0.5" />
                  <div>
                    <p className="text-body2 text-neutral-900">{job.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <Clock className="h-4 w-4 text-neutral-500 mt-0.5" />
                  <div>
                    <p className="text-body2 text-neutral-900">
                      {new Date(job.scheduledTime).toLocaleDateString()}
                    </p>
                    <p className="text-caption text-neutral-500">
                      {new Date(job.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <User className="h-4 w-4 text-neutral-500 mt-0.5" />
                  <div>
                    <p className="text-body2 text-neutral-900">{job.technicianName}</p>
                    <p className="text-caption text-neutral-500">{job.estimatedDuration} min</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 lg:mt-0 lg:ml-6 flex items-center space-x-4">
                <StatusBadge status={job.status} />
                <div className="relative">
                  <button className="p-1 rounded-md hover:bg-neutral-100">
                    <MoreVertical className="h-4 w-4 text-neutral-500" />
                  </button>
                </div>
              </div>
            </div>
            
            {job.description && (
              <div className="mt-4 p-3 bg-neutral-100 rounded-md">
                <p className="text-body2 text-neutral-900">{job.description}</p>
                {job.equipment && (
                  <p className="text-caption text-neutral-500 mt-1">Equipment: {job.equipment}</p>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card className="p-12 text-center">
          <Briefcase className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-heading3 font-medium text-neutral-900 mb-2">No jobs found</h3>
          <p className="text-body1 text-neutral-500">
            {searchTerm || statusFilter !== 'All' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by creating your first job.'
            }
          </p>
        </Card>
      )}
    </div>
  )
}