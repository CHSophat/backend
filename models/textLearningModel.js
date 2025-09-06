const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class TextLearning {
  static async create({ category_id, name, description }) {
    const result = await pool.query(
      `INSERT INTO text_learning (category_id, name, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [category_id, name, description]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`
      SELECT t.*, rc.name AS category_name
      FROM text_learning t
      LEFT JOIN resource_categories rc ON t.category_id = rc.id
      ORDER BY t.id
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`
      SELECT t.*, rc.name AS category_name
      FROM text_learning t
      LEFT JOIN resource_categories rc ON t.category_id = rc.id
      WHERE t.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async update(id, { category_id, name, description }) {
    const result = await pool.query(
      `UPDATE text_learning
       SET category_id = $1, name = $2, description = $3
       WHERE id = $4
       RETURNING *`,
      [category_id, name, description, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM text_learning WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = TextLearning;
