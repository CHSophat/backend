const TextLearning = require('../models/textLearningModel');

exports.createTextLearning = async (req, res) => {
  try {
    const { category_id, name, description } = req.body;
    const textLearning = await TextLearning.create({ category_id, name, description });
    res.status(201).json({ success: true, textLearning });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllTextLearning = async (req, res) => {
  try {
    const items = await TextLearning.findAll();
    res.json({ success: true, items });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getTextLearningById = async (req, res) => {
  try {
    const item = await TextLearning.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateTextLearning = async (req, res) => {
  try {
    const { category_id, name, description } = req.body;
    const item = await TextLearning.update(req.params.id, { category_id, name, description });
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteTextLearning = async (req, res) => {
  try {
    const item = await TextLearning.delete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully', item });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
