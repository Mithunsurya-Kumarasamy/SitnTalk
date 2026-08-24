const MenuItem = require('../models/MenuItem');

const getMenuItems = async (req, res, next) => {
  try {
    const items = await MenuItem.find({});
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

const getMenuItemById = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (item) {
      res.json({ success: true, data: item });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};

const getFeaturedItems = async (req, res, next) => {
  try {
    const items = await MenuItem.find({ featured: true });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

const getItemsByCategory = async (req, res, next) => {
  try {
    const items = await MenuItem.find({ category: req.params.category });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

const createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

const updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (item) {
      res.json({ success: true, data: item });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};

const deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (item) {
      res.json({ success: true, message: 'Menu item removed' });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = { getMenuItems, getMenuItemById, getFeaturedItems, getItemsByCategory, createMenuItem, updateMenuItem, deleteMenuItem };
