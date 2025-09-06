const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

// Create report
router.post('/', reportController.createReport);

// Get all reports
router.get('/', reportController.getAllReports);

// Get report by ID
router.get('/:id', reportController.getReportById);

// Update report status
router.put('/:id/status', reportController.updateReportStatus);

// Delete report
router.delete('/:id', reportController.deleteReport);

module.exports = router;


