import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Routes from './pages/Routes'
import Technicians from './pages/Technicians'
import Schedule from './pages/Schedule'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  
  const renderPage = () => {
    switch (currentPage) {
      case 'routes':
        return <Routes />
      case 'technicians':
        return <Technicians />
      case 'schedule':
        return <Schedule />
      default:
        return <Dashboard />
    }
  }
  
  return (
    <div className="App">
      {renderPage()}
    </div>
  )
}

export default App