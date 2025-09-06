const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');

// Create a new scholarship
router.post('/', scholarshipController.createScholarship);

// Get all scholarships
router.get('/', scholarshipController.getAllScholarships);

// Get scholarship by ID
router.get('/:id', scholarshipController.getScholarshipById);

// Update scholarship by ID
router.put('/:id', scholarshipController.updateScholarship);

// Delete scholarship by ID
router.delete('/:id', scholarshipController.deleteScholarship);

module.exports = router;
