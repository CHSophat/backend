const express = require('express');
const router = express.Router();
const communityController = require('../controllers/communityController');

// Create
router.post('/', communityController.createCommunity);

// Get all
router.get('/', communityController.getAllCommunities);

// Get by ID
router.get('/:id', communityController.getCommunityById);

// Update
router.put('/:id', communityController.updateCommunity);

// Delete
router.delete('/:id', communityController.deleteCommunity);

module.exports = router;
