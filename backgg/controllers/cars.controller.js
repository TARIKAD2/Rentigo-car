const Car = require('../models/Car');

// @desc    Get all cars (with filters)
// @route   GET /api/cars
// @access  Public
exports.getCars = async (req, res) => {
  try {
    let query;
    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Simple filtering logic
    query = Car.find(reqQuery);

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Default limit
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 100;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    const cars = await query.populate('owner', 'name email');
    res.status(200).json({ success: true, count: cars.length, data: cars });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const Review = require('../models/Review');

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
exports.getCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate('owner', 'name email');
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }
    
    // Fetch reviews for this car
    const reviews = await Review.find({ car: req.params.id }).populate('user', 'name');

    res.status(200).json({ 
      success: true, 
      data: {
        ...car._doc,
        reviews
      } 
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Create car
// @route   POST /api/cars
// @access  Private (Owner/Admin)
exports.createCar = async (req, res) => {
  try {
    // Add owner to req.body
    req.body.owner = req.user.id;

    if (req.file) {
      req.body.image = `/uploads/cars/${req.file.filename}`;
    }

    const car = await Car.create(req.body);
    res.status(201).json({ success: true, data: car });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Update car
// @route   PUT /api/cars/:id
// @access  Private (Owner/Admin)
exports.updateCar = async (req, res) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Make sure user is car owner or admin
    if (car.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this car' });
    }

    if (req.file) {
      req.body.image = `/uploads/cars/${req.file.filename}`;
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({ success: true, data: car });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private (Owner/Admin)
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Make sure user is car owner or admin
    if (car.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to delete this car' });
    }

    await car.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};
