// Mock data for demonstration
export const mockJobs = [
  {
    id: 'JOB-001',
    title: 'HVAC System Maintenance',
    customer: 'Acme Corporation',
    location: '123 Business Ave, Downtown',
    address: '123 Business Avenue, Downtown District',
    time: '9:00 AM - 11:00 AM',
    scheduledTime: 'Today, 9:00 AM',
    status: 'in-progress',
    technician: 'Mike Johnson',
    assignedTechnician: 'Mike Johnson',
    serviceType: 'HVAC Maintenance',
    description: 'Quarterly maintenance check for main HVAC system including filter replacement, duct inspection, and system calibration.',
    priority: 'medium',
    estimatedDuration: '2 hours'
  },
  {
    id: 'JOB-002',
    title: 'Emergency Plumbing Repair',
    customer: 'Downtown Restaurant',
    location: '456 Main St, City Center',
    address: '456 Main Street, City Center',
    time: '11:30 AM - 1:00 PM',
    scheduledTime: 'Today, 11:30 AM',
    status: 'scheduled',
    technician: 'Sarah Chen',
    assignedTechnician: 'Sarah Chen',
    serviceType: 'Plumbing Repair',
    description: 'Urgent repair needed for kitchen sink backup causing operational disruption.',
    priority: 'high',
    estimatedDuration: '1.5 hours'
  },
  {
    id: 'JOB-003',
    title: 'Electrical Panel Inspection',
    customer: 'Office Complex',
    location: '789 Corporate Blvd, Suburb',
    address: '789 Corporate Boulevard, Suburb',
    time: '2:00 PM - 3:30 PM',
    scheduledTime: 'Today, 2:00 PM',
    status: 'scheduled',
    technician: 'David Wilson',
    assignedTechnician: null,
    serviceType: 'Electrical Inspection',
    description: 'Annual electrical panel inspection and safety compliance check.',
    priority: 'low',
    estimatedDuration: '1.5 hours'
  },
  {
    id: 'JOB-004',
    title: 'Fire System Testing',
    customer: 'Hotel Grande',
    location: '321 Luxury Lane, Uptown',
    address: '321 Luxury Lane, Uptown',
    time: '4:00 PM - 5:30 PM',
    scheduledTime: 'Today, 4:00 PM',
    status: 'completed',
    technician: 'Mike Johnson',
    assignedTechnician: 'Mike Johnson',
    serviceType: 'Fire Safety',
    description: 'Monthly fire suppression system testing and alarm verification.',
    priority: 'medium',
    estimatedDuration: '1.5 hours'
  }
]

export const mockTechnicians = [
  {
    id: 'TECH-001',
    name: 'Mike Johnson',
    avatar: null,
    status: 'in-progress',
    rating: 4.8,
    completedJobs: 156,
    location: 'Downtown District',
    nextAvailable: '3:00 PM',
    skills: ['HVAC', 'Electrical', 'Plumbing', 'Fire Safety'],
    phone: '+1 (555) 123-4567',
    currentJob: 'JOB-001'
  },
  {
    id: 'TECH-002',
    name: 'Sarah Chen',
    avatar: null,
    status: 'scheduled',
    rating: 4.9,
    completedJobs: 203,
    location: 'City Center',
    nextAvailable: '1:00 PM',
    skills: ['Plumbing', 'HVAC', 'General Maintenance'],
    phone: '+1 (555) 234-5678',
    currentJob: null
  },
  {
    id: 'TECH-003',
    name: 'David Wilson',
    avatar: null,
    status: 'scheduled',
    rating: 4.7,
    completedJobs: 134,
    location: 'Suburb',
    nextAvailable: '2:00 PM',
    skills: ['Electrical', 'Fire Safety', 'Security Systems'],
    phone: '+1 (555) 345-6789',
    currentJob: null
  },
  {
    id: 'TECH-004',
    name: 'Lisa Rodriguez',
    avatar: null,
    status: 'completed',
    rating: 4.9,
    completedJobs: 189,
    location: 'Eastside',
    nextAvailable: 'Tomorrow, 8:00 AM',
    skills: ['HVAC', 'Refrigeration', 'General Maintenance'],
    phone: '+1 (555) 456-7890',
    currentJob: null
  }
]

export const mockStats = [
  {
    title: 'Active Jobs',
    value: '24',
    change: '+12% from yesterday',
    changeType: 'positive'
  },
  {
    title: 'Available Technicians',
    value: '8',
    change: '2 on break',
    changeType: 'neutral'
  },
  {
    title: 'Completion Rate',
    value: '94%',
    change: '+3% this week',
    changeType: 'positive'
  },
  {
    title: 'Avg. Response Time',
    value: '18 min',
    change: '-5 min improvement',
    changeType: 'positive'
  }
]