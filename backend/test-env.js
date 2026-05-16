import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cargar .env desde la ruta correcta
dotenv.config({ path: resolve(__dirname, '.env') });

console.log('🔍 Probando carga de .env:');
console.log('SUPABASE_URL:', process.env.SUPABASE_URL || '❌ No encontrado');
console.log('SUPABASE_KEY:', process.env.SUPABASE_KEY ? '✅ Encontrado (oculto)' : '❌ No encontrado');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Encontrado' : '❌ No encontrado');