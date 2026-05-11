const express = require('express');
const {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar
} = require('../controllers/cars.controller');
const { protect, admin, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

const upload = require('../middleware/upload.middleware');

router.get('/', getCars);
router.get('/:id', getCar);

// Role authorized routes
router.post('/', protect, authorizeRoles('owner', 'admin'), upload.single('image'), createCar);
router.put('/:id', protect, authorizeRoles('owner', 'admin'), upload.single('image'), updateCar);
router.delete('/:id', protect, authorizeRoles('owner', 'admin'), deleteCar);

// Upload image route
router.post('/upload', protect, authorizeRoles('owner', 'admin'), upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Please upload a file' });
  }
  res.status(200).json({
    success: true,
    data: `/uploads/cars/${req.file.filename}`
  });
});

module.exports = router;
