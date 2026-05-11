import styles from './Footer.module.scss';

export const Footer = () => (
  <footer className={styles.footer}>
    <div className="container">
      <div className={styles.inner}>
        <p className={styles.copy}>
          © 2024 MATCHFI TECHNOLOGIES. CONECTANDO NEGOCIOS Y CAPITAL.
        </p>
        <nav className={styles.links}>
          <a href="#" className={styles.link}>PRIVACIDAD</a>
          <span className={styles.divider}>|</span>
          <a href="#" className={styles.link}>TÉRMINOS</a>
          <span className={styles.divider}>|</span>
          <a href="#" className={styles.link}>SEGURIDAD</a>
          <span className={styles.divider}>|</span>
          <a href="#" className={styles.link}>DOCUMENTACIÓN API</a>
        </nav>
      </div>
    </div>
  </footer>
);
