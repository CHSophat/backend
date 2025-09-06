const express = require('express');
const router = express.Router();
const controller = require('../controllers/programmingCodeController');

// CRUD
router.post('/', controller.createProgrammingCode);       // Create
router.get('/', controller.getAllProgrammingCode);        // Read all
router.get('/:id', controller.getProgrammingCodeById);    // Read one
router.put('/:id', controller.updateProgrammingCode);     // Update
router.delete('/:id', controller.deleteProgrammingCode);  // Delete

module.exports = router;
