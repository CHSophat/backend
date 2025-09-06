const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/resourceCategoryController');

// Create new resource category
router.post('/', categoryController.createCategory);

// Get all resource categories
router.get('/', categoryController.getAllCategories);

// Get resource category by ID
router.get('/:id', categoryController.getCategoryById);

// Update resource category
router.put('/:id', categoryController.updateCategory);

// Delete resource category
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
