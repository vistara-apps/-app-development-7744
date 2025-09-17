import React, { useState } from 'react'
import AppShell from '../components/layout/AppShell'
import JobCard from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import { 
  Search, 
  Filter, 
  Plus, 
  MapPin, 
  Route as RouteIcon,
  Calendar,
  Users
} from 'lucide-react'
import { mockJobs } from '../data/mockData'

const Routes = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  
  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.customer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || job.status === filterStatus
    return matchesSearch && matchesFilter
  })
  
  const statusCounts = {
    all: mockJobs.length,
    scheduled: mockJobs.filter(j => j.status === 'scheduled').length,
    'in-progress': mockJobs.filter(j => j.status === 'in-progress').length,
    completed: mockJobs.filter(j => j.status === 'completed').length
  }
  
  return (
    <AppShell currentPage="routes">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="heading1 text-neutral-900">Routes & Jobs</h1>
            <p className="body1 text-neutral-500 mt-1">
              Manage routes, optimize schedules, and track job progress.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="outline" size="md">
              <RouteIcon className="h-4 w-4 mr-2" />
              Optimize All Routes
            </Button>
            <Button variant="primary" size="md">
              <Plus className="h-4 w-4 mr-2" />
              Create Job
            </Button>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="p-4 text-center">
            <Calendar className="h-6 w-6 text-primary mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{statusCounts.scheduled}</p>
            <p className="text-sm text-neutral-500">Scheduled</p>
          </Card>
          <Card className="p-4 text-center">
            <Users className="h-6 w-6 text-accent mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{statusCounts['in-progress']}</p>
            <p className="text-sm text-neutral-500">In Progress</p>
          </Card>
          <Card className="p-4 text-center">
            <MapPin className="h-6 w-6 text-success mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">{statusCounts.completed}</p>
            <p className="text-sm text-neutral-500">Completed</p>
          </Card>
          <Card className="p-4 text-center">
            <RouteIcon className="h-6 w-6 text-neutral-500 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-neutral-900">12</p>
            <p className="text-sm text-neutral-500">Active Routes</p>
          </Card>
        </div>
        
        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <Input
                icon={Search}
                placeholder="Search jobs, customers, or locations..."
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
                  {status === 'all' ? 'All Jobs' : status.replace('-', ' ')}
                  <span className="ml-1 text-xs">({statusCounts[status]})</span>
                </Button>
              ))}
            </div>
          </div>
        </Card>
        
        {/* Jobs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        
        {filteredJobs.length === 0 && (
          <Card className="p-12 text-center">
            <RouteIcon className="h-12 w-12 text-neutral-500 mx-auto mb-4" />
            <h3 className="heading3 text-neutral-900 mb-2">No jobs found</h3>
            <p className="text-neutral-500 mb-4">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filters.' 
                : 'Create your first job to get started.'}
            </p>
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Create New Job
            </Button>
          </Card>
        )}
      </div>
    </AppShell>
  )
}

export default Routes