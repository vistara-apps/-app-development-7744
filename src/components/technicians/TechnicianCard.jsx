import React from 'react'
import Card from '../ui/Card'
import Avatar from '../ui/Avatar'
import StatusBadge from '../ui/StatusBadge'
import Button from '../ui/Button'
import { MapPin, Clock, Phone, Star } from 'lucide-react'

const TechnicianCard = ({ technician }) => {
  return (
    <Card className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-4">
        <Avatar 
          name={technician.name} 
          src={technician.avatar}
          size="lg"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="heading3 text-neutral-900">{technician.name}</h3>
            <StatusBadge status={technician.status} />
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center space-x-2 text-sm text-neutral-500">
              <Star className="h-4 w-4 text-accent" />
              <span>{technician.rating} rating • {technician.completedJobs} jobs completed</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-neutral-500">
              <MapPin className="h-4 w-4" />
              <span>{technician.location}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-neutral-500">
              <Clock className="h-4 w-4" />
              <span>Next available: {technician.nextAvailable}</span>
            </div>
          </div>
          
          <div className="mb-4">
            <h4 className="font-medium text-neutral-900 mb-2">Skills & Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {technician.skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="primary" size="sm" className="flex-1 sm:flex-none">
              Assign Job
            </Button>
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default TechnicianCard