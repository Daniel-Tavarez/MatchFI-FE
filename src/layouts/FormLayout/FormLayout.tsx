import { Outlet } from 'react-router-dom';
import { Navbar, Footer } from '@components/ui';
import styles from './FormLayout.module.scss';

export const FormLayout = () => (
  <div className={styles.layout}>
    <Navbar />
    <main className={styles.main}>
      <div className={styles.content}>
        <Outlet />
      </div>
    </main>
    <Footer />
  </div>
);
