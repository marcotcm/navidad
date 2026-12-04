import { useState } from 'react';
import { Button } from '../components';
import { useApp } from '../hooks/useApp';

/**
 * Simple Barbie-pink login and registration page.
 */
export function AuthPage() {
  const { login, register } = useApp();
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isLogin) {
        await login(username, password);
      } else {
        await register(username, password);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
    setError('');
  };

  return (
    <section className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-roof" aria-hidden="true">
          <span className="auth-heart">♥</span>
        </div>

        <p className="auth-eyebrow">Calendario de Adviento</p>
        <h1 className="auth-title">
          {isLogin ? 'Bienvenida de nuevo' : 'Crea tu cuenta'}
        </h1>
        <p className="auth-subtitle">
          {isLogin
            ? 'Inicia sesión para ver tus sorpresas abiertas'
            : 'Regístrate para guardar cada día que abras'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Nombre</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Tu nombre"
              autoComplete="username"
              required
            />
          </label>

          <label className="auth-field">
            <span>Contraseña</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <Button type="submit" disabled={submitting} className="auth-submit">
            {submitting
              ? 'Cargando...'
              : isLogin
                ? 'Entrar al Calendario'
                : 'Registrarme'}
          </Button>
        </form>

        <div className="auth-switch">
          <span>
            {isLogin ? '¿Aún no tienes cuenta?' : '¿Ya tienes cuenta?'}
          </span>
          <button
            type="button"
            className="auth-link"
            onClick={toggleMode}
          >
            {isLogin ? 'Regístrate aquí' : 'Inicia sesión'}
          </button>
        </div>
      </div>
    </section>
  );
}
