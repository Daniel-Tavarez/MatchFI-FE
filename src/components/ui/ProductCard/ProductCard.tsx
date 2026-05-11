import styles from './ProductCard.module.scss';

interface ProductCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  selected?: boolean;
  onClick: () => void;
}

export const ProductCard = ({ icon, title, description, selected, onClick }: ProductCardProps) => (
  <button
    type="button"
    className={`${styles.card} ${selected ? styles.selected : ''}`}
    onClick={onClick}
  >
    <span className={styles.icon}>{icon}</span>
    <span className={styles.title}>{title}</span>
    <span className={styles.desc}>{description}</span>
  </button>
);
