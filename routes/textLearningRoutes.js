const express = require('express');
const router = express.Router();
const controller = require('../controllers/textLearningController');

// CRUD
router.post('/', controller.createTextLearning);       // Create
router.get('/', controller.getAllTextLearning);        // Read all
router.get('/:id', controller.getTextLearningById);    // Read one
router.put('/:id', controller.updateTextLearning);     // Update
router.delete('/:id', controller.deleteTextLearning);  // Delete

module.exports = router;
