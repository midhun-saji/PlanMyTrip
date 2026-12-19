import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import TourPackagesPage from './pages/TourPackagesPage'
import PackageDetailsPage from './pages/PackageDetailsPage'
import AgenciesPage from './pages/AgenciesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

import LoginPage from './pages/LoginPage'
import CustomerRegisterPage from './pages/CustomerRegisterPage'
import AgencyRegisterPage from './pages/AgencyRegisterPage'

import CustomerDashboard from './pages/dashboard/CustomerDashboard'
import AgencyDashboard from './pages/dashboard/AgencyDashboard'
import AdminDashboard from './pages/dashboard/AdminDashboard'

function PublicLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/packages" element={<TourPackagesPage />} />
          <Route path="/packages/:id" element={<PackageDetailsPage />} />
          <Route path="/agencies" element={<AgenciesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/customer" element={<CustomerRegisterPage />} />
        <Route path="/register/agency" element={<AgencyRegisterPage />} />

        <Route path="/dashboard/customer/*" element={<CustomerDashboard />} />
        <Route path="/dashboard/agency/*" element={<AgencyDashboard />} />
        <Route path="/dashboard/admin/*" element={<AdminDashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
