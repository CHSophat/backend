const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create or update reaction (one per member per post)
async function addReaction(post_id, member_id, type) {
  const result = await pool.query(
    `INSERT INTO reactions (post_id, member_id, type)
     VALUES ($1, $2, $3)
     ON CONFLICT (post_id, member_id)
     DO UPDATE SET type = EXCLUDED.type, created_at = NOW()
     RETURNING *`,
    [post_id, member_id, type]
  );
  return result.rows[0];
}

// Get all reactions
async function getAllReactions() {
  const result = await pool.query(
    `SELECT r.*, m.name as member_name, p.title as post_title
     FROM reactions r
     LEFT JOIN members m ON r.member_id = m.id
     LEFT JOIN posts p ON r.post_id = p.id
     ORDER BY r.created_at DESC`
  );
  return result.rows;
}

// Get reactions for a post
async function getReactionsByPost(post_id) {
  const result = await pool.query(
    `SELECT r.*, m.name as member_name
     FROM reactions r
     LEFT JOIN members m ON r.member_id = m.id
     WHERE r.post_id = $1
     ORDER BY r.created_at DESC`,
    [post_id]
  );
  return result.rows;
}

// Get reaction by ID
async function getReactionById(id) {
  const result = await pool.query('SELECT * FROM reactions WHERE id = $1', [id]);
  return result.rows[0];
}

// Delete reaction
async function deleteReaction(id) {
  await pool.query('DELETE FROM reactions WHERE id=$1', [id]);
  return { message: 'Reaction deleted successfully' };
}

module.exports = {
  addReaction,
  getAllReactions,
  getReactionsByPost,
  getReactionById,
  deleteReaction
};
