"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  type ReactNode,
  useEffect,
  useState,
} from "react";

/* El Canvas 3D se carga en un chunk aparte, solo en el cliente. */
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <ScenePlaceholder />,
});

type HeroLabels = {
  status: string;
  statusValue: string;
  diagnostic: string;
  diagnosticValue: string;
  support: string;
  supportValue: string;
  caption: string;
};

/** Alternativa de calidad mientras carga —o si WebGL no está disponible—. */
function ScenePlaceholder() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-night">
      <Image
        src="/images/hero-workspace.jpg"
        alt=""
        fill
        sizes="(max-width: 1023px) 100vw, 46vw"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-[#0A1C3C] via-[#0A1C3C]/70 to-electric/30"
      />
      <div aria-hidden="true" className="spatial-grid spatial-grid-inverse absolute inset-0 opacity-50" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="ring-spin mx-auto size-24 rounded-full border border-cyan/40 border-t-cyan" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-cyan/80">
            Inicializando sistema…
          </p>
        </div>
      </div>
    </div>
  );
}

/** Si el Canvas lanza (p. ej. sin contexto WebGL), mostramos el fallback. */
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Reticle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 500"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full text-cyan"
    >
      <circle cx="250" cy="270" r="168" stroke="currentColor" strokeOpacity="0.16" />
      <circle cx="250" cy="270" r="120" stroke="currentColor" strokeOpacity="0.22" strokeDasharray="4 10" />
      <circle cx="250" cy="270" r="72" stroke="currentColor" strokeOpacity="0.3" />
      <path
        d="M250 60v28M250 452v28M40 270h28M432 270h28"
        stroke="currentColor"
        strokeOpacity="0.35"
      />
      <path d="M250 198v-18M250 342v18M178 270h-18M322 270h18" stroke="currentColor" strokeOpacity="0.5" />
      <rect x="238" y="258" width="24" height="24" stroke="currentColor" strokeOpacity="0.55" />
      <circle cx="250" cy="270" r="3" fill="#123E9C" />
    </svg>
  );
}

type PanelProps = {
  label: string;
  value: string;
  className?: string;
  floatClass?: string;
  children?: ReactNode;
};

function HoloPanel({ label, value, className, floatClass, children }: PanelProps) {
  return (
    <div
      aria-hidden="true"
      className={`hud-panel hud-corners ${floatClass ?? ""} ${className ?? ""}`}
    >
      <span className="hud-corner-tr" />
      <span className="hud-corner-bl" />
      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-cyan/80">
            {label}
          </p>
          <span className="hud-pulse hud-dot hud-dot--accent" />
        </div>
        <p className="mt-2 text-xs font-medium text-ice sm:text-sm">{value}</p>
        {children}
      </div>
    </div>
  );
}

export function HeroVisual({
  labels,
  imageAlt,
}: {
  labels: HeroLabels;
  imageAlt: string;
}) {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setLowPower(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      {/* Profundidad espacial */}
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-cyan glow-pulse absolute -inset-12 opacity-70"
      />
      <div
        aria-hidden="true"
        className="starfield pointer-events-none absolute -inset-8 opacity-70"
      />
      <div
        aria-hidden="true"
        className="spatial-ring spatial-ring-inverse ring-spin absolute -left-14 top-6 size-52 opacity-40"
      />
      <div
        aria-hidden="true"
        className="spatial-ring absolute -right-10 bottom-16 size-40 opacity-40"
      />

      <div
        role="img"
        aria-label={imageAlt}
        className="hud-corners tech-frame relative aspect-[5/5] w-full overflow-hidden border border-line-light/50 bg-space/40"
      >
        <span className="hud-corner-tr" />
        <span className="hud-corner-bl" />
        {/* Suelo en perspectiva + halo de la base circular */}
        <div
          aria-hidden="true"
          className="grid-floor pointer-events-none absolute inset-x-[-30%] bottom-[-14%] h-[62%] opacity-40"
        />
        <div
          aria-hidden="true"
          className="glow-pulse absolute bottom-[6%] left-1/2 h-40 w-[78%] -translate-x-1/2 rounded-[50%]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(0,217,255,0.42), rgba(8,123,255,0.22) 42%, rgba(18,62,156,0.18) 68%, transparent 78%)",
            filter: "blur(10px)",
          }}
        />
        <div
          aria-hidden="true"
          className="spatial-ring absolute bottom-[8%] left-1/2 h-24 w-[62%] -translate-x-1/2 rounded-[50%] opacity-60"
        />

        {/* Escena 3D */}
        <SceneBoundary fallback={<ScenePlaceholder />}>
          <div className="absolute inset-0">
            <HeroScene lowPower={lowPower} />
          </div>
        </SceneBoundary>

        {/* Capas HUD sobre el render */}
        <div aria-hidden="true" className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-30" />
        <div aria-hidden="true" className="hud-scanline pointer-events-none absolute inset-x-0 top-0" />
        <Reticle />

        {/* Paneles holográficos flotantes */}
        <HoloPanel
          label={labels.status}
          value={labels.statusValue}
          className="absolute left-[3%] top-[9%] w-[44%]"
          floatClass="holo-float"
        />
        <HoloPanel
          label={labels.diagnostic}
          value={labels.diagnosticValue}
          className="absolute right-[2%] top-[38%] w-[46%]"
          floatClass="holo-float holo-float-2"
        >
          <div className="mt-3 flex items-end gap-1.5">
            <span className="h-1 w-1/3 bg-cyan/70" />
            <span className="h-1 w-1/2 bg-electric/60" />
            <span className="h-1 w-1/4 bg-energy" />
          </div>
        </HoloPanel>
        <HoloPanel
          label={labels.support}
          value={labels.supportValue}
          className="absolute bottom-[9%] left-[9%] w-[46%]"
          floatClass="holo-float holo-float-3"
        >
          <div className="mt-3 flex items-center gap-1.5">
            <span className="hud-dot" />
            <span className="h-px flex-1 bg-gradient-to-r from-cyan/60 to-transparent" />
          </div>
        </HoloPanel>

        {/* Línea de energía inferior */}
        <div
          aria-hidden="true"
          className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 bottom-0 h-px"
        />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line-light/60 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ice/70">
        <span className="text-cyan">DPC // 01</span>
        <span className="truncate text-right">{labels.caption}</span>
      </div>
    </div>
  );
}
