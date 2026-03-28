// src/routes/auth.routes.ts (ou auth.controller.ts)
import { Router } from 'express';
import db from '../lib/database'; // Importando o banco novo que criamos
import bcrypt from 'bcrypt'; // Se você estiver usando para as senhas
import jwt from 'jsonwebtoken';

const router = Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. BUSCA O USUÁRIO (SQL PURO)
    const user: any = db.prepare('SELECT * FROM User WHERE email = ?').get(email);

    // 2. VALIDAÇÃO DE EXISTÊNCIA
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado' });
    }

    // 3. VALIDAÇÃO DE SENHA (Exemplo com bcrypt)
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Senha incorreta' });
    }

    // 4. GERAÇÃO DO TOKEN (Se você usar JWT)
    const token = jwt.sign({ id: user.id }, 'seu_segredo_aqui', { expiresIn: '1d' });

    return res.json({ 
      user: { id: user.id, email: user.email, name: user.name }, 
      token 
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro interno no servidor' });
  }
});



router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;

  try {
    // 1. Verificar se o e-mail já existe
    const existingUser = db.prepare('SELECT id FROM User WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Este e-mail já está cadastrado.' });
    }

    // 2. Criptografar a senha (Segurança)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Inserir no Banco de Dados (SQL Puro)
    const insert = db.prepare('INSERT INTO User (name, email, password) VALUES (?, ?, ?)');
    const result = insert.run(name || 'Usuário', email, hashedPassword);

    return res.status(201).json({ 
      message: 'Usuário criado com sucesso!',
      userId: result.lastInsertRowid 
    });

  } catch (error) {
    console.error('Erro no cadastro:', error);
    return res.status(500).json({ error: 'Erro ao criar usuário.' });
  }
});

export default router;
