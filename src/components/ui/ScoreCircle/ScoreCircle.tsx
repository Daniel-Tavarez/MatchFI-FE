import styles from './ScoreCircle.module.scss';

interface ScoreCircleProps {
  score: number;
  intent: string;
}

export const ScoreCircle = ({ score, intent }: ScoreCircleProps) => (
  <div className={styles.wrapper}>
    <div className={styles.circle}>
      <span className={styles.score}>{score}</span>
      <span className={styles.unit}>PUNTOS</span>
    </div>
    <div className={styles.intent}>
      <span className={styles.intentLabel}>INTENCIÓN DE MATCH</span>
      <span className={styles.intentValue}>{intent}</span>
    </div>
  </div>
);
