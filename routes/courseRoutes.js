const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');

// REST API routes
router.post('/', courseController.createCourse);      // Create
router.get('/', courseController.getAllCourses);      // Get all
router.get('/:id', courseController.getCourseById);   // Get one
router.put('/:id', courseController.updateCourse);    // Update
router.delete('/:id', courseController.deleteCourse); // Delete

module.exports = router;
