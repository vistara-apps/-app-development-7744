import React from 'react'
import AppShell from '../components/layout/AppShell'
import StatsCard from '../components/dashboard/StatsCard'
import JobsList from '../components/dashboard/JobsList'
import RouteMap from '../components/dashboard/RouteMap'
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Clock,
  Plus
} from 'lucide-react'
import Button from '../components/ui/Button'
import { mockJobs, mockStats } from '../data/mockData'

const Dashboard = () => {
  const todaysJobs = mockJobs.filter(job => 
    job.scheduledTime.includes('Today')
  )
  
  const urgentJobs = mockJobs.filter(job => 
    job.priority === 'high' || job.status === 'in-progress'
  )
  
  return (
    <AppShell currentPage="dashboard">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="heading1 text-neutral-900">Dashboard</h1>
            <p className="body1 text-neutral-500 mt-1">
              Welcome back! Here's what's happening today.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="outline" size="md">
              Generate Report
            </Button>
            <Button variant="primary" size="md">
              <Plus className="h-4 w-4 mr-2" />
              New Job
            </Button>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatsCard 
            title="Active Jobs"
            value="24"
            change="+12% from yesterday"
            changeType="positive"
            icon={Briefcase}
          />
          <StatsCard 
            title="Available Technicians"
            value="8"
            change="2 on break"
            changeType="neutral"
            icon={Users}
          />
          <StatsCard 
            title="Completion Rate"
            value="94%"
            change="+3% this week"
            changeType="positive"
            icon={TrendingUp}
          />
          <StatsCard 
            title="Avg. Response Time"
            value="18 min"
            change="-5 min improvement"
            changeType="positive"
            icon={Clock}
          />
        </div>
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Route Map */}
          <div className="lg:col-span-1">
            <RouteMap />
          </div>
          
          {/* Today's Jobs */}
          <div className="lg:col-span-1">
            <JobsList jobs={todaysJobs} title="Today's Jobs" />
          </div>
        </div>
        
        {/* Urgent Jobs */}
        <div>
          <JobsList jobs={urgentJobs} title="Urgent & In-Progress Jobs" />
        </div>
      </div>
    </AppShell>
  )
}

export default Dashboard