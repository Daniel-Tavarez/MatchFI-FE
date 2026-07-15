/**
 * Genera una contraseña temporal razonablemente fuerte para el registro
 * automático del flujo de formulario (el backend la almacena y la usamos
 * de inmediato para iniciar sesión y obtener el token JWT).
 */
export const generateTempPassword = (length = 14): string => {
  const upper = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnpqrstuvwxyz';
  const digits = '23456789';
  const symbols = '@#$%&*';
  const all = upper + lower + digits + symbols;

  const values = new Uint32Array(length);
  crypto.getRandomValues(values);

  // Garantiza al menos un carácter de cada grupo.
  const required = [upper, lower, digits, symbols];
  const chars = Array.from({ length }, (_, i) => {
    const pool = i < required.length ? required[i] : all;
    return pool[values[i] % pool.length];
  });

  // Mezcla para no dejar los caracteres requeridos al inicio.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = values[i] % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
};
