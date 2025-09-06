import pool from '../db.js';

// Admin Model
const Admin = {
    async create({ user_id, assigned_section, permissions, status }) {
        const result = await pool.query(
            `INSERT INTO admins (user_id, assigned_section, permissions, status) 
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [user_id, assigned_section, permissions, status]
        );
        return result.rows[0];
    },

    async findAll() {
        const result = await pool.query('SELECT * FROM admins ORDER BY id ASC');
        return result.rows;
    },

    async findById(id) {
        const result = await pool.query('SELECT * FROM admins WHERE id = $1', [id]);
        return result.rows[0];
    },

    async update(id, { assigned_section, permissions, status, last_login }) {
        const result = await pool.query(
            `UPDATE admins 
             SET assigned_section = $1, permissions = $2, status = $3, last_login = $4, updated_at = CURRENT_TIMESTAMP
             WHERE id = $5 RETURNING *`,
            [assigned_section, permissions, status, last_login, id]
        );
        return result.rows[0];
    },

    async patch(id, fields) {
        // Build dynamic query for partial update
        const setQuery = Object.keys(fields).map((key, index) => `${key} = $${index + 1}`).join(', ');
        const values = Object.values(fields);

        const result = await pool.query(
            `UPDATE admins SET ${setQuery}, updated_at = CURRENT_TIMESTAMP WHERE id = $${values.length + 1} RETURNING *`,
            [...values, id]
        );

        return result.rows[0];
    },

    async delete(id) {
        const result = await pool.query('DELETE FROM admins WHERE id = $1 RETURNING *', [id]);
        return result.rows[0];
    }
};

export default Admin;
