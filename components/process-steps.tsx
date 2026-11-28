import type { ProcessStep } from "@/lib/content";

export function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[1.6rem] hidden h-px bg-line lg:block"
      />
      {steps.map((step) => (
        <li key={step.number} className="relative pr-4 lg:pr-8">
          <span className="relative z-10 grid size-[3.25rem] place-items-center border border-night/20 bg-background font-mono text-xs text-deep">
            {step.number}
          </span>
          <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-night">
            {step.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
