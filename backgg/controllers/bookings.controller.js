const Booking = require('../models/Booking');
const Car = require('../models/Car');

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private (User/Owner/Admin)
exports.getBookings = async (req, res) => {
  try {
    let query;

    if (req.user.role === 'admin') {
      // Admin sees everything
      query = Booking.find();
    } else if (req.user.role === 'owner') {
      // Owner sees bookings for their cars
      // First find car IDs owned by this user
      const cars = await Car.find({ owner: req.user.id });
      const carIds = cars.map(car => car._id);
      query = Booking.find({ car: { $in: carIds } });
    } else {
      // Regular user sees only their own bookings
      query = Booking.find({ user: req.user.id });
    }

    const bookings = await query
      .populate('user', 'name email')
      .populate({
        path: 'car',
        select: 'brand model image pricePerDay owner'
      });

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate('car');
    
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check if user is booking owner, car owner, or admin
    const isBookingOwner = booking.user._id.toString() === req.user.id;
    const isCarOwner = booking.car.owner.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isBookingOwner && !isCarOwner && !isAdmin) {
      return res.status(401).json({ success: false, message: 'Not authorized to view this booking' });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { 
      carId, 
      startDate, 
      endDate, 
      firstName, 
      lastName, 
      phone, 
      city, 
      paymentMethod 
    } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Calculate total days
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    // Calculate total price
    const totalPrice = totalDays * car.price;

    const booking = await Booking.create({
      user: req.user.id,
      car: carId,
      startDate,
      endDate,
      totalDays,
      totalPrice,
      firstName,
      lastName,
      phone,
      city,
      paymentMethod
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private (Owner/Admin)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const booking = await Booking.findById(req.params.id).populate('car');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check if user is car owner or admin
    const isCarOwner = booking.car.owner.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isCarOwner && !isAdmin) {
      return res.status(401).json({ success: false, message: 'Not authorized to update status' });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Delete/Cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check ownership or admin
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await booking.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
