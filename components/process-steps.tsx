import type { ProcessStep } from "@/lib/content";

/**
 * Recorrido conectado mediante una línea de energía y nodos luminosos.
 * Vertical en móvil, horizontal en escritorio. No son tarjetas: el conector
 * y la numeración son la estructura.
 */
export function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <ol className="relative grid gap-9 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-4 lg:gap-0">
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-[27px] top-3 w-px bg-gradient-to-b from-cyan via-electric to-energy sm:hidden"
      />
      <span
        aria-hidden="true"
        className="energy-flow pointer-events-none absolute left-0 right-0 top-[27px] hidden h-px bg-[linear-gradient(90deg,000D9FF,0087BFF,0FF7A24,000D9FF)] lg:block"
      />

      {steps.map((step, index) => {
        const last = index === steps.length - 1;

        return (
          <li key={step.number} className="relative flex gap-6 sm:block lg:pr-8">
            <span className="energy-node relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-night font-mono text-sm tabular-nums text-cyan">
              {step.number}
              {last ? (
                <span
                  aria-hidden="true"
                  className="hud-pulse hud-dot hud-dot--accent absolute -right-0.5 -top-0.5"
                />
              ) : null}
            </span>
            <div className="min-w-0 pt-1 sm:mt-8 sm:pt-0">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-cyan/70" />
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-cyan/70">
                  {step.number} / 04
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-ice">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
