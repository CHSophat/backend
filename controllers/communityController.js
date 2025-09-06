const Community = require('../models/communityModel');

// Create community
exports.createCommunity = async (req, res) => {
  try {
    const { name, description, visibility } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Name is required' });
    }

    const newCommunity = await Community.createCommunity(name, description, visibility);
    res.status(201).json({ success: true, data: newCommunity });
  } catch (err) {
    console.error('Error creating community:', err);
    res.status(500).json({ success: false, message: 'Failed to create community' });
  }
};

// Get all communities
exports.getAllCommunities = async (req, res) => {
  try {
    const communities = await Community.getAllCommunities();
    res.json({ success: true, data: communities });
  } catch (err) {
    console.error('Error fetching communities:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch communities' });
  }
};

// Get community by ID
exports.getCommunityById = async (req, res) => {
  try {
    const community = await Community.getCommunityById(req.params.id);
    if (!community) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }
    res.json({ success: true, data: community });
  } catch (err) {
    console.error('Error fetching community:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch community' });
  }
};

// Update community
exports.updateCommunity = async (req, res) => {
  try {
    const { name, description, visibility } = req.body;
    const updated = await Community.updateCommunity(req.params.id, name, description, visibility);

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error('Error updating community:', err);
    res.status(500).json({ success: false, message: 'Failed to update community' });
  }
};

// Delete community
exports.deleteCommunity = async (req, res) => {
  try {
    const deleted = await Community.deleteCommunity(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Community not found' });
    }

    res.json({ success: true, message: 'Community deleted successfully' });
  } catch (err) {
    console.error('Error deleting community:', err);
    res.status(500).json({ success: false, message: 'Failed to delete community' });
  }
};
