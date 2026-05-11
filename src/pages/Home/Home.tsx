import { Button } from '@components/ui';
import styles from './Home.module.scss';

export const Home = () => {
  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <span className={styles.badge}>Vite + React + TypeScript + SCSS</span>
        <h1 className={styles.title}>
          Welcome to <span className={styles.brand}>MatchFI</span>
        </h1>
        <p className={styles.subtitle}>
          Boilerplate listo para escalar: rutas, estado global, data fetching,
          temas y arquitectura SCSS modular.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" size="lg">
            Get started
          </Button>
          <Button variant="secondary" size="lg">
            Documentation
          </Button>
        </div>
      </div>

      <div className={styles.features}>
        <article className={styles.card}>
          <h3>⚡️ Vite</h3>
          <p>Dev server ultrarrápido con HMR y build optimizado con Rollup.</p>
        </article>
        <article className={styles.card}>
          <h3>🎨 SCSS Modules</h3>
          <p>Estilos encapsulados, variables CSS para temas y mixins.</p>
        </article>
        <article className={styles.card}>
          <h3>🧠 Zustand</h3>
          <p>Estado global minimalista, sin boilerplate.</p>
        </article>
        <article className={styles.card}>
          <h3>🔄 React Query</h3>
          <p>Caché, refetch y sincronización del estado del servidor.</p>
        </article>
      </div>
    </section>
  );
};
