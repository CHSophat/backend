const Scholarship = require('../models/scholarshipModel');

exports.createScholarship = async (req, res) => {
  try {
    const { category_id, name, provider, eligibility_criteria, application_deadline, link_application } = req.body;
    const scholarship = await Scholarship.create({ category_id, name, provider, eligibility_criteria, application_deadline, link_application });
    res.status(201).json({ success: true, scholarship });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.findAll();
    res.json({ success: true, scholarships });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);
    if (!scholarship) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, scholarship });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateScholarship = async (req, res) => {
  try {
    const { category_id, name, provider, eligibility_criteria, application_deadline, link_application } = req.body;
    const scholarship = await Scholarship.update(req.params.id, { category_id, name, provider, eligibility_criteria, application_deadline, link_application });
    if (!scholarship) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, scholarship });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.delete(req.params.id);
    if (!scholarship) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully', scholarship });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
