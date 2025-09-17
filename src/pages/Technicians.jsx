import React, { useState } from 'react'
import AppShell from '../components/layout/AppShell'
import TechnicianCard from '../components/technicians/TechnicianCard'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { 
  Search, 
  UserPlus, 
  Users, 
  Star,
  Clock,
  CheckCircle
} from 'lucide-react'
import { mockTechnicians } from '../data/mockData'

const Technicians = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  
  const filteredTechnicians = mockTechnicians.filter(tech => {
    const matchesSearch = tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tech.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesFilter = filterStatus === 'all' || tech.status === filterStatus
    return matchesSearch && matchesFilter
  })
  
  const statusCounts = {
    all: mockTechnicians.length,
    scheduled: mockTechnicians.filter(t => t.status === 'scheduled').length,
    'in-progress': mockTechnicians.filter(t => t.status === 'in-progress').length,
    completed: mockTechnicians.filter(t => t.status === 'completed').length
  }
  
  const avgRating = (mockTechnicians.reduce((sum, tech) => sum + tech.rating, 0) / mockTechnicians.length).toFixed(1)
  const totalJobs = mockTechnicians.reduce((sum, tech) => sum + tech.completedJobs, 0)
  
  return (
    <AppShell currentPage="technicians">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="heading1 text-neutral-900">Technicians</h1>
            <p className="body1 text-neutral-500 mt-1">
              Manage your field service team and track performance.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="outline" size="md">
              Team Analytics
            </Button>
            <Button variant="primary" size="md">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Technician
            </Button>
          </div>
        </div>
        
        {/* Team Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <Users className="h-6 w-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{mockTechnicians.length}</p>
            <p className="text-sm text-neutral-500">Total Technicians</p>
          </Card>
          <Card className="p-4 text-center">
            <Clock className="h-6 w-6 text-accent mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{statusCounts.scheduled + statusCounts['in-progress']}</p>
            <p className="text-sm text-neutral-500">Currently Active</p>
          </Card>
          <Card className="p-4 text-center">
            <Star className="h-6 w-6 text-success mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{avgRating}</p>
            <p className="text-sm text-neutral-500">Avg Rating</p>
          </Card>
          <Card className="p-4 text-center">
            <CheckCircle className="h-6 w-6 text-neutral-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{totalJobs}</p>
            <p className="text-sm text-neutral-500">Jobs Completed</p>
          </Card>
        </div>
        
        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <Input
                icon={Search}
                placeholder="Search technicians by name or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex space-x-2">
              {['all', 'scheduled', 'in-progress', 'completed'].map((status) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                  className="capitalize"
                >
                  {status === 'all' ? 'All' : status.replace('-', ' ')}
                  <span className="ml-1 text-xs">({statusCounts[status]})</span>
                </Button>
              ))}
            </div>
          </div>
        </Card>
        
        {/* Technicians Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {filteredTechnicians.map((technician) => (
            <TechnicianCard key={technician.id} technician={technician} />
          ))}
        </div>
        
        {filteredTechnicians.length === 0 && (
          <Card className="p-12 text-center">
            <Users className="h-12 w-12 text-neutral-500 mx-auto mb-4" />
            <h3 className="heading3 text-neutral-900 mb-2">No technicians found</h3>
            <p className="text-neutral-500 mb-4">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters.' 
                : 'Add your first technician to get started.'}
            </p>
            <Button variant="primary">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Technician
            </Button>
          </Card>
        )}
      </div>
    </AppShell>
  )
}

export default Technicians