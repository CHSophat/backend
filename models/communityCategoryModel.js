const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });


// Create new community category
async function createCategory(community_id, name, description) {
  const result = await pool.query(
    `INSERT INTO community_categories (community_id, name, description)
     VALUES ($1, $2, $3) RETURNING *`,
    [community_id, name, description]
  );
  return result.rows[0];
}

// Get all categories
async function getAllCategories() {
  const result = await pool.query('SELECT * FROM community_categories ORDER BY id DESC');
  return result.rows;
}

// Get category by ID
async function getCategoryById(id) {
  const result = await pool.query('SELECT * FROM community_categories WHERE id = $1', [id]);
  return result.rows[0];
}

// Get categories by community_id
async function getCategoriesByCommunity(community_id) {
  const result = await pool.query('SELECT * FROM community_categories WHERE community_id = $1', [community_id]);
  return result.rows;
}

// Update category
async function updateCategory(id, name, description) {
  const result = await pool.query(
    `UPDATE community_categories 
     SET name=$1, description=$2
     WHERE id=$3 RETURNING *`,
    [name, description, id]
  );
  return result.rows[0];
}

// Delete category
async function deleteCategory(id) {
  await pool.query('DELETE FROM community_categories WHERE id = $1', [id]);
  return { message: 'Community category deleted successfully' };
}

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  getCategoriesByCommunity,
  updateCategory,
  deleteCategory
};
