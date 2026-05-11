const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  car_id: {
    type: mongoose.Schema.ObjectId,
    ref: 'Car',
    required: true
  },
  start_date: {
    type: Date,
    required: [true, 'Please add a start date']
  },
  end_date: {
    type: Date,
    required: [true, 'Please add an end date']
  },
  total_price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', BookingSchema);
