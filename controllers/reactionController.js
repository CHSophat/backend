const Reaction = require('../models/reactionModel');

// Add or update reaction
exports.addReaction = async (req, res) => {
  try {
    const { post_id, member_id, type } = req.body;
    const reaction = await Reaction.addReaction(post_id, member_id, type);
    res.status(201).json({ success: true, data: reaction });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all reactions
exports.getAllReactions = async (req, res) => {
  try {
    const reactions = await Reaction.getAllReactions();
    res.json({ success: true, data: reactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get reactions by post
exports.getReactionsByPost = async (req, res) => {
  try {
    const reactions = await Reaction.getReactionsByPost(req.params.post_id);
    res.json({ success: true, data: reactions });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get reaction by ID
exports.getReactionById = async (req, res) => {
  try {
    const reaction = await Reaction.getReactionById(req.params.id);
    if (!reaction) return res.status(404).json({ success: false, message: 'Reaction not found' });
    res.json({ success: true, data: reaction });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// Delete reaction
exports.deleteReaction = async (req, res) => {
  try {
    await Reaction.deleteReaction(req.params.id);
    res.json({ success: true, message: 'Reaction deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
