import styles from './StepProgress.module.scss';

interface StepProgressProps {
  current: number;
  total: number;
}

export const StepProgress = ({ current, total }: StepProgressProps) => (
  <div className={styles.wrapper}>
    <div className={styles.bar}>
      <div
        className={styles.fill}
        style={{ width: `${(current / total) * 100}%` }}
      />
    </div>
    <p className={styles.label}>
      PASO {String(current).padStart(2, '0')} DE {String(total).padStart(2, '0')}
    </p>
  </div>
);
