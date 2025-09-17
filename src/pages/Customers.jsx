import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Phone, 
  Mail,
  MapPin,
  History
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'

export default function Customers() {
  const { state } = useApp()
  const { customers } = state
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-heading1 font-semibold text-neutral-900">Customers</h1>
          <p className="mt-1 text-body1 text-neutral-500">
            Manage your customer relationships
          </p>
        </div>
        <button className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Search */}
      <Card className="p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-neutral-100 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </Card>

      {/* Customers List */}
      <div className="grid gap-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <h3 className="text-heading3 font-semibold text-neutral-900">{customer.name}</h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-success mr-1.5" />
                    {customer.status}
                  </span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-neutral-500" />
                    <p className="text-body2 text-neutral-900">{customer.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-neutral-500" />
                    <p className="text-body2 text-neutral-900">{customer.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-neutral-500 mt-0.5" />
                  <p className="text-body2 text-neutral-900">{customer.address}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <History className="h-4 w-4 text-neutral-500" />
                  <div>
                    <p className="text-body2 text-neutral-900">{customer.serviceHistory} services</p>
                    <p className="text-caption text-neutral-500">Service history</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 lg:mt-0 lg:ml-6 flex space-x-2">
                <button className="btn-outline text-sm">
                  View History
                </button>
                <button className="btn-primary text-sm">
                  Schedule Service
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <Card className="p-12 text-center">
          <Users className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
          <h3 className="text-heading3 font-medium text-neutral-900 mb-2">No customers found</h3>
          <p className="text-body1 text-neutral-500">
            {searchTerm 
              ? 'Try adjusting your search criteria.'
              : 'Get started by adding your first customer.'
            }
          </p>
        </Card>
      )}
    </div>
  )
}