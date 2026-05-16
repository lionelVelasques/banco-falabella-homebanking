import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createClient } from '@supabase/supabase-js';
import { config } from '../config.js';

const router = express.Router();

// Verificar que las variables existen
if (!config.supabaseUrl || !config.supabaseKey) {
  console.error('❌ ERROR: Faltan SUPABASE_URL o SUPABASE_KEY en config.js');
}

const supabase = createClient(config.supabaseUrl, config.supabaseKey);
console.log('✅ Cliente Supabase inicializado con URL:', config.supabaseUrl);

// ============================================
// REGISTRO de nuevo cliente
// ============================================
router.post('/register', async (req, res) => {
  const { email, password, full_name, dni, phone, document_type, birth_date } = req.body;

  // Validar campos requeridos
  if (!email || !password || !full_name) {
    return res.status(400).json({ 
      success: false,
      message: 'Email, contraseña y nombre son requeridos' 
    });
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Ingresa un correo electrónico válido'
    });
  }

  // Validar contraseña (mínimo 6 caracteres)
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'La contraseña debe tener al menos 6 caracteres'
    });
  }

  // Validar DNI si viene
  if (dni && !/^\d{8}$/.test(dni)) {
    return res.status(400).json({
      success: false,
      message: 'El DNI debe tener 8 dígitos'
    });
  }

  // Validar teléfono si viene
  if (phone && !/^\d{9}$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: 'El celular debe tener 9 dígitos'
    });
  }

  try {
    // Verificar si el email ya existe
    const { data: existingUser, error: findError } = await supabase
      .from('users')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (findError && !findError.message.includes('no rows')) {
      console.error('Error al verificar email:', findError);
      return res.status(500).json({ 
        success: false,
        message: 'Error al verificar el email. Intenta nuevamente.' 
      });
    }

    if (existingUser) {
      return res.status(400).json({ 
        success: false,
        message: 'El correo electrónico ya está registrado. Usa otro email o inicia sesión.' 
      });
    }

    // Generar hash de contraseña
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    
    // Generar número de cuenta único
    const account_number = '191' + Date.now().toString().slice(-9);
    
    // Generar ID temporal para el usuario (para evitar problemas con RLS)
    const tempId = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString();

    // Datos del nuevo usuario
    const newUserData = {
      id: tempId,
      email,
      password_hash,
      full_name,
      dni: dni || null,
      phone: phone || null,
      document_type: document_type || 'dni',
      birth_date: birth_date || null,
      account_number,
      balance: 500.00,
      created_at: new Date()
    };

    console.log('Intentando crear usuario:', { email, full_name, account_number });

    // Crear usuario en Supabase
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([newUserData])
      .select()
      .single();

    // Manejo específico de errores
    if (insertError) {
      console.error('❌ Error detallado de Supabase al insertar:', insertError);
      
      // Si el error es por Row Level Security (RLS)
      if (insertError.message && insertError.message.includes('row-level security policy')) {
        return res.status(500).json({ 
          success: false,
          message: 'Error de configuración de seguridad en la base de datos. Por favor, contacta al administrador.',
          details: 'Se requiere deshabilitar RLS o configurar políticas en la tabla "users" de Supabase.'
        });
      }
      
      // Si el error es por duplicado de email
      if (insertError.message && insertError.message.includes('duplicate key')) {
        return res.status(400).json({ 
          success: false,
          message: 'El correo electrónico ya está registrado.' 
        });
      }
      
      // Si el error es por columna faltante
      if (insertError.message && insertError.message.includes('column')) {
        return res.status(500).json({ 
          success: false,
          message: 'Error en la estructura de la base de datos. Verifica que todas las columnas existan.',
          details: insertError.message
        });
      }
      
      // Otros errores
      return res.status(500).json({ 
        success: false,
        message: 'Error al crear el usuario: ' + insertError.message 
      });
    }

    if (!newUser) {
      return res.status(500).json({ 
        success: false,
        message: 'No se pudo crear el usuario. Intenta nuevamente.' 
      });
    }

    console.log('✅ Usuario creado exitosamente:', newUser.id);

    // Crear token JWT
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    // Registrar movimiento de bienvenida (depósito inicial)
    try {
      await supabase
        .from('transactions')
        .insert([{
          user_id: newUser.id,
          type: 'deposit',
          amount: 500.00,
          description: '🎉 Bono de bienvenida Banco Falabella'
        }]);
      console.log('✅ Bono de bienvenida registrado');
    } catch (transError) {
      console.warn('⚠️ No se pudo registrar el bono:', transError.message);
    }

    // Respuesta exitosa
    res.status(201).json({
      success: true,
      message: '🎉 ¡Registro exitoso! Bienvenido a Banco Falabella',
      token,
      user: {
        id: newUser.id,
        email: newUser.email,
        full_name: newUser.full_name,
        account_number: newUser.account_number,
        balance: newUser.balance || 500.00,
        dni: newUser.dni,
        phone: newUser.phone,
        document_type: newUser.document_type,
        birth_date: newUser.birth_date,
        created_at: newUser.created_at
      }
    });

  } catch (error) {
    console.error('❌ Error inesperado en registro:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error en el servidor. Intenta nuevamente más tarde.',
      details: error.message 
    });
  }
});

// ============================================
// LOGIN de cliente existente
// ============================================
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ 
      success: false,
      message: 'Email y contraseña son requeridos' 
    });
  }

  try {
    // Buscar usuario por email
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      console.error('Error al buscar usuario:', error);
      return res.status(500).json({ 
        success: false,
        message: 'Error al buscar usuario. Intenta nuevamente.' 
      });
    }

    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: '❌ Credenciales incorrectas. Verifica tu email y contraseña.' 
      });
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false,
        message: '❌ Credenciales incorrectas. Verifica tu email y contraseña.' 
      });
    }

    // Crear token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      config.jwtSecret,
      { expiresIn: '7d' }
    );

    // Respuesta exitosa
    res.json({
      success: true,
      message: '✅ ¡Inicio de sesión exitoso!',
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        account_number: user.account_number,
        balance: user.balance,
        dni: user.dni,
        phone: user.phone,
        document_type: user.document_type,
        birth_date: user.birth_date,
        created_at: user.created_at
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error en el servidor. Intenta nuevamente.' 
    });
  }
});

// ============================================
// Verificar token (para mantener sesión)
// ============================================
router.get('/verify', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ 
      success: false,
      message: 'No hay token' 
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, full_name, account_number, balance, dni, phone')
      .eq('id', decoded.id)
      .single();

    if (error || !user) {
      return res.status(401).json({ 
        success: false,
        message: 'Token inválido' 
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(401).json({ 
      success: false,
      message: 'Token inválido o expirado' 
    });
  }
});

export default router;