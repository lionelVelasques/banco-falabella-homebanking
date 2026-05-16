import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerSesion, cerrarSesion, obtenerDatosUsuario, obtenerMovimientos } from '../services/authService';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const session = obtenerSesion();
    if (!session) {
      navigate('/login');
      return;
    }
    setUser(session.user);
    cargarDatos();

    // Saludo personalizado según la hora
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('🌅 Buenos días');
    else if (hour < 18) setGreeting('☀️ Buenas tardes');
    else setGreeting('🌙 Buenas noches');

    // Ocultar mensaje de bienvenida después de 5 segundos
    setTimeout(() => setShowWelcome(false), 5000);
  }, []);

  const cargarDatos = async () => {
    try {
      const [userData, transData] = await Promise.all([
        obtenerDatosUsuario(),
        obtenerMovimientos()
      ]);
      if (userData.user) setUser(userData.user);
      if (transData.transactions) setTransactions(transData.transactions);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    cerrarSesion();
    navigate('/');
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginLeft: '1rem' }}>Cargando tus datos... 🌿</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      {/* Toast de bienvenida */}
      {showWelcome && (
        <div className="toast-notification" style={{ background: 'linear-gradient(135deg, #78BE20, #5e9e15)', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '2rem' }}>🌿</span>
            <div>
              <strong>{greeting}, {user?.full_name?.split(' ')[0]}!</strong>
              <p style={{ margin: 0, fontSize: '0.85rem' }}>¡Bienvenido a tu dashboard!</p>
            </div>
          </div>
        </div>
      )}

      {/* Header Premium Verde */}
      <nav style={{
        background: 'linear-gradient(135deg, #78BE20 0%, #5e9e15 100%)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        flexWrap: 'wrap',
        gap: '1rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '1.8rem', animation: 'float 3s ease-in-out infinite' }}>🌿</div>
          <h2>Banco Falabella</h2>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
            {user?.account_number || 'N/A'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{greeting}</div>
            <strong>{user?.full_name?.split(' ')[0]} {user?.full_name?.split(' ')[1] || ''}</strong>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid white',
              color: 'white',
              padding: '0.5rem 1.2rem',
              borderRadius: '50px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.background = 'white'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
          >
            Cerrar Sesión
          </button>
        </div>
      </nav>

      {/* Contenido */}
      <div style={{ maxWidth: 1200, margin: '2rem auto', padding: '0 1rem' }}>
        {/* Tarjetas de saldo con animación */}
        <div className="grid-3" style={{ marginBottom: '2rem' }}>
          <div className="card" style={{ textAlign: 'center', borderBottom: '4px solid #78BE20' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💰</div>
            <p style={{ color: '#666' }}>Saldo Disponible</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#78BE20' }}>
              S/ {user?.balance?.toFixed(2) || '0.00'}
            </p>
            <p style={{ fontSize: '0.8rem', color: '#78BE20' }}>✓ Cuenta activa</p>
          </div>

          <div className="card" style={{ textAlign: 'center', borderBottom: '4px solid #78BE20' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🏦</div>
            <p style={{ color: '#666' }}>Número de Cuenta</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{user?.account_number}</p>
            <p style={{ fontSize: '0.8rem', color: '#78BE20' }}>Cuenta de Ahorros</p>
          </div>

          <div className="card" style={{ textAlign: 'center', borderBottom: '4px solid #78BE20' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
            <p style={{ color: '#666' }}>Cliente desde</p>
            <p style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
              {user?.created_at ? new Date(user.created_at).toLocaleDateString('es-PE', { year: 'numeric', month: 'long' }) : '2026'}
            </p>
            <p style={{ fontSize: '0.8rem', color: '#78BE20' }}>🌿 Cliente VIP</p>
          </div>
        </div>

        {/* Datos personales */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#78BE20', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🌿</span> Mis Datos Personales
          </h3>
          <div className="grid-2">
            <div><strong>Nombre completo:</strong> {user?.full_name}</div>
            <div><strong>Correo electrónico:</strong> {user?.email}</div>
            <div><strong>DNI:</strong> {user?.dni || 'No registrado'}</div>
            <div><strong>Teléfono:</strong> {user?.phone || 'No registrado'}</div>
          </div>
        </div>

        {/* Últimos movimientos */}
        <div className="card">
          <h3 style={{ color: '#78BE20', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>📊</span> Últimos Movimientos
          </h3>
          {transactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
              No hay movimientos recientes
            </p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr style={{ background: '#e8f5e0' }}>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Descripción</th>
                    <th style={{ textAlign: 'right' }}>Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((trans, index) => (
                    <tr key={trans.id} style={{ animation: `fadeIn ${0.3 + index * 0.1}s ease-out` }}>
                      <td>{new Date(trans.date).toLocaleDateString('es-PE')}</td>
                      <td>
                        <span className={`badge badge-${trans.type}`}>
                          {trans.type === 'deposit' ? 'Depósito' : 
                           trans.type === 'withdraw' ? 'Retiro' : 
                           trans.type === 'transfer' ? 'Transferencia' : 'Pago'}
                        </span>
                      </td>
                      <td>{trans.description}</td>
                      <td style={{ textAlign: 'right', fontWeight: 'bold', color: trans.amount > 0 ? '#78BE20' : '#e74c3c' }}>
                        {trans.amount > 0 ? '+' : '-'} S/ {Math.abs(trans.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}