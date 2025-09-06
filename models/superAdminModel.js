const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Create a SuperAdmin
const createSuperAdmin = async (user_id, role, assigned_section, permissions, status) => {
  const result = await pool.query(
    `INSERT INTO super_admins (user_id, role, assigned_section, permissions, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [user_id, role || 'SuperAdmin', assigned_section || null, permissions || null, status || 'Active']
  );
  return result.rows[0];
};

// Get all SuperAdmins
const getAllSuperAdmins = async () => {
  const result = await pool.query(`SELECT * FROM super_admins ORDER BY id ASC`);
  return result.rows;
};

// Get one SuperAdmin by ID
const getSuperAdminById = async (id) => {
  const result = await pool.query(`SELECT * FROM super_admins WHERE id = $1`, [id]);
  return result.rows[0];
};

// Update a SuperAdmin
const updateSuperAdmin = async (id, fields) => {
  const setQuery = [];
  const values = [];
  let i = 1;

  for (let key in fields) {
    setQuery.push(`${key} = $${i}`);
    values.push(fields[key]);
    i++;
  }
  values.push(id);

  const result = await pool.query(
    `UPDATE super_admins
     SET ${setQuery.join(', ')}, updated_at = CURRENT_TIMESTAMP
     WHERE id = $${i}
     RETURNING *`,
    values
  );
  return result.rows[0];
};

// Delete a SuperAdmin
const deleteSuperAdmin = async (id) => {
  const result = await pool.query(`DELETE FROM super_admins WHERE id = $1`, [id]);
  return result.rowCount > 0;
};

module.exports = {
  createSuperAdmin,
  getAllSuperAdmins,
  getSuperAdminById,
  updateSuperAdmin,
  deleteSuperAdmin
};
