const pool = require('../config/database');

class Character {
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM characters');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM characters WHERE id = ?', [id]
    );
    return rows[0];
  }

  static async create(data) {
    const { nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento } = data;
    const [result] = await pool.query(
      `INSERT INTO characters 
       (nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento]
    );
    return this.findById(result.insertId);
  }

  static async update(id, data) {
    const { nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento } = data;
    await pool.query(
      `UPDATE characters SET
       nombre=?, color_piel=?, raza=?, fuerza=?,
       agilidad=?, magia=?, conocimiento=?
       WHERE id = ?`,
      [nombre, color_piel, raza, fuerza, agilidad, magia, conocimiento, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    const [result] = await pool.query(
      'DELETE FROM characters WHERE id = ?', [id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Character;