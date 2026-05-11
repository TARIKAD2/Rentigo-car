const express = require('express');
const {
  getOwnerStats,
  getOwnerCars,
  getOwnerBookings,
  getOwnerReviews
} = require('../controllers/owner.controller');
const { protect, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

// All owner routes are protected and require owner or admin role
router.use(protect);
router.use(authorizeRoles('owner', 'admin'));

router.get('/stats', getOwnerStats);
router.get('/cars', getOwnerCars);
router.get('/bookings', getOwnerBookings);
router.get('/reviews', getOwnerReviews);

module.exports = router;
