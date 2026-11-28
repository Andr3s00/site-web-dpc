/**
 * Fechas calculadas una sola vez por compilación/despliegue.
 *
 * Con Cache Components, `new Date()` debe estar dentro de un ámbito
 * cacheado para no bloquear el prerenderizado.
 */
export async function getBuildTimestamp(): Promise<string> {
  "use cache";
  return new Date().toISOString();
}

export async function getCopyrightYear(): Promise<number> {
  "use cache";
  return new Date().getUTCFullYear();
}
