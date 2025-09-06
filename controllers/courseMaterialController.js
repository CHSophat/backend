const CourseMaterial = require('../models/courseMaterialModel');

// Create
exports.createCourseMaterial = async (req, res) => {
  try {
    const { course_id, title, file_url, type } = req.body;
    const newMaterial = await CourseMaterial.createCourseMaterial(course_id, title, file_url, type);
    res.status(201).json({ success: true, data: newMaterial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all
exports.getAllCourseMaterials = async (req, res) => {
  try {
    const materials = await CourseMaterial.getAllCourseMaterials();
    res.json({ success: true, data: materials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get by course
exports.getMaterialsByCourse = async (req, res) => {
  try {
    const materials = await CourseMaterial.getMaterialsByCourse(req.params.course_id);
    res.json({ success: true, data: materials });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get by ID
exports.getCourseMaterialById = async (req, res) => {
  try {
    const material = await CourseMaterial.getCourseMaterialById(req.params.id);
    if (!material) return res.status(404).json({ success: false, message: 'Material not found' });
    res.json({ success: true, data: material });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update
exports.updateCourseMaterial = async (req, res) => {
  try {
    const { title, file_url, type } = req.body;
    const updatedMaterial = await CourseMaterial.updateCourseMaterial(req.params.id, title, file_url, type);
    if (!updatedMaterial) return res.status(404).json({ success: false, message: 'Material not found' });
    res.json({ success: true, data: updatedMaterial });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete
exports.deleteCourseMaterial = async (req, res) => {
  try {
    await CourseMaterial.deleteCourseMaterial(req.params.id);
    res.json({ success: true, message: 'Course material deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
