import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, guardarSesion } from '../services/authService';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: '',
    document_number: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    accept_terms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim() || formData.full_name.length < 3) {
      newErrors.full_name = 'Ingresa tu nombre completo';
    }

    if (!formData.document_number.trim()) {
      newErrors.document_number = 'Ingresa tu DNI';
    } else if (!/^\d{8}$/.test(formData.document_number)) {
      newErrors.document_number = 'El DNI debe tener 8 dígitos';
    }

    if (!formData.email) {
      newErrors.email = 'Ingresa tu correo electrónico';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Correo inválido';
    }

    if (!formData.phone) {
      newErrors.phone = 'Ingresa tu celular';
    } else if (!/^\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'El celular debe tener 9 dígitos';
    }

    if (!formData.password) {
      newErrors.password = 'Ingresa una contraseña';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Mínimo 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (!formData.accept_terms) {
      newErrors.accept_terms = 'Debes aceptar los términos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError('');

    if (!validateForm()) return;

    setLoading(true);
    try {
      const data = await register({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        dni: formData.document_number,
        phone: formData.phone
      });

      if (data.success) {
        guardarSesion(data.token, data.user);
        navigate('/dashboard');
      } else {
        setGeneralError(data.message || 'Error al registrarse');
      }
    } catch (err) {
      setGeneralError(err.response?.data?.message || 'Error al conectar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <nav style={{ background: 'white', padding: '1rem 2rem', borderBottom: '2px solid #78BE20' }}>
        <Link to="/" style={{ color: '#78BE20', textDecoration: 'none', fontSize: '1.3rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.5rem' }}>🌿</span> Banco Falabella
        </Link>
      </nav>

      <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
        <div className="card" style={{ maxWidth: 550, width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '3rem' }}>🌿</span>
            <h2 style={{ color: '#78BE20', marginTop: '0.5rem' }}>Abre tu Cuenta Gratis</h2>
            <p style={{ color: '#666' }}>¡Recibe S/500 de bono de bienvenida!</p>
          </div>

          {generalError && (
            <div style={{ background: '#fee', color: '#e74c3c', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center' }}>
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombres y Apellidos <span className="required">*</span></label>
              <input type="text" name="full_name" className="form-input" value={formData.full_name} onChange={handleChange} />
              {errors.full_name && <span className="error-message">{errors.full_name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">DNI <span className="required">*</span></label>
              <input type="text" name="document_number" className="form-input" value={formData.document_number} onChange={handleChange} placeholder="12345678" />
              {errors.document_number && <span className="error-message">{errors.document_number}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Correo Electrónico <span className="required">*</span></label>
              <input type="email" name="email" className="form-input" value={formData.email} onChange={handleChange} />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Celular <span className="required">*</span></label>
              <input type="tel" name="phone" className="form-input" value={formData.phone} onChange={handleChange} placeholder="987654321" />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Contraseña <span className="required">*</span></label>
              <input type="password" name="password" className="form-input" value={formData.password} onChange={handleChange} />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Confirmar Contraseña <span className="required">*</span></label>
              <input type="password" name="confirmPassword" className="form-input" value={formData.confirmPassword} onChange={handleChange} />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input type="checkbox" name="accept_terms" checked={formData.accept_terms} onChange={handleChange} style={{ width: 'auto' }} />
                <span>Acepto <a href="#" style={{ color: '#78BE20' }}>Términos y Condiciones</a></span>
              </label>
              {errors.accept_terms && <span className="error-message">{errors.accept_terms}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '1rem' }}>
              {loading ? 'Creando cuenta...' : '🌿 Abrir Cuenta Gratis'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem' }}>
            ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#78BE20', fontWeight: 'bold' }}>Iniciar Sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}