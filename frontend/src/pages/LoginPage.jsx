import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, guardarSesion } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('🌅 Buenos días');
    else if (hour < 18) setGreeting('☀️ Buenas tardes');
    else setGreeting('🌙 Buenas noches');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor, completa todos los campos');
      return;
    }

    setLoading(true);
    try {
      const data = await login(email, password);
      if (data.success) {
        guardarSesion(data.token, data.user);
        navigate('/dashboard');
      } else {
        setError(data.message || 'Credenciales incorrectas');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #78BE20 0%, #5e9e15 100%)' }}>
      <nav style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '1rem 2rem' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.8rem' }}>🌿</span> Banco Falabella
        </Link>
      </nav>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 80px)', padding: '2rem' }}>
        <div className="card" style={{ maxWidth: 450, width: '100%', textAlign: 'center', animation: 'fadeIn 0.8s ease-out' }}>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem', animation: 'float 3s ease-in-out infinite' }}>🌿</div>
          <h2 style={{ color: '#78BE20', marginBottom: '0.5rem' }}>{greeting}</h2>
          <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Ingresa a tu Banca por Internet de forma segura
          </p>

          {error && (
            <div style={{ background: '#fee', color: '#e74c3c', padding: '0.75rem', borderRadius: '12px', marginBottom: '1rem', fontSize: '0.85rem', animation: 'fadeIn 0.3s ease' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '1rem' }}>
              {loading ? 'Ingresando... 🌿' : '🌿 Ingresar a mi cuenta'}
            </button>
          </form>

          <div style={{ marginTop: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              ¿No tienes cuenta?{' '}
              <Link to="/register" style={{ color: '#78BE20', fontWeight: 'bold' }}>
                Regístrate gratis
              </Link>
            </p>
            <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#999' }}>
              ¿Olvidaste tu contraseña?{' '}
              <a href="#" style={{ color: '#78BE20' }}>Recupérala aquí</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}