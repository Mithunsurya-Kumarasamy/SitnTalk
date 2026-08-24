const express = require('express');
const router = express.Router();
const { createReservation, getReservations, getReservationById, updateReservationStatus, deleteReservation } = require('../controllers/reservationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(createReservation)
  .get(protect, getReservations);

router.route('/:id')
  .get(protect, getReservationById)
  .put(protect, updateReservationStatus)
  .delete(protect, deleteReservation);

module.exports = router;
