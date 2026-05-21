import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Dropdown, Checkbox, Button, StepProgress, FormTabs } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { intentionService } from '@services/api/intentionService';
import { ROUTES } from '@constants/routes';
import styles from './FormStep5.module.scss';

const bankConversationOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

const documentsOptions = [
  { value: 'all', label: 'All documents ready' },
  { value: 'partial', label: 'Partial documents' },
  { value: 'none', label: 'Not yet' },
];

const timeOptions = [
  { value: '1-2-weeks', label: '1-2 weeks' },
  { value: '3-5-weeks', label: '3-5 weeks' },
  { value: '6-plus-weeks', label: '6 weeks or more' },
];

export const FormStep5 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { intentions, setIntentions, userId } = useFormStore();
  const { userId: authUserId } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const effectiveUserId = userId ?? authUserId ?? '';

  const handleSubmit = async () => {
    if (!effectiveUserId) return;
    setLoading(true);
    setError('');
    try {
      await intentionService.create({
        UserId: effectiveUserId,
        BankConnections: intentions.bankConnections || undefined,
        AvailableDocuments: intentions.availableDocuments || undefined,
        AuthorizeBankContact: intentions.authorizeBankContact,
        TimeToDecide: intentions.timeToDecide || undefined,
      });
      navigate(ROUTES.CONFIRMATION);
    } catch {
      setError('No se pudo guardar. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <StepProgress current={5} total={5} />
      <FormTabs activeRoute={location.pathname} />

      <div className={styles.card}>
        <h1 className={styles.title}>Financial Capacity</h1>

        <div className={styles.grid}>
          <Dropdown
            label="Do you have conversations with other banks?"
            options={bankConversationOptions}
            value={intentions.bankConnections}
            onChange={(v) => setIntentions({ bankConnections: v })}
            placeholder="Select an option"
          />
          <Dropdown
            label="Do you have personal Documents Available?"
            options={documentsOptions}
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
            options={timeOptions}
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
