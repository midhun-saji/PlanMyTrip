import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import { fetchCatalog } from './store/slices/catalogSlice';
import { fetchBookings } from './store/slices/bookingSlice';
import { fetchFeedback } from './store/slices/feedbackSlice';
import { fetchCustomers } from './store/slices/usersSlice';
import { syncCurrentUser } from './store/slices/authSlice';

import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import TourPackagesPage from './pages/TourPackagesPage';
import PackageDetailsPage from './pages/PackageDetailsPage';
import AgenciesPage from './pages/AgenciesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import LoginPage from './pages/LoginPage';
import CustomerRegisterPage from './pages/CustomerRegisterPage';

import CustomerDashboard from './pages/dashboard/CustomerDashboard';
import AgencyDashboard from './pages/dashboard/AgencyDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';

function PublicLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function ProtectedRoute({ allowedRole, children }) {
  const user = useSelector((state) => state.auth.user);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={`/dashboard/${user.role}`} replace />;
  }
  return children;
}

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCatalog());
    dispatch(fetchBookings());
    dispatch(fetchFeedback());
    dispatch(fetchCustomers());
    dispatch(syncCurrentUser());
  }, [dispatch]);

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

        <Route
          path="/dashboard/customer/*"
          element={
            <ProtectedRoute allowedRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/agency/*"
          element={
            <ProtectedRoute allowedRole="agency">
              <AgencyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin/*"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
