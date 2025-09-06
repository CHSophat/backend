const ProgrammingCode = require('../models/programmingCodeModel');

exports.createProgrammingCode = async (req, res) => {
  try {
    const { category_id, name, description } = req.body;
    const code = await ProgrammingCode.create({ category_id, name, description });
    res.status(201).json({ success: true, code });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllProgrammingCode = async (req, res) => {
  try {
    const codes = await ProgrammingCode.findAll();
    res.json({ success: true, codes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getProgrammingCodeById = async (req, res) => {
  try {
    const code = await ProgrammingCode.findById(req.params.id);
    if (!code) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, code });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateProgrammingCode = async (req, res) => {
  try {
    const { category_id, name, description } = req.body;
    const code = await ProgrammingCode.update(req.params.id, { category_id, name, description });
    if (!code) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, code });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteProgrammingCode = async (req, res) => {
  try {
    const code = await ProgrammingCode.delete(req.params.id);
    if (!code) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully', code });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
