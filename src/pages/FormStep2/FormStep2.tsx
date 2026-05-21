import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dropdown, Input, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { requestedProductService } from '@services/api/requestedProductService';
import { ROUTES } from '@constants/routes';
import styles from './FormStep2.module.scss';

const productTypes = [
  { value: 'asset', label: 'Asset (activo)' },
  { value: 'liability', label: 'Liability (pasivo)' },
  { value: 'equity', label: 'Equity (capital)' },
  { value: 'derivative', label: 'Derivative (derivado)' },
];

const urgencyOptions = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const termOptions = [
  { value: '12', label: '12 meses' },
  { value: '24', label: '24 meses' },
  { value: '36', label: '36 meses' },
];

export const FormStep2 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { requestedProduct, setRequestedProduct, userId } = useFormStore();
  const { userId: authUserId } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const effectiveUserId = userId ?? authUserId ?? '';

  const handleSave = async () => {
    if (!effectiveUserId) return;
    setLoading(true);
    setError('');
    try {
      await requestedProductService.create({
        UserId: effectiveUserId,
        FinancialProductType: requestedProduct.financialProductType || undefined,
        LoanAmount: requestedProduct.loanAmount ? parseFloat(requestedProduct.loanAmount) : undefined,
        DesiredTerm: requestedProduct.desiredTerm ? parseInt(requestedProduct.desiredTerm) : undefined,
        Urgency: requestedProduct.urgency || undefined,
      });
    } catch {
      setError('No se pudo guardar. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    await handleSave();
    navigate(ROUTES.FORM_STEP_3);
  };

  return (
    <div className={styles.page}>
      <StepProgress current={2} total={5} />
      <FormTabs activeRoute={location.pathname} />

      <div className={styles.card}>
        <h1 className={styles.title}>Requested Product</h1>

        <div className={styles.grid}>
          <Dropdown
            label="Financial product type"
            options={productTypes}
            value={requestedProduct.financialProductType}
            onChange={(v) => setRequestedProduct({ financialProductType: v })}
            placeholder="Select financial product type"
          />
          <Dropdown
            label="Urgency"
            options={urgencyOptions}
            value={requestedProduct.urgency}
            onChange={(v) => setRequestedProduct({ urgency: v })}
            placeholder="Select Urgency"
          />
          <Input
            label="Loan amount"
            type="number"
            placeholder="Ingrese Monto deseado"
            value={requestedProduct.loanAmount}
            onChange={(e) => setRequestedProduct({ loanAmount: e.target.value })}
            min="0"
          />
          <Dropdown
            label="Desired term"
            options={termOptions}
            value={requestedProduct.desiredTerm}
            onChange={(v) => setRequestedProduct({ desiredTerm: v })}
            placeholder="Select financial product type"
          />
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.nav}>
          <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_1)}>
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
