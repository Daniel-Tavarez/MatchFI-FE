import { useNavigate } from 'react-router-dom';
import { StepProgress, Input, InfoBox, Button } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { ROUTES } from '@constants/routes';
import styles from './FormStep3.module.scss';

export const FormStep3 = () => {
  const navigate = useNavigate();
  const { fullName, email, setFullName, setEmail } = useFormStore();

  const isValid = fullName.trim() && email.trim();

  return (
    <div className={styles.page}>
      <StepProgress current={3} total={3} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <h1 className={styles.title}>Datos de Contacto</h1>

          <div className={styles.fields}>
            <Input
              label="NOMBRE COMPLETO"
              type="text"
              placeholder="Ej. Juan Pérez"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <Input
              label="EMAIL CORPORATIVO/PERSONAL"
              type="email"
              placeholder="nombre@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <aside className={styles.side}>
          <InfoBox title="¿POR QUÉ PREGUNTAMOS ESTO?">
            Tus datos de contacto nos permiten conectarte de forma segura con
            los bancos seleccionados. Nunca compartimos tu información sin tu
            consentimiento explícito.
          </InfoBox>
        </aside>
      </div>

      <div className={styles.nav}>
        <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_2)}>
          ATRÁS
        </Button>
        <Button
          variant="primary"
          onClick={() => navigate(ROUTES.CONFIRMATION)}
          disabled={!isValid}
        >
          CONTINUAR
        </Button>
      </div>
    </div>
  );
};
