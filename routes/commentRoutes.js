import express from 'express';
import * as commentController from '../controllers/commentController.js';

const router = express.Router();

// Create
router.post('/', commentController.createComment);

// Get all
router.get('/', commentController.getAllComments);

// Get comment by ID
router.get('/:id', commentController.getCommentById);

// Get comments by post
router.get('/post/:post_id', commentController.getCommentsByPost);

// Update
router.put('/:id', commentController.updateComment);

// Delete
router.delete('/:id', commentController.deleteComment);

export default router;