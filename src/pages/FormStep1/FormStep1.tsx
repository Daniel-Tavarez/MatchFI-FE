import { useNavigate } from 'react-router-dom';
import { StepProgress, ProductCard, InfoBox, Button } from '@components/ui';
import { useFormStore } from '@store/formStore';
import type { ProductType } from '@store/formStore';
import { ROUTES } from '@constants/routes';
import styles from './FormStep1.module.scss';

const products: { value: ProductType; icon: string; title: string; desc: string }[] = [
  {
    value: 'prestamo-personal',
    icon: '💳',
    title: 'PRÉSTAMO PERSONAL',
    desc: 'Para gastos diarios o consolidación.',
  },
  {
    value: 'credito-hipotecario',
    icon: '🏠',
    title: 'CRÉDITO HIPOTECARIO',
    desc: 'Compra de vivienda o remodelación.',
  },
  {
    value: 'tarjeta-credito',
    icon: '💰',
    title: 'TARJETA DE CRÉDITO',
    desc: 'Beneficios y flexibilidad de pago.',
  },
  {
    value: 'linea-comercial',
    icon: '📈',
    title: 'LÍNEA COMERCIAL',
    desc: 'Impulsa el crecimiento de tu negocio.',
  },
];

export const FormStep1 = () => {
  const navigate = useNavigate();
  const { productType, setProduct } = useFormStore();

  return (
    <div className={styles.page}>
      <StepProgress current={1} total={3} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <h1 className={styles.title}>¿En qué podemos ayudarte hoy?</h1>

          <div className={styles.products}>
            {products.map((p) => (
              <ProductCard
                key={p.value}
                icon={p.icon}
                title={p.title}
                description={p.desc}
                selected={productType === p.value}
                onClick={() => setProduct(p.value)}
              />
            ))}
          </div>
        </div>

        <aside className={styles.side}>
          <InfoBox title="¿POR QUÉ PREGUNTAMOS ESTO?">
            Conocer el tipo de producto nos permite filtrar más de 50
            instituciones financieras para mostrarte solo aquellas con las
            mejores tasas para tu necesidad específica.
          </InfoBox>
        </aside>
      </div>

      <div className={styles.nav}>
        <Button variant="ghost" onClick={() => navigate(ROUTES.HOME)}>
          ATRÁS
        </Button>
        <Button
          variant="primary"
          onClick={() => navigate(ROUTES.FORM_STEP_2)}
          disabled={!productType}
        >
          CONTINUAR
        </Button>
      </div>
    </div>
  );
};
