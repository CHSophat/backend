const Course = require('../models/courseModel');

// Create
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, member_id, duration, start_date, end_date, status } = req.body;
    const newCourse = await Course.createCourse(title, description, category, member_id, duration, start_date, end_date, status);
    res.status(201).json({ success: true, data: newCourse });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.getAllCourses();
    res.json({ success: true, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get by ID
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.getCourseById(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, data: course });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update
exports.updateCourse = async (req, res) => {
  try {
    const { title, description, category, duration, start_date, end_date, status } = req.body;
    const updatedCourse = await Course.updateCourse(req.params.id, title, description, category, duration, start_date, end_date, status);
    if (!updatedCourse) return res.status(404).json({ success: false, message: 'Course not found' });
    res.json({ success: true, data: updatedCourse });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete
exports.deleteCourse = async (req, res) => {
  try {
    await Course.deleteCourse(req.params.id);
    res.json({ success: true, message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
