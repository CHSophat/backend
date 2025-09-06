const Tool = require('../models/toolModel');

exports.createTool = async (req, res) => {
  try {
    const { category_id, image, name, version, description } = req.body;
    const tool = await Tool.create({ category_id, image, name, version, description });
    res.status(201).json({ success: true, tool });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllTools = async (req, res) => {
  try {
    const tools = await Tool.findAll();
    res.json({ success: true, tools });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getToolById = async (req, res) => {
  try {
    const tool = await Tool.findById(req.params.id);
    if (!tool) return res.status(404).json({ success: false, message: 'Tool not found' });
    res.json({ success: true, tool });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateTool = async (req, res) => {
  try {
    const { category_id, image, name, version, description } = req.body;
    const tool = await Tool.update(req.params.id, { category_id, image, name, version, description });
    if (!tool) return res.status(404).json({ success: false, message: 'Tool not found' });
    res.json({ success: true, tool });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteTool = async (req, res) => {
  try {
    const tool = await Tool.delete(req.params.id);
    if (!tool) return res.status(404).json({ success: false, message: 'Tool not found' });
    res.json({ success: true, message: 'Tool deleted', tool });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
