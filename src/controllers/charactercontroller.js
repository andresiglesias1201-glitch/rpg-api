const Character = require('../models/Character');

const getAll = async (req, res) => {
  try {
    const characters = await Character.findAll();
    res.json({ success: true, data: characters });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const character = await Character.findById(req.params.id);
    if (!character)
      return res.status(404).json({ success: false, message: 'Personaje no encontrado' });
    res.json({ success: true, data: character });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const create = async (req, res) => {
  try {
    const required = ['nombre', 'color_piel', 'raza'];
    for (const field of required) {
      if (!req.body[field])
        return res.status(400).json({ success: false, message: `El campo '${field}' es requerido` });
    }
    const character = await Character.create(req.body);
    res.status(201).json({ success: true, data: character });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const update = async (req, res) => {
  try {
    const exists = await Character.findById(req.params.id);
    if (!exists)
      return res.status(404).json({ success: false, message: 'Personaje no encontrado' });
    const character = await Character.update(req.params.id, req.body);
    res.json({ success: true, data: character });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const remove = async (req, res) => {
  try {
    const deleted = await Character.delete(req.params.id);
    if (!deleted)
      return res.status(404).json({ success: false, message: 'Personaje no encontrado' });
    res.json({ success: true, message: 'Personaje eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAll, getById, create, update, remove };