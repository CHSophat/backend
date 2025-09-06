const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });



// Create a new report
async function createReport(reported_by, post_id = null, comment_id = null, reason) {
  const result = await pool.query(
    `INSERT INTO reports (reported_by, post_id, comment_id, reason)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [reported_by, post_id, comment_id, reason]
  );
  return result.rows[0];
}

// Get all reports
async function getAllReports() {
  const result = await pool.query(
    `SELECT r.*, m.name as reporter, p.title as post_title, c.content as comment_content
     FROM reports r
     LEFT JOIN members m ON r.reported_by = m.id
     LEFT JOIN posts p ON r.post_id = p.id
     LEFT JOIN comments c ON r.comment_id = c.id
     ORDER BY r.created_at DESC`
  );
  return result.rows;
}

// Get report by ID
async function getReportById(id) {
  const result = await pool.query('SELECT * FROM reports WHERE id = $1', [id]);
  return result.rows[0];
}

// Update report status
async function updateReportStatus(id, status) {
  const result = await pool.query(
    `UPDATE reports
     SET status=$1
     WHERE id=$2 RETURNING *`,
    [status, id]
  );
  return result.rows[0];
}

// Delete report
async function deleteReport(id) {
  await pool.query('DELETE FROM reports WHERE id=$1', [id]);
  return { message: 'Report deleted successfully' };
}

module.exports = {
  createReport,
  getAllReports,
  getReportById,
  updateReportStatus,
  deleteReport
};
