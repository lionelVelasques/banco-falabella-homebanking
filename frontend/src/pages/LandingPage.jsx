import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [showGreeting, setShowGreeting] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Mostrar saludo al cargar
    setShowGreeting(true);
    setTimeout(() => setShowGreeting(false), 5000);

    // Actualizar hora
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      let greeting = '';
      if (hours < 12) greeting = '🌅 Buenos días';
      else if (hours < 18) greeting = '☀️ Buenas tardes';
      else greeting = '🌙 Buenas noches';
      setCurrentTime(greeting);
    };
    updateTime();
  }, []);

  const saludos = [
    { icon: '🌿', text: '¡Bienvenido a Banco Falabella!', color: '#78BE20' },
    { icon: '💚', text: 'Tu futuro financiero comienza aquí', color: '#5e9e15' },
    { icon: '🏦', text: 'La banca que cuida de ti', color: '#78BE20' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Toast de saludo */}
      {showGreeting && (
        <div className="toast-notification" style={{ background: 'linear-gradient(135deg, #78BE20, #5e9e15)', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '2rem' }}>🌿</span>
            <div>
              <strong>{currentTime}</strong>
              <p style={{ margin: 0, fontSize: '0.85rem' }}>¡Gracias por visitar Banco Falabella!</p>
            </div>
          </div>
        </div>
      )}

      {/* Header Premium */}
      <nav className="header-nav">
        <div className="header-top">
          <div className="logo">
            <span className="logo-icon">🌿</span>
            <span>Banco Falabella</span>
          </div>
          <div className="nav-links">
            <span>TARJETAS DE CRÉDITO</span>
            <span>CRÉDITOS</span>
            <span>CUENTAS</span>
            <span>CMR PUNTOS</span>
            <span>SEGUROS</span>
            <span>PROMOCIONES</span>
            <span>SOSTENIBILIDAD</span>
            <span>EDUCACIÓN FINANCIERA</span>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => navigate('/login')}>
              🌿 Banca por Internet
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section con saludo dinámico */}
      <section className="hero-section">
        <div className="hero-content">
          <div style={{ fontSize: '4rem', marginBottom: '1rem', animation: 'float 3s ease-in-out infinite' }}>
            🌿
          </div>
          <h1 className="hero-title">
            {saludos[Math.floor(Date.now() / 10000) % saludos.length].text}
          </h1>
          <p className="hero-subtitle">
            🌱 Abre tu cuenta en 5 minutos y empieza a disfrutar los beneficios
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-outline-white" onClick={() => navigate('/register')}>
              🌿 Abrir Cuenta Gratis
            </button>
            <button className="btn btn-outline-white" onClick={() => navigate('/login')}>
              🔐 Banca por Internet
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '3rem 2rem', background: 'white' }}>
        <div className="grid-3" style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', color: '#78BE20' }}>🌿</div>
            <h3 style={{ fontSize: '2rem', color: '#78BE20' }}>500+</h3>
            <p>Clientes satisfechos</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', color: '#78BE20' }}>💰</div>
            <h3 style={{ fontSize: '2rem', color: '#78BE20' }}>S/ 10M+</h3>
            <p>En créditos otorgados</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', color: '#78BE20' }}>⭐</div>
            <h3 style={{ fontSize: '2rem', color: '#78BE20' }}>4.8</h3>
            <p>Calificación de clientes</p>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section style={{ padding: '3rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#78BE20', marginBottom: '2rem', fontSize: '2rem' }}>
          🌿 Nuestros productos
        </h2>
        <div className="grid-3">
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💳</div>
            <h3 style={{ color: '#78BE20' }}>CMR Tarjeta de Crédito</h3>
            <p style={{ color: '#666', margin: '1rem 0' }}>Acumula puntos y canjea por productos exclusivos</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#78BE20' }}>Sin membresía</p>
            <button className="btn btn-primary" onClick={() => navigate('/register')} style={{ marginTop: '1rem' }}>
              Solicitar ahora
            </button>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏦</div>
            <h3 style={{ color: '#78BE20' }}>Cuenta Sueldo</h3>
            <p style={{ color: '#666', margin: '1rem 0' }}>Gana 4.6% TREA, yapea sin costo</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#78BE20' }}>Sin comisiones</p>
            <button className="btn btn-primary" onClick={() => navigate('/register')} style={{ marginTop: '1rem' }}>
              Abrir cuenta
            </button>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📱</div>
            <h3 style={{ color: '#78BE20' }}>Préstamo Express</h3>
            <p style={{ color: '#666', margin: '1rem 0' }}>Desde S/500 hasta S/50,000</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#78BE20' }}>Aprobación 24h</p>
            <button className="btn btn-primary" onClick={() => navigate('/register')} style={{ marginTop: '1rem' }}>
              Simular préstamo
            </button>
          </div>
        </div>
      </section>

      {/* Promociones */}
      <section style={{ background: '#e8f5e0', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: '#78BE20', marginBottom: '2rem' }}>
            🎉 Promociones exclusivas para ti
          </h2>
          <div className="grid-3">
            <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 10, right: 10, background: '#78BE20', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.7rem' }}>
                30% OFF
              </div>
              <h3 style={{ color: '#78BE20' }}>🍗 POLLO DAYS</h3>
              <p>Pollo + papas + complemento</p>
              <p><strong>Exclusivo Banco Falabella</strong></p>
            </div>
            <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 10, right: 10, background: '#78BE20', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.7rem' }}>
                -30%
              </div>
              <h3 style={{ color: '#78BE20' }}>🚗 Uber</h3>
              <p>Hasta 30% de descuento</p>
              <p><strong>4 viajes por usuario</strong></p>
            </div>
            <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 10, right: 10, background: '#78BE20', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.7rem' }}>
                S/10.90
              </div>
              <h3 style={{ color: '#78BE20' }}>🎬 CINEMARK</h3>
              <p>Entradas 2D a precio especial</p>
              <p><span style={{ textDecoration: 'line-through' }}>Regular: S/25.00</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-section">
            <h4>🌿 SOBRE BANCO FALABELLA</h4>
            <p>Quiénes Somos</p>
            <p>Trabaja con nosotros</p>
            <p>Sostenibilidad</p>
            <p>Extranet</p>
          </div>
          <div className="footer-section">
            <h4>🌿 TRANSPARENCIA</h4>
            <p>Documentos de transparencia</p>
            <p>Información CMR puntos</p>
            <p>Tasas y tarifas</p>
            <p>Contratos</p>
          </div>
          <div className="footer-section">
            <h4>🌿 EDUCACIÓN FINANCIERA</h4>
            <p>Tips de ahorro</p>
            <p>Prevención de fraudes</p>
            <p>Planificación financiera</p>
            <p>Blog financiero</p>
          </div>
          <div className="footer-section">
            <h4>🌿 CONTÁCTANOS</h4>
            <p>0800-00-123</p>
            <p>Línea gratuita</p>
            <p>Lun a Vie 8am-8pm</p>
            <p>Libro de Reclamaciones</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Banco Falabella S.A. | Supervisada por la SBS | Todos los derechos reservados © 2026</p>
          <p style={{ marginTop: '0.5rem' }}>🌿 Cuidamos tu dinero como si fuera nuestro 🌿</p>
        </div>
      </footer>
    </div>
  );
}