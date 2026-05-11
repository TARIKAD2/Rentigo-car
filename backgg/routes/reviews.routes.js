const express = require('express');
const {
  addReview,
  getReviews,
  updateReview,
  deleteReview
} = require('../controllers/reviews.controller');
const { protect, admin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', getReviews);

router.use(protect);
router.post('/', addReview);
router.put('/:id', updateReview);
router.delete('/:id', deleteReview);

module.exports = router;
