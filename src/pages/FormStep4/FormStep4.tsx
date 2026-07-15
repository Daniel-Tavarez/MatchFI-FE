import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Input, Dropdown, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { conditionService } from '@services/api/conditionService';
import { flexibilityOptions, toEnum } from '@constants/enums';
import { ROUTES } from '@constants/routes';
import styles from './FormStep4.module.scss';

export const FormStep4 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { conditions, setConditions, userId } = useFormStore();
  const { userId: authUserId } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const effectiveUserId = userId ?? authUserId ?? '';

  const handleSave = async (): Promise<boolean> => {
    if (!effectiveUserId) {
      setError('Tu sesión expiró. Vuelve al paso 1 para continuar.');
      return false;
    }
    setLoading(true);
    setError('');
    try {
      await conditionService.create({
        UserId: effectiveUserId,
        MinimumRate: conditions.minimumRate ? parseFloat(conditions.minimumRate) : undefined,
        MaximumRate: conditions.maximumRate ? parseFloat(conditions.maximumRate) : undefined,
        MaxMonthlyInstallment: conditions.maxMonthlyInstallment
          ? parseFloat(conditions.maxMonthlyInstallment)
          : undefined,
        FlexibilityTerms: toEnum(conditions.flexibilityTerms),
      });
      return true;
    } catch {
      setError('No se pudo guardar. Intenta nuevamente.');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (await handleSave()) navigate(ROUTES.FORM_STEP_5);
  };

  return (
    <div className={styles.page}>
      <StepProgress current={4} total={5} />
      <FormTabs activeRoute={location.pathname} />

      <div className={styles.card}>
        <h1 className={styles.title}>Conditions</h1>

        <div className={styles.grid}>
          <Input
            label="Acceptable rate range (min %)"
            type="number"
            placeholder="Ej. 5"
            value={conditions.minimumRate}
            onChange={(e) => setConditions({ minimumRate: e.target.value })}
            min="0"
            max="100"
          />
          <Input
            label="Acceptable rate range (max %)"
            type="number"
            placeholder="Ej. 18"
            value={conditions.maximumRate}
            onChange={(e) => setConditions({ maximumRate: e.target.value })}
            min="0"
            max="100"
          />
          <Input
            label="Maximum monthly installment"
            type="number"
            placeholder="Ej. 15,000"
            value={conditions.maxMonthlyInstallment}
            onChange={(e) => setConditions({ maxMonthlyInstallment: e.target.value })}
            min="0"
          />
        </div>

        <div className={styles.halfGrid}>
          <Dropdown
            label="Flexibility of terms"
            options={flexibilityOptions}
            value={conditions.flexibilityTerms}
            onChange={(v) => setConditions({ flexibilityTerms: v })}
            placeholder="Select flexibility"
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.nav}>
          <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_3)}>
            {'< Back'}
          </Button>
          <Button variant="secondary" onClick={handleSave} isLoading={loading}>
            Save
          </Button>
          <Button variant="primary" onClick={handleNext}>
            {'Next >'}
          </Button>
        </div>
      </div>
    </div>
  );
};
