const express = require('express');
const { getMe, updateDetails, getUserBookings } = require('../controllers/users.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/me', getMe);
router.put('/me', updateDetails);
router.get('/me/bookings', getUserBookings);

module.exports = router;
