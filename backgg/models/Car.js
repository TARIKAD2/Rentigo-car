const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  owner_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a car name']
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand']
  },
  model: {
    type: String,
    // Optional, can be derived from name
  },
  year: {
    type: Number,
    required: [true, 'Please add a year']
  },
  price_per_day: {
    type: Number,
    required: [true, 'Please add a price per day']
  },
  fuel_type: {
    type: String,
    required: [true, 'Please add fuel type (e.g., Diesel, Essence)']
  },
  transmission: {
    type: String,
    required: [true, 'Please add transmission type (e.g., Auto, Manuelle)']
  },
  location: {
    type: String,
    required: [true, 'Please add a location']
  },
  seats: {
    type: Number,
    required: [true, 'Please add number of seats']
  },
  images: {
    type: [String],
    required: true
  },
  description: {
    type: String
  },
  features: {
    type: [String]
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for price (mapping price_per_day to price for frontend compatibility)
CarSchema.virtual('price').get(function() {
  return this.price_per_day;
});

// Virtual for fuel (mapping fuel_type to fuel for frontend compatibility)
CarSchema.virtual('fuel').get(function() {
  return this.fuel_type;
});

// Virtual for a single image (first one in images array)
CarSchema.virtual('image').get(function() {
  return this.images && this.images.length > 0 ? this.images[0] : null;
});

module.exports = mongoose.model('Car', CarSchema);
