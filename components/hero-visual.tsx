/**
 * Visual espacial construido con CSS y SVG, sin librerías 3D ni imágenes
 * externas. Es decorativo: el contenido accesible vive en el texto del hero.
 */
export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[520px]"
    >
      <div className="spatial-grid absolute inset-0" />
      <div className="spatial-glow absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2" />

      <div className="spatial-ring absolute inset-[9%]" />
      <div className="spatial-ring absolute inset-[21%]" />
      <div className="spatial-ring absolute inset-[33%]" />
      <div className="absolute inset-[45%] border border-turquoise/30" />

      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full"
        fill="none"
      >
        <path
          d="M200 20v70m0 220v70M20 200h70m220 0h70"
          stroke="rgba(24,195,206,0.28)"
          strokeWidth="1"
        />
        <path
          d="M74 74l44 44m208-44l-44 44M74 326l44-44m208 44l-44-44"
          stroke="rgba(24,195,206,0.14)"
          strokeWidth="1"
        />
        <circle cx="200" cy="200" r="4" fill="#18C3CE" />
        <circle cx="200" cy="200" r="11" stroke="rgba(24,195,206,0.55)" />
        <path
          d="M200 129a71 71 0 0 1 71 71"
          stroke="#18C3CE"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M200 271a71 71 0 0 1-71-71"
          stroke="#18C3CE"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute left-[3%] top-[20%] w-[42%] border border-line-light bg-night/90 p-3 sm:p-4">
        <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
          Estado
        </p>
        <p className="mt-2 text-xs font-medium text-bone sm:text-sm">
          Sistema estable
        </p>
      </div>

      <div className="absolute right-[2%] top-[38%] w-[44%] border border-line-light bg-night/90 p-3 sm:p-4">
        <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
          Diagnóstico
        </p>
        <div className="mt-3 flex items-end justify-between gap-3">
          <span className="font-mono text-2xl text-turquoise sm:text-3xl">
            42%
          </span>
          <span className="pb-1 text-[0.65rem] text-bone/60">carga</span>
        </div>
        <div className="mt-3 h-1 w-full bg-bone/10">
          <div className="h-full w-[42%] bg-turquoise" />
        </div>
      </div>

      <div className="absolute bottom-[8%] left-[16%] w-[46%] border border-line-light bg-night/90 p-3 sm:p-4">
        <div className="spatial-scanline absolute inset-x-0 top-0 h-px" />
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-light">
          Conectividad
        </p>
        <p className="mt-2 flex items-center gap-2 text-xs font-medium text-bone sm:text-sm">
          <span className="size-1.5 bg-turquoise" />
          Red activa
        </p>
      </div>
    </div>
  );
}
