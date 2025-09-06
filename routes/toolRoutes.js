const express = require('express');
const router = express.Router();
const controller = require('../controllers/toolController');

// CRUD
router.post('/', controller.createTool);       // Create
router.get('/', controller.getAllTools);       // Read all
router.get('/:id', controller.getToolById);    // Read one
router.put('/:id', controller.updateTool);     // Update
router.delete('/:id', controller.deleteTool);  // Delete

module.exports = router;
