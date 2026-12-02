"use client";

import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Icon } from "@/components/icon";
import type { IconName } from "@/lib/icons";

export type ProblemConsoleItem = {
  id: string;
  title: string;
  icon: IconName;
  href: string;
  serviceTitle: string;
};

/**
 * Consola de diagnóstico: las situaciones se presentan como alertas en una
 * pantalla técnica. Un indicador luminoso (Motion layoutId) sigue el foco y
 * el puntero: es una indicación de estado, no decoración.
 */
export function ProblemConsole({
  items,
  serviceLabel,
  listLabel,
}: {
  items: readonly ProblemConsoleItem[];
  serviceLabel: string;
  listLabel: string;
}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <div className="hud-panel hud-corners relative overflow-hidden">
      <span className="hud-corner-tr" />
      <span className="hud-corner-bl" />
      <div
        aria-hidden="true"
        className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-25"
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-3 border-b border-cyan/25 px-5 py-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-4 text-energy" aria-hidden="true" />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan">
              {listLabel}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="hud-pulse hud-dot hud-dot--accent" />
            <span className="hud-dot" />
            <span className="hud-dot" />
          </div>
        </div>

        <ul>
          {items.map((item, index) => {
            const isActive = active === index;

            return (
              <li
                key={item.id}
                className="relative border-b border-line-light/40 last:border-0"
              >
                {isActive ? (
                  <motion.span
                    layoutId="console-highlight"
                    transition={{
                      duration: reduce ? 0 : 0.3,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 border-l-2 border-cyan bg-cyan/[0.06]"
                  />
                ) : null}
                <Link
                  href={item.href}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="relative flex items-center gap-4 px-5 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center border border-line text-cyan transition-colors">
                    <Icon name={item.icon} className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-ice sm:text-base">
                      {item.title}
                    </span>
                    <span className="mt-1 block truncate font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cyan/70">
                      {serviceLabel}: {item.serviceTitle}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-cyan/60" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-cyan/25 px-5 py-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ice/50">
          <span>DPC // SCAN</span>
          <span className="text-cyan">● ONLINE</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hud-scanline pointer-events-none absolute inset-x-0 top-0"
      />
    </div>
  );
}
