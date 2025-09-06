const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create new post
async function createPost(community_id, category_id, member_id, title, content, status = 'Published') {
  const result = await pool.query(
    `INSERT INTO posts (community_id, category_id, member_id, title, content, status)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [community_id, category_id, member_id, title, content, status]
  );
  return result.rows[0];
}

// Get all posts
async function getAllPosts() {
  const result = await pool.query(
    `SELECT p.*, m.name as author, c.name as category, co.name as community
     FROM posts p
     LEFT JOIN members m ON p.member_id = m.id
     LEFT JOIN community_categories c ON p.category_id = c.id
     LEFT JOIN communities co ON p.community_id = co.id
     ORDER BY p.created_at DESC`
  );
  return result.rows;
}

// Get post by ID
async function getPostById(id) {
  const result = await pool.query(
    `SELECT p.*, m.name as author, c.name as category, co.name as community
     FROM posts p
     LEFT JOIN members m ON p.member_id = m.id
     LEFT JOIN community_categories c ON p.category_id = c.id
     LEFT JOIN communities co ON p.community_id = co.id
     WHERE p.id = $1`,
    [id]
  );
  return result.rows[0];
}

// Get posts by community
async function getPostsByCommunity(community_id) {
  const result = await pool.query(
    `SELECT p.*, m.name as author, c.name as category
     FROM posts p
     LEFT JOIN members m ON p.member_id = m.id
     LEFT JOIN community_categories c ON p.category_id = c.id
     WHERE p.community_id = $1
     ORDER BY p.created_at DESC`,
    [community_id]
  );
  return result.rows;
}

// Update post
async function updatePost(id, title, content, status, category_id) {
  const result = await pool.query(
    `UPDATE posts 
     SET title=$1, content=$2, status=$3, category_id=$4
     WHERE id=$5 RETURNING *`,
    [title, content, status, category_id, id]
  );
  return result.rows[0];
}

// Delete post
async function deletePost(id) {
  await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return { message: 'Post deleted successfully' };
}

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  getPostsByCommunity,
  updatePost,
  deletePost
};
