const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class ResourceCategory {
  static async create({ name, major_type }) {
    const result = await pool.query(
      `INSERT INTO resource_categories (name, major_type)
       VALUES ($1, $2)
       RETURNING *`,
      [name, major_type]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`SELECT * FROM resource_categories ORDER BY id`);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`SELECT * FROM resource_categories WHERE id = $1`, [id]);
    return result.rows[0];
  }

  static async update(id, { name, major_type }) {
    const result = await pool.query(
      `UPDATE resource_categories
       SET name = $1, major_type = $2
       WHERE id = $3
       RETURNING *`,
      [name, major_type, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM resource_categories WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = ResourceCategory;
