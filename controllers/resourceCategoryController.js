const ResourceCategory = require('../models/resourceCategoryModel');

exports.createCategory = async (req, res) => {
  try {
    const { name, major_type } = req.body;
    const category = await ResourceCategory.create({ name, major_type });
    res.status(201).json({ success: true, category });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await ResourceCategory.findAll();
    res.json({ success: true, categories });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getCategoryById = async (req, res) => {
  try {
    const category = await ResourceCategory.findById(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, category });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { name, major_type } = req.body;
    const category = await ResourceCategory.update(req.params.id, { name, major_type });
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, category });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await ResourceCategory.delete(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, message: 'Category deleted', category });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
