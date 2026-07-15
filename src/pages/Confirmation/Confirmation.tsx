import { useNavigate } from 'react-router-dom';
import { ScoreCircle, Button, Badge } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { ROUTES } from '@constants/routes';
import styles from './Confirmation.module.scss';

const intentLabel = (score: number): string => {
  if (score >= 70) return 'ALTA';
  if (score >= 40) return 'MEDIA';
  return 'BAJA';
};

export const Confirmation = () => {
  const navigate = useNavigate();
  const { finalScore, userId, reset: resetForm } = useFormStore();
  const { userId: authUserId, clearAuth } = useAuthStore();

  const score = finalScore != null ? Math.round(finalScore) : null;

  // Hash de seguridad derivado del identificador del usuario (cosmético).
  const uid = userId ?? authUserId ?? '';
  const hash = uid
    ? `MF-${uid.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toUpperCase()}`
    : 'MF-PENDIENTE';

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
          {score != null ? (
            <ScoreCircle score={score} intent={intentLabel(score)} />
          ) : (
            <p className={styles.sub}>
              Tu puntaje aún no está disponible. Completa el formulario para
              generarlo.
            </p>
          )}
        </div>

        <div className={styles.divider} />

        <p className={styles.hash}>
          HASH DE SEGURIDAD:{' '}
          <span className={styles.hashCode}>{hash}</span>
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
