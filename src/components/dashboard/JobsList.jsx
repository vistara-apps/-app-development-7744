import React from 'react'
import Card from '../ui/Card'
import StatusBadge from '../ui/StatusBadge'
import Avatar from '../ui/Avatar'
import { MapPin, Clock, User } from 'lucide-react'

const JobsList = ({ jobs, title = "Today's Jobs" }) => {
  return (
    <Card className="p-6">
      <h3 className="heading3 mb-4">{title}</h3>
      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job.id} className="border border-neutral-100 rounded-lg p-4 hover:bg-neutral-100/50 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-medium text-neutral-900 truncate">{job.title}</h4>
                  <StatusBadge status={job.status} />
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm text-neutral-500">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span className="truncate">{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{job.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{job.customer}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Avatar 
                  name={job.technician} 
                  size="sm"
                />
                <span className="text-sm text-neutral-500 hidden sm:block">{job.technician}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default JobsList