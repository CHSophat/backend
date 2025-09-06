const express = require('express');
const router = express.Router();
const reactionController = require('../controllers/reactionController');

// Add or update reaction
router.post('/', reactionController.addReaction);

// Get all reactions
router.get('/', reactionController.getAllReactions);

// Get reaction by ID
router.get('/:id', reactionController.getReactionById);

// Get reactions by post
router.get('/post/:post_id', reactionController.getReactionsByPost);

// Delete reaction
router.delete('/:id', reactionController.deleteReaction);

module.exports = router;
