import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Input, Button, Badge } from '@components/ui';
import { useAuthStore } from '@store/authStore';
import { userService } from '@services/api/userService';
import { ROUTES } from '@constants/routes';
import styles from './Login.module.scss';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();

  const fromRegistration = (location.state as { fromRegistration?: boolean } | null)?.fromRegistration;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await userService.login({ Email: email, Password: password });
      setAuth(response.Token, response.Id);
      navigate(fromRegistration ? ROUTES.FORM_STEP_2 : ROUTES.HOME);
    } catch {
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <Badge variant="primary">ACCESO SEGURO</Badge>
          <h1 className={styles.title}>Bienvenido de vuelta</h1>
          {fromRegistration ? (
            <p className={styles.sub}>
              Revisa tu correo para obtener tu contraseña temporal e ingresa para continuar con tu solicitud.
            </p>
          ) : (
            <p className={styles.sub}>
              Ingresa tus credenciales para acceder a tu cuenta MatchFi.
            </p>
          )}
        </div>

        {fromRegistration && (
          <div className={styles.notice}>
            <span className={styles.noticeIcon}>✉</span>
            <p>
              Hemos enviado una contraseña temporal a tu correo electrónico.
              Úsala para ingresar y completar tu perfil.
            </p>
          </div>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="EMAIL"
            type="email"
            placeholder="nombre@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="CONTRASEÑA"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.forgot}>
            <button
              type="button"
              className={styles.forgotLink}
              onClick={() => userService.forgotPassword(email)}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <Button variant="primary" size="lg" type="submit" isLoading={loading}>
            INICIAR SESIÓN
          </Button>
        </form>

        <p className={styles.footer}>
          ¿Aún no tienes cuenta?{' '}
          <button
            type="button"
            className={styles.signupLink}
            onClick={() => navigate(ROUTES.FORM_STEP_1)}
          >
            Empieza gratis
          </button>
        </p>
      </div>
    </div>
  );
};
