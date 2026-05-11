const express = require('express');
const {
  getBookings,
  getBooking,
  createBooking,
  updateBookingStatus,
  deleteBooking
} = require('../controllers/bookings.controller');
const { protect, admin, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/', createBooking);
router.get('/:id', getBooking);
router.delete('/:id', deleteBooking); // User can cancel own, admin can delete any

router.get('/', getBookings); // Controller handles filtering per role
router.put('/:id/status', authorizeRoles('owner', 'admin'), updateBookingStatus);

module.exports = router;
