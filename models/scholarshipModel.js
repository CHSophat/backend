const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

class Scholarship {
  static async create({ category_id, name, provider, eligibility_criteria, application_deadline, link_application }) {
    const result = await pool.query(
      `INSERT INTO scholarship (category_id, name, provider, eligibility_criteria, application_deadline, link_application)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [category_id, name, provider, eligibility_criteria, application_deadline, link_application]
    );
    return result.rows[0];
  }

  static async findAll() {
    const result = await pool.query(`
      SELECT s.*, rc.name AS category_name
      FROM scholarship s
      LEFT JOIN resource_categories rc ON s.category_id = rc.id
      ORDER BY s.id
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(`
      SELECT s.*, rc.name AS category_name
      FROM scholarship s
      LEFT JOIN resource_categories rc ON s.category_id = rc.id
      WHERE s.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async update(id, { category_id, name, provider, eligibility_criteria, application_deadline, link_application }) {
    const result = await pool.query(
      `UPDATE scholarship
       SET category_id = $1, name = $2, provider = $3, eligibility_criteria = $4, 
           application_deadline = $5, link_application = $6
       WHERE id = $7
       RETURNING *`,
      [category_id, name, provider, eligibility_criteria, application_deadline, link_application, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM scholarship WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Scholarship;
