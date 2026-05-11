import styles from './Badge.module.scss';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'meta' | 'outline';
}

export const Badge = ({ children, variant = 'outline' }: BadgeProps) => (
  <span className={`${styles.badge} ${styles[variant]}`}>{children}</span>
);
