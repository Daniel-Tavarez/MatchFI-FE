import { Outlet } from 'react-router-dom';
import { Button } from '@components/ui';
import { useTheme } from '@hooks/useTheme';
import { env } from '@config/env';
import styles from './MainLayout.module.scss';

export const MainLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <h1 className={styles.brand}>{env.appName}</h1>
            <Button variant="ghost" size="sm" onClick={toggleTheme}>
              {theme === 'light' ? 'Dark' : 'Light'} mode
            </Button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} {env.appName}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
