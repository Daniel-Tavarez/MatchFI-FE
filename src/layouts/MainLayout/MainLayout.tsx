import { Outlet } from 'react-router-dom';
import { Navbar, Footer } from '@components/ui';
import styles from './MainLayout.module.scss';

export const MainLayout = () => (
  <div className={styles.layout}>
    <Navbar />
    <main className={styles.main}>
      <Outlet />
    </main>
    <Footer />
  </div>
);
