import express from 'express';
import { createClient } from '@supabase/supabase-js';
import { config } from '../config.js';

const router = express.Router();
const supabase = createClient(config.supabaseUrl, config.supabaseKey);

router.get('/me', async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, full_name, dni, phone, account_number, balance, created_at')
      .eq('id', req.user.id)
      .single();

    if (error) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener datos' });
  }
});

router.get('/transactions', async (req, res) => {
  try {
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', req.user.id)
      .order('date', { ascending: false })
      .limit(10);

    if (error) {
      return res.status(500).json({ message: 'Error al obtener movimientos' });
    }

    res.json({ transactions: transactions || [] });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

export default router;