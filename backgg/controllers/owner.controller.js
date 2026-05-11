const Car = require('../models/Car');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

// @desc    Get owner statistics
// @route   GET /api/owner/stats
// @access  Private (Owner/Admin)
exports.getOwnerStats = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });
    const carIds = cars.map(car => car._id);

    const totalCars = cars.length;
    const totalBookings = await Booking.countDocuments({ car: { $in: carIds } });
    const pendingBookings = await Booking.countDocuments({ 
      car: { $in: carIds },
      status: 'pending' 
    });
    const confirmedBookings = await Booking.countDocuments({ 
      car: { $in: carIds },
      status: 'confirmed' 
    });
    const totalReviews = await Review.countDocuments({ car: { $in: carIds } });

    res.status(200).json({
      success: true,
      data: {
        totalCars,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        totalReviews
      }
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get owner cars
// @route   GET /api/owner/cars
// @access  Private (Owner/Admin)
exports.getOwnerCars = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });
    res.status(200).json({ success: true, count: cars.length, data: cars });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get owner bookings
// @route   GET /api/owner/bookings
// @access  Private (Owner/Admin)
exports.getOwnerBookings = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });
    const carIds = cars.map(car => car._id);

    const bookings = await Booking.find({ car: { $in: carIds } })
      .populate('user', 'name email')
      .populate('car', 'brand model image');

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get owner reviews
// @route   GET /api/owner/reviews
// @access  Private (Owner/Admin)
exports.getOwnerReviews = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user.id });
    const carIds = cars.map(car => car._id);

    const reviews = await Review.find({ car: { $in: carIds } })
      .populate('user', 'name email')
      .populate('car', 'brand model');

    res.status(200).json({ success: true, count: reviews.length, data: reviews });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
