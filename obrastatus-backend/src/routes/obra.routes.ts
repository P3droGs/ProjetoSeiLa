import { Router } from 'express';
import db from '../lib/database';

const router = Router();

// GET: Lista todas as obras
router.get('/', (req, res) => {
  try {
    const obras = db.prepare('SELECT * FROM Obra').all();
    res.json(obras);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar obras' });
  }
});

// POST: Cria uma nova obra
router.post('/', (req, res) => {
  const { nome, status, progresso, cliente, dataEntrega } = req.body;
  try {
    const stmt = db.prepare(`
      INSERT INTO Obra (nome, status, progresso, cliente, dataEntrega) 
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(nome, status, progresso, cliente, dataEntrega);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar obra' });
  }
});

export default router;