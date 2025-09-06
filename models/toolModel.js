const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class Tool {
  static async create({ category_id, image, name, version, description }) {
    const result = await pool.query(
      `INSERT INTO tools (category_id, image, name, version, description)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [category_id, image, name, version, description]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`
      SELECT t.*, rc.name AS category_name
      FROM tools t
      LEFT JOIN resource_categories rc ON t.category_id = rc.id
      ORDER BY t.id
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`
      SELECT t.*, rc.name AS category_name
      FROM tools t
      LEFT JOIN resource_categories rc ON t.category_id = rc.id
      WHERE t.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async update(id, { category_id, image, name, version, description }) {
    const result = await pool.query(
      `UPDATE tools
       SET category_id = $1, image = $2, name = $3, version = $4, description = $5
       WHERE id = $6
       RETURNING *`,
      [category_id, image, name, version, description, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM tools WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Tool;
