const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });


// Create new course material
async function createCourseMaterial(course_id, title, file_url, type) {
  const result = await pool.query(
    `INSERT INTO course_materials (course_id, title, file_url, type)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [course_id, title, file_url, type]
  );
  return result.rows[0];
}

// Get all materials for all courses
async function getAllCourseMaterials() {
  const result = await pool.query('SELECT * FROM course_materials ORDER BY uploaded_at DESC');
  return result.rows;
}

// Get materials by course_id
async function getMaterialsByCourse(course_id) {
  const result = await pool.query('SELECT * FROM course_materials WHERE course_id = $1 ORDER BY uploaded_at DESC', [course_id]);
  return result.rows;
}

// Get single material by ID
async function getCourseMaterialById(id) {
  const result = await pool.query('SELECT * FROM course_materials WHERE id=$1', [id]);
  return result.rows[0];
}

// Update material
async function updateCourseMaterial(id, title, file_url, type) {
  const result = await pool.query(
    `UPDATE course_materials 
     SET title=$1, file_url=$2, type=$3 
     WHERE id=$4 RETURNING *`,
    [title, file_url, type, id]
  );
  return result.rows[0];
}

// Delete material
async function deleteCourseMaterial(id) {
  await pool.query('DELETE FROM course_materials WHERE id=$1', [id]);
  return { message: 'Course material deleted successfully' };
}

module.exports = {
  createCourseMaterial,
  getAllCourseMaterials,
  getMaterialsByCourse,
  getCourseMaterialById,
  updateCourseMaterial,
  deleteCourseMaterial
};
