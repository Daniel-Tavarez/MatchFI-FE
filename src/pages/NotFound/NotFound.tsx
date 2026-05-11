import { Link } from 'react-router-dom';
import { Button } from '@components/ui';
import { ROUTES } from '@constants/routes';
import styles from './NotFound.module.scss';

export const NotFound = () => {
  return (
    <section className={styles.notFound}>
      <h1 className={styles.code}>404</h1>
      <h2>Page not found</h2>
      <p>The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link to={ROUTES.HOME}>
        <Button variant="primary">Go home</Button>
      </Link>
    </section>
  );
};
