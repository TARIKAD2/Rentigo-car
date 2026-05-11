const Booking = require('../models/Booking');
const Car = require('../models/Car');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { car_id, start_date, end_date } = req.body;

    const car = await Car.findById(car_id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    const requestedStart = new Date(start_date);
    const requestedEnd = new Date(end_date);

    if (requestedEnd <= requestedStart) {
      return res.status(400).json({ success: false, message: 'End date must be after start date' });
    }

    // Availability check
    const overlappingBookings = await Booking.find({
      car_id,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { start_date: { $lte: requestedEnd }, end_date: { $gte: requestedStart } }
      ]
    });

    if (overlappingBookings.length > 0) {
      return res.status(400).json({ success: false, message: 'Car is already booked for these dates' });
    }

    // Price calculation
    const days = Math.ceil((requestedEnd - requestedStart) / (1000 * 60 * 60 * 24));
    const total_price = days * car.price_per_day;

    const booking = await Booking.create({
      user_id: req.user.id,
      car_id,
      start_date: requestedStart,
      end_date: requestedEnd,
      total_price
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get user bookings
// @route   GET /api/users/me/bookings
// @access  Private
// NOTE: I'll also add a separate endpoint for this in users controller/routes, but for now logic is here.
// Actually, I'll export it here to be used in users routes or booking routes
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user_id: req.user.id }).populate('car_id', 'name brand images location');
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Cancel booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Make sure user owns booking or is admin
    if (booking.user_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Booking is already cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('car_id', 'name brand images location');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Make sure user owns booking or is admin
    if (booking.user_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this booking' });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
