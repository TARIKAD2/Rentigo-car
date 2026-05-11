import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home/Home';
import Cars from '../pages/Cars/Cars';
import CarDetail from '../pages/CarDetail/CarDetail';
import Booking from '../pages/Booking/Booking';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Profile from '../pages/Profile/Profile';
import MyBookings from '../pages/MyBookings/MyBookings';
import Landlord from '../pages/Landlord/Landlord';
import MyCars from '../pages/MyCars/MyCars';
import BookingSuccess from '../pages/BookingSuccess/BookingSuccess';
import ProtectedRoute from '../components/ui/ProtectedRoute/ProtectedRoute';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cars" element={<Cars />} />
      <Route path="/cars/:id" element={<CarDetail />} />
      <Route path="/booking/:id" element={<Booking />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/landlord" element={<Landlord />} />
      <Route path="/booking-success" element={<BookingSuccess />} />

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
        path="/my-cars"
        element={
          <ProtectedRoute role="owner">
            <MyCars />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;