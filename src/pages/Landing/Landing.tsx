import { useNavigate } from 'react-router-dom';
import { Button, Badge } from '@components/ui';
import { ROUTES } from '@constants/routes';
import styles from './Landing.module.scss';

const steps = [
  {
    num: '01',
    title: 'COMPLETA TU PERFIL',
    desc: 'Responde unas preguntas simples sobre tu negocio. Sin papeleo excesivo ni tecnicismos complicados.',
  },
  {
    num: '02',
    title: 'BUSCAMOS TU MATCH',
    desc: 'Nuestro sistema analiza cientos de opciones para encontrar los bancos que realmente quieren financiarte.',
  },
  {
    num: '03',
    title: 'RECIBE EL CRÉDITO',
    desc: 'Conéctate con el banco elegido y finaliza el proceso con términos claros y justos para tu crecimiento.',
  },
];

const stats = [
  { value: '+$2.4B', label: 'VOLUMEN OPERADO' },
  { value: '0.02s', label: 'LATENCIA EJECUCIÓN' },
  { value: '99.9%', label: 'SLA GARANTIZADO' },
  { value: '124k', label: 'USUARIOS GLOBALES' },
];

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} id="plataforma">
        <div className="container">
          <div className={styles.heroContent}>
            <Badge variant="outline">SIMPLICIDAD FINANCIERA</Badge>
            <h1 className={styles.heroTitle}>
              Consigue el financiamiento ideal para tus necesidades
            </h1>
            <p className={styles.heroSub}>
              Eliminamos la complejidad de buscar bancos. Nuestra tecnología te
              conecta directamente con la opción que mejor se adapta a tu perfil.
            </p>
            <div className={styles.heroCtas}>
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate(ROUTES.FORM_STEP_1)}
              >
                DESCUBRE TU OPCIÓN
              </Button>
            </div>
            <div className={styles.heroProfiles}>
              <span className={styles.heroOr}>O ELIGE TU PERFIL:</span>
              <button
                className={styles.profileLink}
                onClick={() => navigate(ROUTES.FORM_STEP_1)}
              >
                Soy Usuario
              </button>
              <span className={styles.heroOr}>·</span>
              <button className={styles.profileLink} onClick={() => navigate(ROUTES.LOGIN)}>
                Soy un Banco
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.process} id="soluciones">
        <div className="container">
          <div className={styles.sectionHeader}>
            <Badge variant="primary">CÓMO FUNCIONA</Badge>
            <h2 className={styles.sectionTitle}>¿Cómo funciona MatchFi?</h2>
          </div>
          <div className={styles.steps}>
            {steps.map((s) => (
              <div key={s.num} className={styles.step}>
                <span className={styles.stepNum}>{s.num}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats} id="nosotros">
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <Badge variant="outline">¿LISTO PARA VER TUS OPCIONES?</Badge>
            <h2 className={styles.ctaTitle}>
              Empieza gratis hoy mismo
            </h2>
            <p className={styles.ctaSub}>
              Sin compromisos. Sin comisiones ocultas. Solo el financiamiento que tu negocio merece.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(ROUTES.FORM_STEP_1)}
            >
              EMPEZAR GRATIS
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
