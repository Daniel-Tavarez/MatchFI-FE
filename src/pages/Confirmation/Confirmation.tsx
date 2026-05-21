import { useNavigate } from 'react-router-dom';
import { ScoreCircle, Button, Badge } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { ROUTES } from '@constants/routes';
import styles from './Confirmation.module.scss';

export const Confirmation = () => {
  const navigate = useNavigate();
  const { reset: resetForm } = useFormStore();
  const { clearAuth } = useAuthStore();

  const handleSignOut = () => {
    resetForm();
    clearAuth();
    navigate(ROUTES.HOME);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.successIcon} aria-hidden>✓</div>

        <div className={styles.header}>
          <Badge variant="meta">PERFIL COMPLETADO</Badge>
          <h1 className={styles.title}>¡PERFIL COMPLETADO!</h1>
          <p className={styles.sub}>
            Tu perfil será compartido con bancos compatibles para encontrar la
            mejor oferta.
          </p>
        </div>

        <div className={styles.divider} />

        <div className={styles.scoreSection}>
          <p className={styles.scoreLabel}>MATCHFI SMART SCORE</p>
          <ScoreCircle score={85} intent="ALTA" />
        </div>

        <div className={styles.divider} />

        <p className={styles.hash}>
          HASH DE SEGURIDAD:{' '}
          <span className={styles.hashCode}>MF-9928-XP-2024</span>
        </p>

        <div className={styles.actions}>
          <Button variant="ghost" onClick={handleSignOut}>
            CERRAR SESIÓN
          </Button>
          <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
            IR AL DASHBOARD
          </Button>
        </div>
      </div>
    </div>
  );
};
