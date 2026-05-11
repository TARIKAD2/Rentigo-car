const Car = require('../models/Car');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
exports.getCars = async (req, res) => {
  try {
    const { location, fuel_type, max_price, transmission } = req.query;

    let query = {};

    if (location) query.location = { $regex: location, $options: 'i' };
    if (fuel_type) query.fuel_type = { $regex: fuel_type, $options: 'i' };
    if (transmission) query.transmission = { $regex: transmission, $options: 'i' };
    if (max_price) query.price_per_day = { $lte: Number(max_price) };

    const cars = await Car.find(query).populate('owner_id', 'name phone rating');

    res.status(200).json({ success: true, count: cars.length, data: cars });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
exports.getCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate('owner_id', 'name phone rating');

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Get reviews for this car
    const reviews = await Review.find({ car_id: req.params.id }).populate('user_id', 'name avatar_url');

    // Attach reviews to the response
    const carData = car.toObject();
    carData.reviewsData = reviews;

    res.status(200).json({ success: true, data: carData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Create new car
// @route   POST /api/cars
// @access  Private/Owner
exports.createCar = async (req, res) => {
  try {
    // Ensure req.body is initialized
    if (!req.body) req.body = {};
    
    console.log('Create Car Request Body:', req.body);
    console.log('Create Car Request Files:', req.files);

    // Verify user is present from protect middleware
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    // Add user to req.body
    req.body.owner_id = req.user.id;

    // Convert strings from FormData to numbers if necessary
    if (req.body.year) req.body.year = Number(req.body.year);
    if (req.body.price_per_day) req.body.price_per_day = Number(req.body.price_per_day);
    if (req.body.seats) req.body.seats = Number(req.body.seats);

    // Final image handling
    let finalImages = [];

    // 1. Check for uploaded files
    if (req.files && req.files.length > 0) {
      finalImages = req.files.map(file => `/uploads/cars/${file.filename}`);
    } 
    
    // 2. Check for image URLs in body (if no files or in addition to files)
    if (req.body.images) {
      let bodyImages = [];
      if (typeof req.body.images === 'string') {
        // Handle single string or JSON string
        if (req.body.images.startsWith('[') && req.body.images.endsWith(']')) {
          try {
            bodyImages = JSON.parse(req.body.images);
          } catch (e) {
            bodyImages = [req.body.images];
          }
        } else {
          bodyImages = [req.body.images];
        }
      } else if (Array.isArray(req.body.images)) {
        bodyImages = req.body.images;
      }

      // Filter and only keep valid strings (prevent [ {} ] cast errors)
      bodyImages.forEach(img => {
        if (typeof img === 'string' && img.length > 0 && img !== '[object Object]' && img !== '[ {} ]') {
          finalImages.push(img);
        }
      });
    }

    // Assign back to req.body.images
    req.body.images = [...new Set(finalImages)]; // Unique values

    console.log('Final Images Array:', req.body.images);

    // Final check for images
    if (req.body.images.length === 0) {
      return res.status(400).json({ success: false, message: 'Please upload at least one valid image of the car.' });
    }

    const car = await Car.create(req.body);

    res.status(201).json({ success: true, data: car });
  } catch (err) {
    console.error('Error in createCar:', err);
    
    let message = err.message;
    if (err.name === 'ValidationError') {
      message = Object.values(err.errors).map(val => val.message).join(', ');
    } else if (err.code === 11000) {
      message = 'Duplicate field value entered';
    }

    res.status(400).json({ success: false, message: message });
  }
};

// @desc    Get current user's cars
// @route   GET /api/cars/my-cars
// @access  Private/Owner
exports.getMyCars = async (req, res) => {
  try {
    const cars = await Car.find({ owner_id: req.user.id });
    res.status(200).json({ success: true, count: cars.length, data: cars });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update car
// @route   PUT /api/cars/:id
// @access  Private/Owner
exports.updateCar = async (req, res) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Make sure user is car owner or admin
    if (car.owner_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'User not authorized to update this car' });
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: car });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private/Owner
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Make sure user is car owner or admin
    if (car.owner_id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'User not authorized to delete this car' });
    }

    await car.deleteOne();

    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Add review
// @route   POST /api/cars/:id/reviews
// @access  Private
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const carId = req.params.id;

    // Check if car exists
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Check if user has completed booking for this car
    const bookings = await Booking.find({
      car_id: carId,
      user_id: req.user.id,
      status: 'completed'
    });

    if (bookings.length === 0 && req.user.role !== 'admin') {
      return res.status(400).json({ 
        success: false, 
        message: 'You must have a completed booking for this car to leave a review' 
      });
    }

    const review = await Review.create({
      car_id: carId,
      user_id: req.user.id,
      rating,
      comment
    });

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get reviews for a car
// @route   GET /api/cars/:id/reviews
// @access  Public
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ car_id: req.params.id }).populate('user_id', 'name avatar_url');
    res.status(200).json({ success: true, count: reviews.length, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
