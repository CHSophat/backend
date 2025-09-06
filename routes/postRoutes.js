const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

// Create
router.post('/', postController.createPost);

// Get all
router.get('/', postController.getAllPosts);

// Get by ID
router.get('/:id', postController.getPostById);

// Get posts by community
router.get('/community/:community_id', postController.getPostsByCommunity);

// Update
router.put('/:id', postController.updatePost);

// Delete
router.delete('/:id', postController.deletePost);

module.exports = router;
    
