import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import styles from './FormTabs.module.scss';

const tabs = [
  { label: 'Requested Product',  route: ROUTES.FORM_STEP_2 },
  { label: 'Financial Capacity', route: ROUTES.FORM_STEP_3 },
  { label: 'Conditions',         route: ROUTES.FORM_STEP_4 },
  { label: 'Intentions',         route: ROUTES.FORM_STEP_5 },
];

interface FormTabsProps {
  activeRoute: string;
}

export const FormTabs = ({ activeRoute }: FormTabsProps) => {
  const navigate = useNavigate();

  return (
    <nav className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.route}
          type="button"
          className={`${styles.tab} ${activeRoute === tab.route ? styles.active : ''}`}
          onClick={() => navigate(tab.route)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
};
