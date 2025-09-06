const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Create user
const createUser = async (username, email, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users (username, email, password, status, created_at)
     VALUES ($1, $2, $3, 'active', CURRENT_TIMESTAMP)
     RETURNING id, username, email, status, created_at`,
    [username, email, hashedPassword]
  );
  return result.rows[0];
};

// Find by email
const findUserByEmail = async (email) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
  return result.rows[0];
};

// ✅ Get all users
const getAllUsers = async () => {
  const result = await pool.query(
    `SELECT id, username, email, status, created_at, updated_at 
     FROM users ORDER BY id ASC`
  );
  return result.rows;
};

// ✅ Get one user by ID
const findUserById = async (id) => {
  const result = await pool.query(
    `SELECT id, username, email, status, created_at, updated_at 
     FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

// PUT - update user (all fields)
const updateUserById = async (id, username, email, status) => {
  const result = await pool.query(
    `UPDATE users 
     SET username = $1, email = $2, status = $3, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $4 RETURNING id, username, email, status, created_at, updated_at`,
    [username, email, status, id]
  );
  return result.rows[0];
};

// PATCH - update partial fields
const patchUserById = async (id, fields) => {
  let setQuery = [];
  let values = [];
  let i = 1;

  for (let key in fields) {
    setQuery.push(`${key} = $${i}`);
    values.push(fields[key]);
    i++;
  }
  values.push(id);

  const result = await pool.query(
    `UPDATE users 
     SET ${setQuery.join(", ")}, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $${i} RETURNING id, username, email, status, created_at, updated_at`,
    values
  );
  return result.rows[0];
};

// DELETE user
const deleteUserById = async (id) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result.rowCount > 0; // true if deleted
};

module.exports = { 
  createUser, 
  findUserByEmail, 
  getAllUsers, 
  findUserById, 
  updateUserById, 
  patchUserById, 
  deleteUserById 
};
