import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Input, Dropdown, Button, StepProgress } from '@components/ui';
import { useFormStore } from '@store/formStore';
import { useAuthStore } from '@store/authStore';
import { userService } from '@services/api/userService';
import { generateTempPassword } from '@utils/password';
import { ROUTES } from '@constants/routes';
import styles from './FormStep1.module.scss';

const countryOptions = [
  { value: 'DO', label: 'República Dominicana' },
  { value: 'US', label: 'United States' },
  { value: 'CO', label: 'Colombia' },
  { value: 'CA', label: 'Canadá' },
  { value: 'BO', label: 'Bolivia' },
];

const cityOptions = [
  { value: 'distrito-nacional', label: 'Distrito Nacional' },
  { value: 'santo-domingo-este', label: 'Santo Domingo Este' },
  { value: 'pedernales', label: 'Pedernales' },
  { value: 'barahona', label: 'Barahona' },
];

export const FormStep1 = () => {
  const navigate = useNavigate();
  const { basicInfo, setBasicInfo, setUserId } = useFormStore();
  const { setAuth } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setBasicInfo({ [field]: value });
  };

  const isValid =
    basicInfo.name.trim() &&
    basicInfo.lastName.trim() &&
    basicInfo.email.trim() &&
    basicInfo.clientType;

  const handleSubmit = async () => {
    if (!isValid) return;
    setLoading(true);
    setError('');

    // Registramos con una contraseña temporal y, acto seguido, iniciamos
    // sesión para obtener el token JWT + userId. Todos los endpoints de datos
    // requieren autenticación, así el resto del formulario puede guardar.
    const password = generateTempPassword();

    try {
      await userService.register({
        Name: basicInfo.name,
        LastName: basicInfo.lastName,
        Email: basicInfo.email,
        Password: password,
        PhoneNumber: basicInfo.phoneNumber || undefined,
        Country: basicInfo.country || undefined,
        CitySector: basicInfo.citySector || undefined,
        Role: 0,
        IsActive: true,
      });

      const session = await userService.login({
        Email: basicInfo.email,
        Password: password,
      });

      setAuth(session.Token, session.Id);
      setUserId(session.Id);
      navigate(ROUTES.FORM_STEP_2);
    } catch (err) {
      const message =
        axios.isAxiosError(err) && (err.response?.data as { mensaje?: string })?.mensaje;
      setError(
        message === 'El correo ya esta registrado'
          ? 'Este correo ya está registrado. Inicia sesión para continuar.'
          : 'No se pudo completar el registro. Intenta nuevamente.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <StepProgress current={1} total={5} />

      <div className={styles.card}>
        <h1 className={styles.title}>Basic Information</h1>

        <div className={styles.grid}>
          <Input
            label="Name"
            type="text"
            placeholder="Nombre"
            value={basicInfo.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
          <Input
            label="Last Name"
            type="text"
            placeholder="Apellido"
            value={basicInfo.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            placeholder="correo@ejemplo.com"
            value={basicInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 809 000 0000"
            value={basicInfo.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
          />
        </div>

        <div className={styles.row}>
          <Dropdown
            label="Country"
            options={countryOptions}
            value={basicInfo.country}
            onChange={(v) => handleChange('country', v)}
            placeholder="Select Country"
          />
          <Dropdown
            label="City / Sector"
            options={cityOptions}
            value={basicInfo.citySector}
            onChange={(v) => handleChange('citySector', v)}
            placeholder="Select City/Sector"
          />
          <fieldset className={styles.clientType}>
            <legend className={styles.clientTypeLabel}>Client Type</legend>
            <label className={`${styles.checkOption} ${basicInfo.clientType === 'individual' ? styles.checked : ''}`}>
              <input
                type="checkbox"
                checked={basicInfo.clientType === 'individual'}
                onChange={() => handleChange('clientType', 'individual')}
                className={styles.hiddenInput}
              />
              <span className={styles.checkBox}>{basicInfo.clientType === 'individual' && '✓'}</span>
              Individual
            </label>
            <label className={`${styles.checkOption} ${basicInfo.clientType === 'enterprise' ? styles.checked : ''}`}>
              <input
                type="checkbox"
                checked={basicInfo.clientType === 'enterprise'}
                onChange={() => handleChange('clientType', 'enterprise')}
                className={styles.hiddenInput}
              />
              <span className={styles.checkBox}>{basicInfo.clientType === 'enterprise' && '✓'}</span>
              Enterprise
            </label>
          </fieldset>
        </div>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.footer}>
          <p className={styles.notice}>
            Al enviar, crearemos tu perfil y continuarás automáticamente con tu solicitud.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmit}
            disabled={!isValid}
            isLoading={loading}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};
