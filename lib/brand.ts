/**
 * Valores literales de la paleta corporativa — sistema claro.
 * La interfaz consume estos colores a través de los tokens semánticos de
 * Tailwind 4 definidos en `src/app/globals.css`. Este módulo existe para los
 * únicos lugares donde no se pueden usar variables CSS (metadatos y las
 * imágenes generadas con `next/og`, que renderizan con estilos en línea).
 */
export const brand = {
  space: "#F4F8FF", // azul hielo — fondo principal
  night: "#FFFFFF", // blanco — superficies
  cobalt: "#145CFF", // azul cobalto — elementos principales
  electric: "#087BFF", // azul eléctrico — iluminación y profundidad
  cyan: "#0B7FD1", // azul cian — bordes y hologramas
  ice: "#0A1C3C", // azul noche — texto principal
  energy: "#123E9C", // azul índigo — CTA y acentos (antes naranja)
  white: "#0A1C3C",
  // Alias de compatibilidad con el código de metadatos existente.
  bone: "#0A1C3C",
  coral: "#123E9C",
} as const;
