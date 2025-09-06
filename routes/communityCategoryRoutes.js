import express from 'express';
const router = express.Router();
import  * as categoryController from '../controllers/communityCategoryController.js';
// Create
router.post('/', categoryController.createCategory);

// Get all
router.get('/', categoryController.getAllCategories);

// Get by ID
router.get('/:id', categoryController.getCategoryById);

// Get categories by community_id
router.get('/community/:community_id', categoryController.getCategoriesByCommunity);

// Update
router.put('/:id', categoryController.updateCategory);

// Delete
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
