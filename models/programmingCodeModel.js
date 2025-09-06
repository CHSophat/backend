const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class ProgrammingCode {
  static async create({ category_id, name, description }) {
    const result = await pool.query(
      `INSERT INTO programming_code (category_id, name, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [category_id, name, description]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`
      SELECT pc.*, rc.name AS category_name
      FROM programming_code pc
      LEFT JOIN resource_categories rc ON pc.category_id = rc.id
      ORDER BY pc.id
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`
      SELECT pc.*, rc.name AS category_name
      FROM programming_code pc
      LEFT JOIN resource_categories rc ON pc.category_id = rc.id
      WHERE pc.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async update(id, { category_id, name, description }) {
    const result = await pool.query(
      `UPDATE programming_code
       SET category_id = $1, name = $2, description = $3
       WHERE id = $4
       RETURNING *`,
      [category_id, name, description, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM programming_code WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = ProgrammingCode;
