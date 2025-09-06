const express = require('express');
const router = express.Router();
const controller = require('../controllers/documentationController');

// CRUD Endpoints
router.post('/', controller.createDocumentation);        // Create
router.get('/', controller.getAllDocumentation);         // Read all
router.get('/:id', controller.getDocumentationById);     // Read one
router.put('/:id', controller.updateDocumentation);      // Update
router.delete('/:id', controller.deleteDocumentation);   // Delete

module.exports = router;
