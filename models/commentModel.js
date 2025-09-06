import pg from 'pg';
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create new comment
async function createComment(post_id, author_id, content) {
  const result = await pool.query(
    `INSERT INTO comments (post_id, author_id, content)
     VALUES ($1, $2, $3) RETURNING *`,
    [post_id, author_id, content]
  );
  return result.rows[0];
}

// Get all comments
async function getAllComments() {
  const result = await pool.query(
    `SELECT cm.*, m.name as author_name
     FROM comments cm
     LEFT JOIN members m ON cm.author_id = m.id
     ORDER BY cm.created_at ASC`
  );
  return result.rows;
}

// Get comments by post
async function getCommentsByPost(post_id) {
  const result = await pool.query(
    `SELECT cm.*, m.name as author_name
     FROM comments cm
     LEFT JOIN members m ON cm.author_id = m.id
     WHERE cm.post_id = $1
     ORDER BY cm.created_at ASC`,
    [post_id]
  );
  return result.rows;
}

// Get comment by ID
async function getCommentById(id) {
  const result = await pool.query('SELECT * FROM comments WHERE id = $1', [id]);
  return result.rows[0];
}

// Update comment
async function updateComment(id, content) {
  const result = await pool.query(
    `UPDATE comments SET content=$1, created_at=NOW() WHERE id=$2 RETURNING *`,
    [content, id]
  );
  return result.rows[0];
}

// Delete comment
async function deleteComment(id) {
  await pool.query('DELETE FROM comments WHERE id=$1', [id]);
  return { message: 'Comment deleted successfully' };
}

export {
  createComment,
  getAllComments,
  getCommentsByPost,
  getCommentById,
  updateComment,
  deleteComment
};