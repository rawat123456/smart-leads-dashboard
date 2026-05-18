import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'
import Leads from '../pages/Leads'
import LeadDetails from '../pages/LeadDetails'
import NotFound from '../pages/NotFound'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/leads" element={<Leads />} />

      <Route path="/leads/:id" element={<LeadDetails />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes