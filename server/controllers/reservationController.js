const Reservation = require('../models/Reservation');

const createReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.create(req.body);
    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
};

const getReservationById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (reservation) {
      res.json({ success: true, data: reservation });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};

const updateReservationStatus = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (reservation) {
      res.json({ success: true, data: reservation });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};

const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (reservation) {
      res.json({ success: true, message: 'Reservation removed' });
    } else {
      res.status(404);
      throw new Error('Reservation not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { createReservation, getReservations, getReservationById, updateReservationStatus, deleteReservation };
