import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dropdown, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { financialCapacityService } from '@services/api/financialCapacityService';
import {
  monthlyIncomeOptions,
  sourceIncomeOptions,
  debtLevelOptions,
  employmentLengthOptions,
  creditHistoryOptions,
  toEnum,
} from '@constants/enums';
import { ROUTES } from '@constants/routes';
import styles from './FormStep3.module.scss';

export const FormStep3 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { financialCapacity, setFinancialCapacity, userId } = useFormStore();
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
      await financialCapacityService.create({
        UserId: effectiveUserId,
        MonthlyIncome: financialCapacity.monthlyIncome
          ? parseFloat(financialCapacity.monthlyIncome)
          : undefined,
        SourceIncome: toEnum(financialCapacity.sourceIncome),
        EmploymentLength: toEnum(financialCapacity.employmentLength),
        DebtLevel: toEnum(financialCapacity.debtLevel),
        CreditHistory: toEnum(financialCapacity.creditHistory),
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
    if (await handleSave()) navigate(ROUTES.FORM_STEP_4);
  };

  return (
    <div className={styles.page}>
      <StepProgress current={3} total={5} />
      <FormTabs activeRoute={location.pathname} />

      <div className={styles.card}>
        <h1 className={styles.title}>Financial Capacity</h1>

        <div className={styles.grid}>
          <Dropdown
            label="Monthly income"
            options={monthlyIncomeOptions}
            value={financialCapacity.monthlyIncome}
            onChange={(v) => setFinancialCapacity({ monthlyIncome: v })}
            placeholder="Select Monthly income"
          />
          <Dropdown
            label="Source of income"
            options={sourceIncomeOptions}
            value={financialCapacity.sourceIncome}
            onChange={(v) => setFinancialCapacity({ sourceIncome: v })}
            placeholder="Source of income"
          />
          <Dropdown
            label="Debt Level"
            options={debtLevelOptions}
            value={financialCapacity.debtLevel}
            onChange={(v) => setFinancialCapacity({ debtLevel: v })}
            placeholder="Select Debt Level"
          />
          <Dropdown
            label="Length of Employment"
            options={employmentLengthOptions}
            value={financialCapacity.employmentLength}
            onChange={(v) => setFinancialCapacity({ employmentLength: v })}
            placeholder="Select Length of Employment"
          />
          <Dropdown
            label="Credit History"
            options={creditHistoryOptions}
            value={financialCapacity.creditHistory}
            onChange={(v) => setFinancialCapacity({ creditHistory: v })}
            placeholder="Select Credit History"
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.nav}>
          <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_2)}>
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
