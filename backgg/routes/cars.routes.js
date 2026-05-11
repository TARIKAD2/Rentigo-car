const express = require('express');
const {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar,
  addReview,
  getReviews,
  getMyCars
} = require('../controllers/cars.controller');

const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.get('/my-cars', protect, authorize('owner', 'admin'), getMyCars);

router
  .route('/')
  .get(getCars)
  .post(protect, authorize('owner', 'admin'), upload.array('images', 5), createCar);

router
  .route('/:id')
  .get(getCar)
  .put(protect, authorize('owner', 'admin'), updateCar)
  .delete(protect, authorize('owner', 'admin'), deleteCar);

router
  .route('/:id/reviews')
  .get(getReviews)
  .post(protect, addReview);

module.exports = router;
