const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class Documentation {
  static async create({ category_id, title, content }) {
    const result = await pool.query(
      `INSERT INTO documentation (category_id, title, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [category_id, title, content]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`
      SELECT d.*, rc.name AS category_name
      FROM documentation d
      LEFT JOIN resource_categories rc ON d.category_id = rc.id
      ORDER BY d.id
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`
      SELECT d.*, rc.name AS category_name
      FROM documentation d
      LEFT JOIN resource_categories rc ON d.category_id = rc.id
      WHERE d.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async update(id, { category_id, title, content }) {
    const result = await pool.query(
      `UPDATE documentation
       SET category_id = $1, title = $2, content = $3
       WHERE id = $4
       RETURNING *`,
      [category_id, title, content, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM documentation WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Documentation;
