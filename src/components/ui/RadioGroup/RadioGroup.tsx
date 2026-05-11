import styles from './RadioGroup.module.scss';

interface Option {
  value: string;
  label: string;
}

interface RadioGroupProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  name: string;
}

export const RadioGroup = ({ label, options, value, onChange, name }: RadioGroupProps) => (
  <fieldset className={styles.fieldset}>
    <legend className={styles.legend}>{label}</legend>
    <div className={styles.options}>
      {options.map((opt) => (
        <label key={opt.value} className={`${styles.option} ${value === opt.value ? styles.selected : ''}`}>
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className={styles.radio}
          />
          <span className={styles.dot} />
          <span className={styles.optLabel}>{opt.label}</span>
        </label>
      ))}
    </div>
  </fieldset>
);
