import dotenv from 'dotenv';
dotenv.config();  // Esto debe ir ANTES de cualquier otra importación

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/user.js';
import { authenticateToken } from './middleware/auth.js';

const app = express();

// Verificar que las variables se cargaron
console.log('📝 Verificando variables de entorno:');
console.log('SUPABASE_URL:', process.env.SUPABASE_URL ? '✅ Cargada' : '❌ No cargada');
console.log('SUPABASE_KEY:', process.env.SUPABASE_KEY ? '✅ Cargada' : '❌ No cargada');
console.log('PORT:', process.env.PORT || '3000');

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/user', authenticateToken, userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', bank: 'Banco Falabella', message: '¡Servidor funcionando!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🏦 Banco Falabella API corriendo en http://localhost:${PORT}`);
});