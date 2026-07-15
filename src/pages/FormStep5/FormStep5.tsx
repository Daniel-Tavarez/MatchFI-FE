import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dropdown, Checkbox, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { intentionService } from '@services/api/intentionService';
import { smartScoreService } from '@services/api/smartScoreService';
import {
  bankConnectionsOptions,
  availableDocumentsOptions,
  timeToDecideOptions,
  toEnum,
} from '@constants/enums';
import { ROUTES } from '@constants/routes';
import styles from './FormStep5.module.scss';

export const FormStep5 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { intentions, setIntentions, userId, setFinalScore } = useFormStore();
  const { userId: authUserId } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const effectiveUserId = userId ?? authUserId ?? '';

  const handleSubmit = async () => {
    if (!effectiveUserId) {
      setError('Tu sesión expiró. Vuelve al paso 1 para continuar.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // 1. Guarda la intención (último bloque de datos del perfil).
      await intentionService.create({
        UserId: effectiveUserId,
        BankConnections: toEnum(intentions.bankConnections),
        AvailableDocuments: toEnum(intentions.availableDocuments),
        AuthorizeBankContact: intentions.authorizeBankContact,
        TimeToDecide: toEnum(intentions.timeToDecide),
      });

      // 2. El backend arma el SmartScore con todos los datos y devuelve el
      //    puntaje final calculado.
      const result = await smartScoreService.generate(effectiveUserId);
      setFinalScore(result.FinalScore ?? null);

      navigate(ROUTES.CONFIRMATION);
    } catch {
      setError('No se pudo calcular tu puntaje. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <StepProgress current={5} total={5} />
      <FormTabs activeRoute={location.pathname} />

      <div className={styles.card}>
        <h1 className={styles.title}>Intentions</h1>

        <div className={styles.grid}>
          <Dropdown
            label="Do you have conversations with other banks?"
            options={bankConnectionsOptions}
            value={intentions.bankConnections}
            onChange={(v) => setIntentions({ bankConnections: v })}
            placeholder="Select an option"
          />
          <Dropdown
            label="Do you have personal Documents Available?"
            options={availableDocumentsOptions}
            value={intentions.availableDocuments}
            onChange={(v) => setIntentions({ availableDocuments: v })}
            placeholder="Select an option"
          />
        </div>

        <div className={styles.row}>
          <div className={styles.checkGroup}>
            <p className={styles.checkLabel}>Authorize bank contact?</p>
            <Checkbox
              label="Yes"
              checked={intentions.authorizeBankContact}
              onChange={(v) => setIntentions({ authorizeBankContact: v })}
            />
            <Checkbox
              label="No"
              checked={!intentions.authorizeBankContact}
              onChange={(v) => setIntentions({ authorizeBankContact: !v })}
            />
          </div>

          <Dropdown
            label="Time to decide"
            options={timeToDecideOptions}
            value={intentions.timeToDecide}
            onChange={(v) => setIntentions({ timeToDecide: v })}
            placeholder="Select time to decide"
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.nav}>
          <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_4)}>
            {'< Back'}
          </Button>
          <Button variant="primary" onClick={handleSubmit} isLoading={loading}>
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};
