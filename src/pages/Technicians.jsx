import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  MapPin, 
  CheckCircle,
  Clock
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatusBadge from '../components/StatusBadge'
import Card from '../components/Card'

export default function Technicians() {
  const { state } = useApp()
  const { technicians } = state
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTechnicians = technicians.filter(tech =>
    tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tech.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-heading1 font-semibold text-neutral-900">Technicians</h1>
          <p className="mt-1 text-body1 text-neutral-500">
            Manage your field service team
          </p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Technician</span>
        </button>
      </div>

      {/* Search */}
      <Card className="p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search technicians..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-neutral-100 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </Card>

      {/* Technicians Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTechnicians.map((tech) => (
          <Card key={tech.id} className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-medium">
                {tech.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-heading3 font-semibold text-neutral-900">{tech.name}</h3>
                <StatusBadge status={tech.status} className="mt-1" />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-body2 font-medium text-neutral-900 mb-1">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {tech.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-neutral-100">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-neutral-500" />
                  <div>
                    <p className="text-caption text-neutral-500">Active Jobs</p>
                    <p className="text-body2 font-medium text-neutral-900">{tech.activeJobs}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <div>
                    <p className="text-caption text-neutral-500">Completed Today</p>
                    <p className="text-body2 font-medium text-neutral-900">{tech.completedToday}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <MapPin className="h-4 w-4 text-neutral-500" />
                <p className="text-caption text-neutral-500">
                  Last Location: {tech.currentLocation.lat.toFixed(4)}, {tech.currentLocation.lon.toFixed(4)}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-100">
              <button className="w-full btn-outline text-sm">
                View Details
              </button>
            </div>
          </Card>
        ))}
      </div>

      {filteredTechnicians.length === 0 && (
        <Card className="p-12 text-center">
          <UserCheck className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-heading3 font-medium text-neutral-900 mb-2">No technicians found</h3>
          <p className="text-body1 text-neutral-500">
            {searchTerm 
              ? 'Try adjusting your search criteria.'
              : 'Get started by adding your first technician.'
            }
          </p>
        </Card>
      )}
    </div>
  )
}