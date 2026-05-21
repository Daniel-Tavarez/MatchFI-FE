import styles from './Checkbox.module.scss';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

export const Checkbox = ({ label, checked, onChange, id }: CheckboxProps) => {
  const checkId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <label className={styles.wrapper} htmlFor={checkId}>
      <input
        type="checkbox"
        id={checkId}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={styles.input}
      />
      <span className={styles.box} aria-hidden>
        {checked && <span className={styles.check}>✓</span>}
      </span>
      <span className={styles.label}>{label}</span>
    </label>
  );
};
