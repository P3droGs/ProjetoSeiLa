import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Configurações de Segurança (Pentest-Ready)
app.use(helmet()); // Esconde stack traces e protege headers HTTP
app.use(cors({
  origin: 'http://localhost:3000', // Apenas seu frontend acessa
  credentials: true
}));
app.use(express.json()); // Aceita apenas JSON no corpo das requisições

app.get('/health', (req, res) => res.json({ status: 'secure' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🛡️  ObraStatus-Backend Vigilante na porta ${PORT}`);
});

import authRoutes from './routes/auth.routes';
app.use('/api/v1/auth', authRoutes);

import obraRoutes from './routes/obra.routes';
app.use('/api/v1/obras', obraRoutes);