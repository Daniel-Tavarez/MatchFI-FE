import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { Button } from '@components/ui';
import styles from './Navbar.module.scss';

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.nav}>
      <div className="container">
        <div className={styles.inner}>
          <Link to={ROUTES.HOME} className={styles.logo}>
            MatchFi
          </Link>

          <nav className={styles.links}>
            <a href="#plataforma" className={styles.link}>Plataforma</a>
            <a href="#soluciones" className={styles.link}>Soluciones</a>
            <a href="#nosotros" className={styles.link}>Nosotros</a>
          </nav>

          <div className={styles.actions}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.LOGIN)}
            >
              INICIAR SESIÓN
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
