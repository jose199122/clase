const db = require('../database/db');

function createController(table) {
  return {
    getAll: (req, res) => {
      db.all(`SELECT * FROM ${table}`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      });
    },

    getById: (req, res) => {
      db.get(`SELECT * FROM ${table} WHERE id = ?`, [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ mensaje: 'Registro no encontrado' });
        res.json(row);
      });
    },

    create: (req, res) => {
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);

      const placeholders = fields.map(() => '?').join(', ');
      const sql = `INSERT INTO ${table} (${fields.join(', ')}) VALUES (${placeholders})`;

      db.run(sql, values, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ mensaje: 'Registro creado', id: this.lastID });
      });
    },

    update: (req, res) => {
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);

      const setClause = fields.map(field => `${field} = ?`).join(', ');
      const sql = `UPDATE ${table} SET ${setClause} WHERE id = ?`;

      db.run(sql, [...values, req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) {
          return res.status(404).json({ mensaje: 'Registro no encontrado' });
        }
        res.json({ mensaje: 'Registro actualizado' });
      });
    },

    remove: (req, res) => {
      db.run(`DELETE FROM ${table} WHERE id = ?`, [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) {
          return res.status(404).json({ mensaje: 'Registro no encontrado' });
        }
        res.json({ mensaje: 'Registro eliminado' });
      });
    }
  };
}

module.exports = createController;
