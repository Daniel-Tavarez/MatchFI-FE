import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dropdown, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { financialCapacityService } from '@services/api/financialCapacityService';
import { ROUTES } from '@constants/routes';
import styles from './FormStep3.module.scss';

const incomeOptions = [
  { value: '40000-60000', label: '40k – 60k' },
  { value: '60000-80000', label: '60k – 80k' },
  { value: '80000-100000', label: '80k – 100k' },
  { value: '100000-120000', label: '100k – 120k' },
];

const sourceOptions = [
  { value: 'salaried', label: 'Salaried / Employed' },
  { value: 'self-employed', label: 'Self-employed / Freelancer' },
  { value: 'business-owner', label: 'Business Owner' },
];

const debtOptions = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const employmentOptions = [
  { value: '1-2-years', label: '1-2 years' },
  { value: '3-5-years', label: '3-5 years' },
  { value: '6-plus-years', label: '6 years or more' },
];

export const FormStep3 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { financialCapacity, setFinancialCapacity, userId } = useFormStore();
  const { userId: authUserId } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const effectiveUserId = userId ?? authUserId ?? '';

  const handleSave = async () => {
    if (!effectiveUserId) return;
    setLoading(true);
    setError('');
    try {
      await financialCapacityService.create({
        UserId: effectiveUserId,
        MonthlyIncome: financialCapacity.monthlyIncome
          ? parseFloat(financialCapacity.monthlyIncome.split('-')[0])
          : undefined,
        SourceIncome: financialCapacity.sourceIncome || undefined,
        EmploymentLength: financialCapacity.employmentLength || undefined,
        DebtLevel: financialCapacity.debtLevel || undefined,
        CreditHistory: financialCapacity.creditHistory || undefined,
      });
    } catch {
      setError('No se pudo guardar. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    await handleSave();
    navigate(ROUTES.FORM_STEP_4);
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
            options={incomeOptions}
            value={financialCapacity.monthlyIncome}
            onChange={(v) => setFinancialCapacity({ monthlyIncome: v })}
            placeholder="Select Monthly income"
          />
          <Dropdown
            label="Source of income"
            options={sourceOptions}
            value={financialCapacity.sourceIncome}
            onChange={(v) => setFinancialCapacity({ sourceIncome: v })}
            placeholder="Source of income"
          />
          <Dropdown
            label="Debt Level"
            options={debtOptions}
            value={financialCapacity.debtLevel}
            onChange={(v) => setFinancialCapacity({ debtLevel: v })}
            placeholder="Select Debt Level"
          />
          <Dropdown
            label="Length of Employment"
            options={employmentOptions}
            value={financialCapacity.employmentLength}
            onChange={(v) => setFinancialCapacity({ employmentLength: v })}
            placeholder="Select Length of Employment"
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
