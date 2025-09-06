const Documentation = require('../models/documentationModel');

exports.createDocumentation = async (req, res) => {
  try {
    const { category_id, title, content } = req.body;
    const doc = await Documentation.create({ category_id, title, content });
    res.status(201).json({ success: true, doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllDocumentation = async (req, res) => {
  try {
    const docs = await Documentation.findAll();
    res.json({ success: true, docs });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getDocumentationById = async (req, res) => {
  try {
    const doc = await Documentation.findById(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, doc });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateDocumentation = async (req, res) => {
  try {
    const { category_id, title, content } = req.body;
    const doc = await Documentation.update(req.params.id, { category_id, title, content });
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, doc });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteDocumentation = async (req, res) => {
  try {
    const doc = await Documentation.delete(req.params.id);
    if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully', doc });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
