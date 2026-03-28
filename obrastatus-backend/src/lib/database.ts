import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../prisma/dev.db');
const db = new Database(dbPath);

// Configurações de performance para SQLite
db.pragma('journal_mode = WAL');

// Criar tabela de Usuários
db.exec(`
  CREATE TABLE IF NOT EXISTS User (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );
`);

// Criar tabela de Obras (Campos corrigidos para bater com o que o Frontend espera)
db.exec(`
  CREATE TABLE IF NOT EXISTS Obra (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    status TEXT NOT NULL,
    progresso INTEGER DEFAULT 0,
    cliente TEXT,
    dataEntrega TEXT
  );
`);

console.log("✅ Banco de Dados e Tabelas prontos!");
export default db;