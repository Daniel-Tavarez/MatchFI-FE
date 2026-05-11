import styles from './InfoBox.module.scss';

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
}

export const InfoBox = ({ title, children }: InfoBoxProps) => (
  <aside className={styles.infoBox}>
    <p className={styles.title}>{title}</p>
    <p className={styles.body}>{children}</p>
  </aside>
);
