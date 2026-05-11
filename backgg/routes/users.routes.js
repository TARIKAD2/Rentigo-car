const express = require('express');
const {
  getUsers,
  getUser,
  updateUserRole,
  deleteUser,
  updateProfile,
  getMyBookings
} = require('../controllers/users.controller');
const { getMe } = require('../controllers/auth.controller');
const { protect, admin } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/profile', getMe); // wait, getMe is in auth.controller, I'll use it there or here
router.put('/profile', updateProfile);
router.get('/mybookings', getMyBookings);

// Admin only routes
router.use(admin);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id/role', updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;
