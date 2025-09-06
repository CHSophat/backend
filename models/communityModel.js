const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create community
async function createCommunity(name, description, visibility) {
  const result = await pool.query(
    `INSERT INTO communities (name, description, visibility)
     VALUES ($1, $2, $3) RETURNING *`,
    [name, description, visibility || 'Public']
  );
  return result.rows[0];
}

// Get all communities
async function getAllCommunities() {
  const result = await pool.query('SELECT * FROM communities ORDER BY id DESC');
  return result.rows;
}

// Get community by ID
async function getCommunityById(id) {
  const result = await pool.query('SELECT * FROM communities WHERE id = $1', [id]);
  return result.rows[0];
}

// Update community
async function updateCommunity(id, name, description, visibility) {
  const result = await pool.query(
    `UPDATE communities 
     SET name=$1, description=$2, visibility=$3
     WHERE id=$4 RETURNING *`,
    [name, description, visibility, id]
  );
  return result.rows[0];
}

// Delete community
async function deleteCommunity(id) {
  const result = await pool.query('DELETE FROM communities WHERE id = $1 RETURNING *', [id]);
  return result.rows[0]; // null if not found
}

module.exports = {
  createCommunity,
  getAllCommunities,
  getCommunityById,
  updateCommunity,
  deleteCommunity
};
