import type { ReactElement } from "react";

/** Arte compartido por las imágenes Open Graph y Twitter. */
export function OgArt(): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#07172B",
        color: "#F5F3EA",
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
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
              border: "2px solid rgba(245, 243, 234, 0.3)",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: "#18C3CE",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            Doctor de Computadores
          </div>
        </div>
        <div
          style={{
            fontSize: 16,
            letterSpacing: 3,
            color: "#18C3CE",
          }}
        >
          DPC
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            width: 96,
            height: 4,
            background: "#18C3CE",
          }}
        />
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          Tecnología clara para seguir trabajando.
        </div>
        <div style={{ fontSize: 28, color: "rgba(245,243,234,0.7)" }}>
          Soporte, mantenimiento, reparación y redes.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 16,
          letterSpacing: 2,
          color: "rgba(245,243,234,0.55)",
        }}
      >
        <div style={{ width: 10, height: 10, background: "#18C3CE" }} />
        DIAGNÓSTICO · REPARACIÓN · CONTINUIDAD
      </div>
    </div>
  );
}
