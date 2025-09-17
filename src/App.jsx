import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import Technicians from './pages/Technicians'
import Customers from './pages/Customers'
import Routes as RoutesPage from './pages/Routes'
import Analytics from './pages/Analytics'
import CustomerPortal from './pages/CustomerPortal'
import TechnicianApp from './pages/TechnicianApp'

function App() {
  return (
    <AppProvider>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/technicians" element={<Technicians />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/customer-portal" element={<CustomerPortal />} />
            <Route path="/technician-app" element={<TechnicianApp />} />
          </Routes>
        </AppShell>
      </Router>
    </AppProvider>
  )
}

export default App