const db = require('../db');

class Member {
  static async createMember(name, email, password, status) {
    const query = 'INSERT INTO members (name, email, password, status) VALUES ($1, $2, $3, $4) RETURNING *';
    const result = await db.query(query, [name, email, password, status]);
    return result.rows[0];
  }

  static async getAllMembers() {
    const query = 'SELECT * FROM members';
    const result = await db.query(query);
    return result.rows;
  }

  static async getMemberById(id) {
    const query = 'SELECT * FROM members WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async updateMember(id, name, email, status) {
    const query = 'UPDATE members SET name = $2, email = $3, status = $4 WHERE id = $1 RETURNING *';
    const result = await db.query(query, [id, name, email, status]);
    return result.rows[0];
  }

  static async deleteMember(id) {
    const query = 'DELETE FROM members WHERE id = $1';
    await db.query(query, [id]);
    return true;
  }
}

module.exports = Member;
