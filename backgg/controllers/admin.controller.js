const User = require('../models/User');
const Car = require('../models/Car');
const Booking = require('../models/Booking');

// @desc    Get admin statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCars = await Car.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({ status: 'pending' });
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });
    const completedBookings = await Booking.countDocuments({ status: 'completed' });

    const availableCars = await Car.countDocuments({ available: true });
    const unavailableCars = await Car.countDocuments({ available: false });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalCars,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        cancelledBookings,
        completedBookings,
        availableCars,
        unavailableCars
      }
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
