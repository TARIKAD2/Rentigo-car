import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home/Home';
import Cars from '../pages/Cars/Cars';
import CarDetail from '../pages/CarDetail/CarDetail';
import Booking from '../pages/Booking/Booking';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Profile from '../pages/Profile/Profile';
import MyBookings from '../pages/MyBookings/MyBookings';
import BookingSuccess from '../pages/BookingSuccess/BookingSuccess';
import ProtectedRoute from '../components/ui/ProtectedRoute/ProtectedRoute';

// Admin Pages
import AdminLayout from '../components/layout/AdminLayout/AdminLayout';
import AdminDashboard from '../pages/AdminDashboard/AdminDashboard';
import AdminCars from '../pages/Admin/AdminCars/AdminCars';
import AdminBookings from '../pages/Admin/AdminBookings/AdminBookings';
import AdminUsers from '../pages/Admin/AdminUsers/AdminUsers';
import AdminReviews from '../pages/Admin/AdminReviews/AdminReviews';

// Owner Pages
import OwnerLayout from '../components/layout/OwnerLayout/OwnerLayout';
import OwnerDashboard from '../pages/Owner/OwnerDashboard';
import OwnerCars from '../pages/Owner/OwnerCars';
import OwnerBookings from '../pages/Owner/OwnerBookings';
import OwnerReviews from '../pages/Owner/OwnerReviews';

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/cars" element={<Cars />} />
      <Route path="/cars/:id" element={<CarDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/booking-success" element={<BookingSuccess />} />

      {/* Protected User Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/booking/:id"
        element={
          <ProtectedRoute>
            <Booking />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="cars" element={<AdminCars />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="reviews" element={<AdminReviews />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Owner Routes */}
      <Route
        path="/owner/*"
        element={
          <ProtectedRoute role="owner">
            <OwnerLayout>
              <Routes>
                <Route path="dashboard" element={<OwnerDashboard />} />
                <Route path="cars" element={<OwnerCars />} />
                <Route path="bookings" element={<OwnerBookings />} />
                <Route path="reviews" element={<OwnerReviews />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </OwnerLayout>
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;