const express = require('express');
const { createBooking, cancelBooking, getBooking } = require('../controllers/bookings.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/:id', protect, getBooking);
router.patch('/:id/cancel', protect, cancelBooking);

module.exports = router;
