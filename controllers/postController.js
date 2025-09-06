const Post = require('../models/postModel');

// Create
exports.createPost = async (req, res) => {
  try {
    const { community_id, category_id, member_id, title, content, status } = req.body;
    const newPost = await Post.createPost(community_id, category_id, member_id, title, content, status);
    res.status(201).json({ success: true, data: newPost });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.json({ success: true, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get by ID
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.getPostById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get posts by community
exports.getPostsByCommunity = async (req, res) => {
  try {
    const posts = await Post.getPostsByCommunity(req.params.community_id);
    res.json({ success: true, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update
exports.updatePost = async (req, res) => {
  try {
    const { title, content, status, category_id } = req.body;
    const updated = await Post.updatePost(req.params.id, title, content, status, category_id);
    if (!updated) return res.status(404).json({ success: false, message: 'Post not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete
exports.deletePost = async (req, res) => {
  try {
    await Post.deletePost(req.params.id);
    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
