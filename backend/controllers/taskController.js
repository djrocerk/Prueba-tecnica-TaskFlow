const { validationResult } = require('express-validator');
const db = require('../config/database');

exports.createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, priority } = req.body;
  const userId = req.user.userId;

  try {
    const [result] = await db.execute(
      'INSERT INTO tasks (title, description, priority, user_id) VALUES (?, ?, ?, ?)',
      [title, description, priority, userId]
    );

    const [newTask] = await db.execute(
      'SELECT * FROM tasks WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      message: 'Tarea creada exitosamente',
      task: newTask[0]
    });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.getTasks = async (req, res) => {
  const userId = req.user.userId;
  const { status } = req.query;

  try {
    let query = 'SELECT * FROM tasks WHERE user_id = ?';
    let params = [userId];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const [tasks] = await db.execute(query, params);

    res.json({ tasks });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const userId = req.user.userId;

  const validStatuses = ['por_hacer', 'en_progreso', 'completada'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Estado inválido' });
  }

  try {
    const [result] = await db.execute(
      'UPDATE tasks SET status = ? WHERE id = ? AND user_id = ?',
      [status, id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    const [updatedTask] = await db.execute(
      'SELECT * FROM tasks WHERE id = ?',
      [id]
    );

    res.json({
      message: 'Estado de tarea actualizado',
      task: updatedTask[0]
    });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  try {
    const [result] = await db.execute(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    res.json({ message: 'Tarea eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};