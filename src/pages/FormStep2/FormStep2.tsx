import { useNavigate } from 'react-router-dom';
import { StepProgress, Dropdown, Input, RadioGroup, InfoBox, Button } from '@components/ui';
import { useFormStore } from '@store/formStore';
import type { IncomeRange, EmploymentStatus } from '@store/formStore';
import { ROUTES } from '@constants/routes';
import styles from './FormStep2.module.scss';

const incomeOptions = [
  { value: 'menos-1500', label: 'Menos de $1,500' },
  { value: '1500-3000', label: '$1,500 – $3,000' },
  { value: '3000-6000', label: '$3,000 – $6,000' },
  { value: '6000-12000', label: '$6,000 – $12,000' },
  { value: 'mas-12000', label: 'Más de $12,000' },
];

const employmentOptions = [
  { value: 'asalariado', label: 'ASALARIADO' },
  { value: 'independiente', label: 'INDEPENDIENTE' },
  { value: 'pensionado', label: 'PENSIONADO' },
];

export const FormStep2 = () => {
  const navigate = useNavigate();
  const { incomeRange, debtRatio, employmentStatus, setIncomeRange, setDebtRatio, setEmploymentStatus } = useFormStore();

  const isValid = incomeRange && debtRatio && employmentStatus;

  return (
    <div className={styles.page}>
      <StepProgress current={2} total={3} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <h1 className={styles.title}>Detalles Financieros</h1>

          <div className={styles.fields}>
            <Dropdown
              label="RANGO DE INGRESOS MENSUALES"
              options={incomeOptions}
              value={incomeRange}
              onChange={(v) => setIncomeRange(v as IncomeRange)}
              placeholder="Selecciona un rango"
            />

            <Input
              label="NIVEL DE DEUDA (DTI %)"
              type="number"
              placeholder="Ej. 35"
              value={debtRatio}
              onChange={(e) => setDebtRatio(e.target.value)}
              min="0"
              max="100"
            />

            <RadioGroup
              label="SITUACIÓN LABORAL"
              name="employment"
              options={employmentOptions}
              value={employmentStatus}
              onChange={(v) => setEmploymentStatus(v as EmploymentStatus)}
            />
          </div>
        </div>

        <aside className={styles.side}>
          <InfoBox title="¿POR QUÉ PREGUNTAMOS ESTO?">
            Tu situación financiera nos ayuda a identificar qué instituciones
            tienen programas activos que se adaptan exactamente a tu perfil,
            maximizando tus chances de aprobación.
          </InfoBox>
        </aside>
      </div>

      <div className={styles.nav}>
        <Button variant="ghost" onClick={() => navigate(ROUTES.FORM_STEP_1)}>
          ATRÁS
        </Button>
        <Button
          variant="primary"
          onClick={() => navigate(ROUTES.FORM_STEP_3)}
          disabled={!isValid}
        >
          CONTINUAR
        </Button>
      </div>
    </div>
  );
};
