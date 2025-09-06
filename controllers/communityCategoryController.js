const Category = require('../models/communityCategoryModel');

// Create
exports.createCategory = async (req, res) => {
  try {
    const { community_id, name, description } = req.body;
    const newCategory = await Category.createCategory(community_id, name, description);
    res.status(201).json({ success: true, data: newCategory });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.getAllCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: category });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get categories by community
exports.getCategoriesByCommunity = async (req, res) => {
  try {
    const categories = await Category.getCategoriesByCommunity(req.params.community_id);
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update
exports.updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updated = await Category.updateCategory(req.params.id, name, description);
    if (!updated) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete
exports.deleteCategory = async (req, res) => {
  try {
    await Category.deleteCategory(req.params.id);
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
