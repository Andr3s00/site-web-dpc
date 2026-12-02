import type { ReactElement } from "react";

import { brand } from "@/lib/brand";

/** Arte compartido por las imágenes Open Graph y Twitter. */
export function OgArt(): ReactElement {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        background: `radial-gradient(ellipse at 82% 8%, ${brand.electric}55, transparent 46%), radial-gradient(ellipse at 8% 96%, ${brand.cobalt}33, transparent 52%), ${brand.space}`,
        color: brand.ice,
        padding: 72,
      }}
    >
      {/* Rejilla técnica */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage: `linear-gradient(to right, ${brand.cyan}18 1px, transparent 1px), linear-gradient(to bottom, ${brand.cyan}18 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 60% 40%, #000 10%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 60% 40%, #000 10%, transparent 72%)",
        }}
      />
      {/* Anillos holográficos */}
      <div
        style={{
          position: "absolute",
          right: -150,
          top: -170,
          width: 600,
          height: 600,
          borderRadius: 9999,
          border: `2px solid ${brand.electric}`,
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -70,
          top: -90,
          width: 420,
          height: 420,
          borderRadius: 9999,
          border: `1px solid ${brand.cyan}`,
          opacity: 0.4,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 10,
          top: -10,
          width: 240,
          height: 240,
          borderRadius: 9999,
          border: `1px dashed ${brand.cyan}66`,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: `2px solid ${brand.cyan}`,
              boxShadow: `0 0 24px ${brand.electric}`,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: brand.energy,
                boxShadow: `0 0 16px ${brand.energy}`,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: -0.5,
              color: brand.ice,
            }}
          >
            Doctor de Computadores
          </div>
        </div>
        <div
          style={{
            fontSize: 16,
            letterSpacing: 3,
            color: brand.cyan,
            fontFamily: "monospace",
          }}
        >
          DPC // 01
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
        <div
          style={{
            width: 96,
            height: 4,
            background: `linear-gradient(90deg, ${brand.cyan}, ${brand.energy})`,
            boxShadow: `0 0 16px ${brand.cyan}`,
          }}
        />
        <div
          style={{
            fontSize: 62,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 980,
            color: brand.ice,
          }}
        >
          Tu tecnología merece funcionar al máximo.
        </div>
        <div style={{ fontSize: 28, color: brand.cyan }}>
          Soporte, mantenimiento y soluciones tecnológicas.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 16,
          letterSpacing: 2,
          color: brand.ice,
          opacity: 0.85,
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        <div style={{ width: 10, height: 10, background: brand.energy }} />
        DIAGNÓSTICO · MANTENIMIENTO · SOPORTE
      </div>
    </div>
  );
}
