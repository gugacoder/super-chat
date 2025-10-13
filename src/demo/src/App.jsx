import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TrainingPage from './pages/TrainingPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/analytics-dashboard" element={<DashboardPage />} />
        <Route path="/whatsapp-recruitment" element={<div className="p-8 text-center">Em desenvolvimento...</div>} />
        <Route path="/report-humanization" element={<div className="p-8 text-center">Em desenvolvimento...</div>} />
        <Route path="/attendance-assistant" element={<div className="p-8 text-center">Em desenvolvimento...</div>} />
        <Route path="/matching-system" element={<div className="p-8 text-center">Em desenvolvimento...</div>} />
      </Routes>
    </Router>
  )
}

export default App
