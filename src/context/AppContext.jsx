import React, { createContext, useContext, useReducer } from 'react'
import { format, addDays, subDays } from 'date-fns'

const AppContext = createContext()

const initialState = {
  user: {
    name: 'John Admin',
    role: 'Admin',
    avatar: 'JA'
  },
  jobs: [
    {
      id: 'job-1',
      customerId: 'cust-1',
      customerName: 'Sarah Johnson',
      address: '123 Oak Street, Downtown',
      serviceType: 'HVAC Repair',
      priority: 'High',
      status: 'Scheduled',
      scheduledTime: format(new Date(), 'yyyy-MM-dd HH:mm'),
      estimatedDuration: 120,
      assignedTechnician: 'tech-1',
      technicianName: 'Mike Rodriguez',
      description: 'AC unit not cooling properly',
      equipment: 'Central Air Unit #AC-001'
    },
    {
      id: 'job-2',
      customerId: 'cust-2',
      customerName: 'Robert Chen',
      address: '456 Pine Avenue, Midtown',
      serviceType: 'Plumbing Maintenance',
      priority: 'Medium',
      status: 'In Progress',
      scheduledTime: format(subDays(new Date(), 1), 'yyyy-MM-dd HH:mm'),
      estimatedDuration: 90,
      assignedTechnician: 'tech-2',
      technicianName: 'Lisa Thompson',
      description: 'Routine pipe inspection and cleaning',
      equipment: 'Main Water Line #PL-003'
    },
    {
      id: 'job-3',
      customerId: 'cust-3',
      customerName: 'Emily Davis',
      address: '789 Elm Drive, Uptown',
      serviceType: 'Electrical Repair',
      priority: 'High',
      status: 'Completed',
      scheduledTime: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm'),
      completionTime: format(subDays(new Date(), 2), 'yyyy-MM-dd HH:mm'),
      estimatedDuration: 60,
      assignedTechnician: 'tech-3',
      technicianName: 'David Wilson',
      description: 'Circuit breaker replacement',
      equipment: 'Main Electrical Panel #EL-005'
    }
  ],
  technicians: [
    {
      id: 'tech-1',
      name: 'Mike Rodriguez',
      skills: ['HVAC', 'Refrigeration'],
      status: 'Available',
      currentLocation: { lat: 40.7128, lon: -74.0060 },
      activeJobs: 1,
      completedToday: 2,
      avatar: 'MR'
    },
    {
      id: 'tech-2',
      name: 'Lisa Thompson',
      skills: ['Plumbing', 'Water Systems'],
      status: 'On Job',
      currentLocation: { lat: 40.7589, lon: -73.9851 },
      activeJobs: 1,
      completedToday: 1,
      avatar: 'LT'
    },
    {
      id: 'tech-3',
      name: 'David Wilson',
      skills: ['Electrical', 'Smart Systems'],
      status: 'Available',
      currentLocation: { lat: 40.7505, lon: -73.9934 },
      activeJobs: 0,
      completedToday: 3,
      avatar: 'DW'
    }
  ],
  customers: [
    {
      id: 'cust-1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '(555) 123-4567',
      address: '123 Oak Street, Downtown',
      serviceHistory: 5,
      status: 'Active'
    },
    {
      id: 'cust-2',
      name: 'Robert Chen',
      email: 'robert.chen@email.com',
      phone: '(555) 234-5678',
      address: '456 Pine Avenue, Midtown',
      serviceHistory: 8,
      status: 'Active'
    },
    {
      id: 'cust-3',
      name: 'Emily Davis',
      email: 'emily.davis@email.com',
      phone: '(555) 345-6789',
      address: '789 Elm Drive, Uptown',
      serviceHistory: 3,
      status: 'Active'
    }
  ],
  routes: [
    {
      id: 'route-1',
      technicianId: 'tech-1',
      technicianName: 'Mike Rodriguez',
      jobs: ['job-1'],
      optimizedOrder: [1],
      totalDistance: '12.5 miles',
      estimatedTime: '2.5 hours',
      status: 'Optimized'
    },
    {
      id: 'route-2',
      technicianId: 'tech-2',
      technicianName: 'Lisa Thompson',
      jobs: ['job-2'],
      optimizedOrder: [1],
      totalDistance: '8.3 miles',
      estimatedTime: '1.5 hours',
      status: 'In Progress'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_JOB_STATUS':
      return {
        ...state,
        jobs: state.jobs.map(job =>
          job.id === action.payload.jobId
            ? { ...job, status: action.payload.status }
            : job
        )
      }
    case 'ADD_JOB':
      return {
        ...state,
        jobs: [...state.jobs, action.payload]
      }
    case 'UPDATE_TECHNICIAN_STATUS':
      return {
        ...state,
        technicians: state.technicians.map(tech =>
          tech.id === action.payload.technicianId
            ? { ...tech, status: action.payload.status }
            : tech
        )
      }
    case 'OPTIMIZE_ROUTES':
      return {
        ...state,
        routes: state.routes.map(route => ({
          ...route,
          status: 'Optimized',
          optimizedOrder: route.jobs.map((_, index) => index + 1)
        }))
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}