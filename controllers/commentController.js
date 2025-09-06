import * as Comment from '../models/commentModel.js';

// Create
export const createComment = async (req, res) => {
  try {
    const { post_id, author_id, content } = req.body;
    const newComment = await Comment.createComment(post_id, author_id, content);
    res.status(201).json({ success: true, data: newComment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all
export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.getAllComments();
    res.json({ success: true, data: comments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get comments by post
export const getCommentsByPost = async (req, res) => {
  try {
    const comments = await Comment.getCommentsByPost(req.params.post_id);
    res.json({ success: true, data: comments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get comment by ID
export const getCommentById = async (req, res) => {
  try {
    const comment = await Comment.getCommentById(req.params.id);
    if (!comment) return res.status(404).json({ success: false, message: 'Comment not found' });
    res.json({ success: true, data: comment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update
export const updateComment = async (req, res) => {
  try {
    const { content } = req.body;
    const updated = await Comment.updateComment(req.params.id, content);
    if (!updated) return res.status(404).json({ success: false, message: 'Comment not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete
export const deleteComment = async (req, res) => {
  try {
    await Comment.deleteComment(req.params.id);
    res.json({ success: true, message: 'Comment deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};