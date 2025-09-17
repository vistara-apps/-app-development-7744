import React, { useState } from 'react'
import { 
  Calendar, 
  MapPin, 
  Clock, 
  User,
  MessageCircle,
  Star,
  CheckCircle,
  Phone
} from 'lucide-react'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'

export default function CustomerPortal() {
  const [selectedService, setSelectedService] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')

  const serviceTypes = [
    'HVAC Repair',
    'HVAC Maintenance', 
    'Plumbing Repair',
    'Plumbing Maintenance',
    'Electrical Repair',
    'Electrical Maintenance'
  ]

  const upcomingAppointments = [
    {
      id: 1,
      service: 'HVAC Maintenance',
      date: '2024-01-15',
      time: '10:00 AM',
      technician: 'Mike Rodriguez',
      status: 'Scheduled',
      eta: '9:45 AM - 10:15 AM'
    }
  ]

  const serviceHistory = [
    {
      id: 1,
      service: 'AC Repair',
      date: '2023-12-10',
      technician: 'Mike Rodriguez',
      status: 'Completed',
      rating: 5,
      notes: 'Replaced faulty compressor, system running efficiently'
    },
    {
      id: 2,
      service: 'Plumbing Maintenance',
      date: '2023-11-22',
      technician: 'Lisa Thompson',
      status: 'Completed',
      rating: 4,
      notes: 'Routine inspection and cleaning completed'
    }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-heading1 font-semibold text-neutral-900">Customer Portal</h1>
        <p className="mt-2 text-body1 text-neutral-500">
          Welcome back, Sarah! Manage your service appointments and track technician status.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 text-center">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">Book Service</h3>
          <p className="text-body2 text-neutral-500 mb-4">Schedule a new appointment</p>
          <button className="btn-primary w-full">Schedule Now</button>
        </Card>

        <Card className="p-6 text-center">
          <MapPin className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">Track Technician</h3>
          <p className="text-body2 text-neutral-500 mb-4">Real-time location updates</p>
          <button className="btn-secondary w-full">Track Now</button>
        </Card>

        <Card className="p-6 text-center">
          <MessageCircle className="h-8 w-8 text-success mx-auto mb-3" />
          <h3 className="text-heading3 font-semibold text-neutral-900 mb-2">Contact Support</h3>
          <p className="text-body2 text-neutral-500 mb-4">Get help when you need it</p>
          <button className="btn-outline w-full">Contact Us</button>
        </Card>
      </div>

      {/* Book New Service */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-6">Book New Service</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-body2 font-medium text-neutral-900 mb-2">
                Service Type
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full border border-neutral-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select a service</option>
                {serviceTypes.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-body2 font-medium text-neutral-900 mb-2">
                Preferred Date
              </label>
              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full border border-neutral-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-body2 font-medium text-neutral-900 mb-2">
              Problem Description
            </label>
            <textarea
              rows={3}
              className="w-full border border-neutral-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Describe the issue you're experiencing..."
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary">
              Request Service
            </button>
          </div>
        </form>
      </Card>

      {/* Upcoming Appointments */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-6">Upcoming Appointments</h2>
        {upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {upcomingAppointments.map(appointment => (
              <div key={appointment.id} className="border border-neutral-100 rounded-lg p-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-4">
                      <h3 className="text-heading3 font-semibold text-neutral-900">
                        {appointment.service}
                      </h3>
                      <StatusBadge status={appointment.status} />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-body2 text-neutral-600">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(appointment.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{appointment.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>{appointment.technician}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-md">
                      <p className="text-body2 text-blue-800 font-medium">
                        Estimated Arrival: {appointment.eta}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-4 lg:mt-0 flex space-x-2">
                    <button className="btn-outline text-sm">
                      Reschedule
                    </button>
                    <button className="btn-primary text-sm flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>Track</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
            <p className="text-body1 text-neutral-500">No upcoming appointments</p>
          </div>
        )}
      </Card>

      {/* Service History */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-6">Service History</h2>
        <div className="space-y-4">
          {serviceHistory.map(service => (
            <div key={service.id} className="border border-neutral-100 rounded-lg p-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-4">
                    <h3 className="text-heading3 font-semibold text-neutral-900">
                      {service.service}
                    </h3>
                    <StatusBadge status={service.status} />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-body2 text-neutral-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(service.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{service.technician}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-accent" />
                      <span>{service.rating}/5 stars</span>
                    </div>
                  </div>

                  {service.notes && (
                    <div className="p-3 bg-neutral-100 rounded-md">
                      <p className="text-body2 text-neutral-700">{service.notes}</p>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 lg:mt-0">
                  <button className="btn-outline text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6">
        <h2 className="text-heading2 font-semibold text-neutral-900 mb-4">Need Help?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-3">
            <Phone className="h-6 w-6 text-primary" />
            <div>
              <p className="text-body2 font-medium text-neutral-900">Emergency Line</p>
              <p className="text-body1 text-primary">(555) 911-HELP</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MessageCircle className="h-6 w-6 text-success" />
            <div>
              <p className="text-body2 font-medium text-neutral-900">Live Chat</p>
              <p className="text-body2 text-neutral-500">Available 24/7</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}