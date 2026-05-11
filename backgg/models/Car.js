const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand']
  },
  model: {
    type: String,
    required: [true, 'Please add a model']
  },
  year: {
    type: Number,
    required: [true, 'Please add a year']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Please add a price per day']
  },
  category: {
    type: String,
    required: [true, 'Please add a category']
  },
  fuelType: {
    type: String,
    required: [true, 'Please add fuel type']
  },
  transmission: {
    type: String,
    required: [true, 'Please add transmission type']
  },
  seats: {
    type: Number,
    required: [true, 'Please add number of seats']
  },
  image: {
    type: String,
    required: [true, 'Please add an image']
  },
  description: {
    type: String
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  available: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Car', CarSchema);
