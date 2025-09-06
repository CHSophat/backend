const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Create course
async function createCourse(title, description, category, member_id, duration, start_date, end_date, status = 'Active') {
  const result = await pool.query(
    `INSERT INTO courses (title, description, category, member_id, duration, start_date, end_date, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [title, description, category, member_id, duration, start_date, end_date, status]
  );
  return result.rows[0];
}

// Get all courses
async function getAllCourses() {
  const result = await pool.query('SELECT * FROM courses ORDER BY created_at DESC');
  return result.rows;
}

// Get course by ID
async function getCourseById(id) {
  const result = await pool.query('SELECT * FROM courses WHERE id=$1', [id]);
  return result.rows[0];
}

// Update course
async function updateCourse(id, title, description, category, duration, start_date, end_date, status) {
  const result = await pool.query(
    `UPDATE courses 
     SET title=$1, description=$2, category=$3, duration=$4, start_date=$5, end_date=$6, status=$7
     WHERE id=$8 RETURNING *`,
    [title, description, category, duration, start_date, end_date, status, id]
  );
  return result.rows[0];
}

// Delete course
async function deleteCourse(id) {
  await pool.query('DELETE FROM courses WHERE id=$1', [id]);
  return { message: 'Course deleted successfully' };
}

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};
