import styles from './Dropdown.module.scss';

interface Option {
  value: string;
  label: string;
}

interface DropdownProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const Dropdown = ({ label, options, value, onChange, placeholder = 'Selecciona una opción' }: DropdownProps) => (
  <div className={styles.field}>
    <label className={styles.label}>{label}</label>
    <div className={styles.selectWrapper}>
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className={styles.arrow} aria-hidden>▾</span>
    </div>
  </div>
);
