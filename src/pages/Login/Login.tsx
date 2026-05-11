import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button, Badge } from '@components/ui';
import { ROUTES } from '@constants/routes';
import styles from './Login.module.scss';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(ROUTES.HOME);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <Badge variant="primary">ACCESO SEGURO</Badge>
          <h1 className={styles.title}>Bienvenido de vuelta</h1>
          <p className={styles.sub}>
            Ingresa tus credenciales para acceder a tu cuenta MatchFi.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="EMAIL CORPORATIVO/PERSONAL"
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

          <div className={styles.forgot}>
            <button type="button" className={styles.forgotLink}>
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <Button variant="primary" size="lg" type="submit">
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
