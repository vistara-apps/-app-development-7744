import React from 'react'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'
import Button from '../ui/Button'
import { MapPin, Clock, User, Wrench, AlertCircle } from 'lucide-react'

const JobCard = ({ job }) => {
  const priorityColors = {
    high: 'text-error',
    medium: 'text-accent',
    low: 'text-success'
  }
  
  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="heading3 text-neutral-900">{job.title}</h3>
            <StatusBadge status={job.status} />
          </div>
          
          {job.priority !== 'low' && (
            <div className="flex items-center space-x-1 mb-2">
              <AlertCircle className={`h-4 w-4 ${priorityColors[job.priority]}`} />
              <span className={`text-sm font-medium capitalize ${priorityColors[job.priority]}`}>
                {job.priority} Priority
              </span>
            </div>
          )}
        </div>
        
        <div className="text-right mt-2 sm:mt-0">
          <p className="text-sm text-neutral-500">Job #{job.id}</p>
          <p className="text-sm font-medium text-neutral-900">{job.estimatedDuration}</p>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <User className="h-4 w-4" />
          <span>{job.customer}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <MapPin className="h-4 w-4" />
          <span className="truncate">{job.address}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <Clock className="h-4 w-4" />
          <span>{job.scheduledTime}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-neutral-500">
          <Wrench className="h-4 w-4" />
          <span>{job.serviceType}</span>
        </div>
      </div>
      
      <div className="mb-4">
        <h4 className="font-medium text-neutral-900 mb-2">Problem Description</h4>
        <p className="text-sm text-neutral-500">{job.description}</p>
      </div>
      
      {job.assignedTechnician && (
        <div className="mb-4 p-3 bg-neutral-100/50 rounded-lg">
          <p className="text-sm text-neutral-500">Assigned to:</p>
          <p className="font-medium text-neutral-900">{job.assignedTechnician}</p>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
        <Button variant="primary" size="sm" className="flex-1 sm:flex-none">
          {job.status === 'scheduled' ? 'Start Job' : 'View Details'}
        </Button>
        <Button variant="outline" size="sm">
          {job.assignedTechnician ? 'Reassign' : 'Assign Technician'}
        </Button>
      </div>
    </Card>
  )
}

export default JobCard