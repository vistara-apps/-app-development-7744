import React, { useState } from 'react'
import AppShell from '../components/layout/AppShell'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import StatusBadge from '../components/ui/StatusBadge'
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Filter,
  Clock,
  MapPin
} from 'lucide-react'
import { mockJobs, mockTechnicians } from '../data/mockData'

const Schedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState('day') // day, week, month
  
  // Mock schedule data for the current day
  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ]
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }
  
  const navigateDate = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + direction)
    setCurrentDate(newDate)
  }
  
  // Mock function to get jobs for a time slot
  const getJobsForTimeSlot = (timeSlot) => {
    const slotHour = parseInt(timeSlot.split(':')[0])
    return mockJobs.filter(job => {
      const jobHour = parseInt(job.time.split(':')[0])
      return Math.abs(jobHour - slotHour) < 2
    })
  }
  
  return (
    <AppShell currentPage="schedule">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="heading1 text-neutral-900">Schedule</h1>
            <p className="body1 text-neutral-500 mt-1">
              Plan and manage technician schedules and job assignments.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="outline" size="md">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="primary" size="md">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Job
            </Button>
          </div>
        </div>
        
        {/* Calendar Navigation */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => navigateDate(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="heading2 text-neutral-900 min-w-0">
                {formatDate(currentDate)}
              </h2>
              <Button variant="outline" size="sm" onClick={() => navigateDate(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex space-x-2">
              {['day', 'week', 'month'].map((viewType) => (
                <Button
                  key={viewType}
                  variant={view === viewType ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setView(viewType)}
                  className="capitalize"
                >
                  {viewType}
                </Button>
              ))}
            </div>
          </div>
        </Card>
        
        {/* Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Technicians Column */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <h3 className="heading3 mb-4">Technicians</h3>
              <div className="space-y-3">
                {mockTechnicians.map((tech) => (
                  <div key={tech.id} className="flex items-center justify-between p-3 bg-neutral-100/50 rounded-lg">
                    <div>
                      <p className="font-medium text-neutral-900">{tech.name}</p>
                      <p className="text-sm text-neutral-500">{tech.location}</p>
                    </div>
                    <StatusBadge status={tech.status} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
          
          {/* Schedule Timeline */}
          <div className="lg:col-span-3">
            <Card className="p-4">
              <h3 className="heading3 mb-4">Daily Schedule</h3>
              <div className="space-y-2">
                {timeSlots.map((timeSlot) => {
                  const jobs = getJobsForTimeSlot(timeSlot)
                  return (
                    <div key={timeSlot} className="border border-neutral-100 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-neutral-500" />
                          <span className="font-medium text-neutral-900">{timeSlot}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {jobs.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {jobs.map((job) => (
                            <div key={job.id} className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <StatusBadge status={job.status} />
                                <span className="text-xs text-neutral-500">#{job.id}</span>
                              </div>
                              <h4 className="font-medium text-neutral-900 text-sm mb-1">
                                {job.title}
                              </h4>
                              <div className="space-y-1">
                                <div className="flex items-center space-x-1 text-xs text-neutral-500">
                                  <MapPin className="h-3 w-3" />
                                  <span className="truncate">{job.customer}</span>
                                </div>
                                <p className="text-xs text-neutral-500">
                                  Assigned to: {job.assignedTechnician || 'Unassigned'}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4 text-neutral-500">
                          <p className="text-sm">No jobs scheduled</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
        
        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="heading3 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Button variant="outline" className="h-16 flex-col">
              <CalendarIcon className="h-6 w-6 mb-2" />
              <span className="text-sm">Bulk Schedule</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col">
              <Clock className="h-6 w-6 mb-2" />
              <span className="text-sm">Optimize Times</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col">
              <MapPin className="h-6 w-6 mb-2" />
              <span className="text-sm">Route Planning</span>
            </Button>
            <Button variant="outline" className="h-16 flex-col">
              <Plus className="h-6 w-6 mb-2" />
              <span className="text-sm">Emergency Job</span>
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}

export default Schedule