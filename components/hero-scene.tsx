"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ *
 * Texturas procedurales generadas en canvas 2D.
 * La pantalla muestra un HUD de diagnóstico y el teclado una cubierta
 * metálica con teclas: detalle real sin geometría costosa ni assets.
 * ------------------------------------------------------------------ */

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function makeScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 1024, 640);
  bg.addColorStop(0, "#020a1c");
  bg.addColorStop(1, "#082046");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Rejilla fina.
  ctx.strokeStyle = "rgba(0,217,255,0.075)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 640);
    ctx.stroke();
  }
  for (let y = 0; y <= 640; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Cabecera.
  ctx.fillStyle = "rgba(8,123,255,0.20)";
  ctx.fillRect(0, 0, 1024, 58);
  const headerGrad = ctx.createLinearGradient(0, 0, 1024, 0);
  headerGrad.addColorStop(0, "#00D9FF");
  headerGrad.addColorStop(1, "#2F6BFF");
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 56, 1024, 2);
  ctx.font = "600 22px monospace";
  ctx.fillStyle = "#EAF6FF";
  ctx.fillText("DPC // SYSTEM DIAGNOSTICS", 32, 38);
  ["#00D9FF", "#087BFF", "#2F6BFF"].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(906 + i * 34, 29, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  // Panel de forma de onda.
  ctx.strokeStyle = "rgba(0,217,255,0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 40; x <= 470; x += 5) {
    const y = 250 + Math.sin(x * 0.05) * 44 + Math.sin(x * 0.013) * 20;
    if (x === 40) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.font = "500 16px monospace";
  ctx.fillStyle = "rgba(234,246,255,0.55)";
  ctx.fillText("SIGNAL / TELEMETRY", 40, 130);
  ctx.fillText("CORE · MEM · NET · SYS", 40, 340);

  // Barras de estado.
  const rows = ["CORE", "MEM", "NET", "SYS"];
  rows.forEach((label, i) => {
    const y = 380 + i * 50;
    ctx.fillStyle = "rgba(234,246,255,0.75)";
    ctx.font = "500 18px monospace";
    ctx.fillText(label, 40, y + 18);
    ctx.fillStyle = "rgba(8,123,255,0.18)";
    roundRect(ctx, 140, y, 300, 16, 4);
    ctx.fill();
    const fill = ctx.createLinearGradient(140, 0, 440, 0);
    fill.addColorStop(0, "#087BFF");
    fill.addColorStop(1, "#00D9FF");
    ctx.fillStyle = fill;
    roundRect(ctx, 140, y, 150 + ((i * 47) % 130), 16, 4);
    ctx.fill();
  });

  // Gauge radial a la derecha.
  const cx = 760;
  const cy = 285;
  ctx.lineWidth = 16;
  ctx.strokeStyle = "rgba(8,123,255,0.22)";
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#00D9FF";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, 120, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.55);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(0,217,255,0.35)";
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#EAF6FF";
  ctx.font = "600 44px monospace";
  ctx.textAlign = "center";
  ctx.fillText("DPC", cx, cy + 16);
  ctx.textAlign = "left";
  ctx.font = "500 15px monospace";
  ctx.fillStyle = "rgba(234,246,255,0.5)";
  ctx.fillText("INTEGRITY CHECK", 640, 470);

  // Esquinas HUD.
  ctx.strokeStyle = "#00D9FF";
  ctx.lineWidth = 3;
  [
    [16, 72, 1, 1],
    [1008, 72, -1, 1],
    [16, 624, 1, -1],
    [1008, 624, -1, -1],
  ].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + 22 * sy);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 22 * sx, y);
    ctx.stroke();
  });

  // Barrido de escaneo sutil.
  const scan = ctx.createLinearGradient(0, 0, 0, 640);
  scan.addColorStop(0, "rgba(0,217,255,0)");
  scan.addColorStop(0.5, "rgba(0,217,255,0.05)");
  scan.addColorStop(1, "rgba(0,217,255,0)");
  ctx.fillStyle = scan;
  ctx.fillRect(0, 0, 1024, 640);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeDeckTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d")!;

  const bg = ctx.createLinearGradient(0, 0, 0, 640);
  bg.addColorStop(0, "#0a1c3a");
  bg.addColorStop(1, "#040d20");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 640);

  // Bisagra luminosa.
  const hinge = ctx.createLinearGradient(0, 0, 1024, 0);
  hinge.addColorStop(0, "#087BFF");
  hinge.addColorStop(0.5, "#00D9FF");
  hinge.addColorStop(1, "#087BFF");
  ctx.fillStyle = hinge;
  ctx.fillRect(0, 0, 1024, 6);

  // Teclas.
  const cols = 15;
  const rows = 6;
  const keyW = 58;
  const keyH = 56;
  const gapX = 7;
  const gapY = 8;
  const totalW = cols * keyW + (cols - 1) * gapX;
  const startX = (1024 - totalW) / 2;
  const startY = 64;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = startX + col * (keyW + gapX);
      const y = startY + r * (keyH + gapY);
      ctx.fillStyle = "#0b1e3e";
      roundRect(ctx, x, y, keyW, keyH, 6);
      ctx.fill();
      ctx.strokeStyle = "rgba(0,217,255,0.18)";
      ctx.lineWidth = 1;
      roundRect(ctx, x, y, keyW, keyH, 6);
      ctx.stroke();
      ctx.fillStyle = "rgba(8,123,255,0.22)";
      ctx.fillRect(x + 6, y + 4, keyW - 12, 2);
    }
  }

  // Trackpad.
  ctx.fillStyle = "rgba(8,123,255,0.10)";
  roundRect(ctx, 372, 470, 280, 130, 10);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,217,255,0.30)";
  ctx.lineWidth = 1;
  roundRect(ctx, 372, 470, 280, 130, 10);
  ctx.stroke();

  // Marca.
  ctx.font = "600 18px monospace";
  ctx.fillStyle = "rgba(0,217,255,0.65)";
  ctx.fillText("DPC", 40, 614);
  ctx.fillText("NEO / 01", 880, 614);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/* ------------------------------------------------------------------ *
 * Escena
 * ------------------------------------------------------------------ */

const CYAN = "#0B7FD1";
const ELECTRIC = "#087BFF";
const ENERGY = "#2F6BFF";

function Laptop({
  reduced,
}: {
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const screenTex = useMemo(() => makeScreenTexture(), []);
  const deckTex = useMemo(() => makeDeckTexture(), []);

  useEffect(
    () => () => {
      screenTex.dispose();
      deckTex.dispose();
    },
    [screenTex, deckTex],
  );

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.8) * 0.09;
    group.current.rotation.y = -0.42 + Math.sin(t * 0.32) * 0.14;
    group.current.rotation.z = Math.sin(t * 0.5) * 0.012;
  });

  return (
    <group ref={group} rotation={[0, -0.42, 0]} position={[0, 0.15, 0]}>
      {/* Base / chasis */}
      <mesh>
        <boxGeometry args={[3.3, 0.14, 2.15]} />
        <meshStandardMaterial color="#0a1830" metalness={0.72} roughness={0.34} />
      </mesh>
      {/* Filo luminoso frontal */}
      <mesh position={[0, -0.02, 1.08]}>
        <boxGeometry args={[3.32, 0.025, 0.02]} />
        <meshBasicMaterial color={CYAN} toneMapped={false} />
      </mesh>
      {/* Cubierta del teclado */}
      <mesh position={[0, 0.072, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.12, 1.96]} />
        <meshBasicMaterial map={deckTex} toneMapped={false} />
      </mesh>

      {/* Tapa / pantalla */}
      <group position={[0, 0.07, -1.06]} rotation={[-0.16, 0, 0]}>
        <mesh position={[0, 1.02, 0]}>
          <boxGeometry args={[3.3, 2.06, 0.09]} />
          <meshStandardMaterial color="#0a1830" metalness={0.72} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.02, 0.05]}>
          <planeGeometry args={[3.16, 1.92]} />
          <meshBasicMaterial color="#020817" />
        </mesh>
        <mesh position={[0, 1.02, 0.056]}>
          <planeGeometry args={[3.02, 1.78]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
        {/* Filo superior cian */}
        <mesh position={[0, 2.05, 0]}>
          <boxGeometry args={[3.3, 0.02, 0.1]} />
          <meshBasicMaterial color={CYAN} toneMapped={false} />
        </mesh>
        {/* Acento naranja en la bisagra */}
        <mesh position={[1.5, 0.02, 0.05]}>
          <boxGeometry args={[0.24, 0.03, 0.02]} />
          <meshBasicMaterial color={ENERGY} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function TechPlatform({ reduced }: { reduced: boolean }) {
  const rings = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reduced || !rings.current) return;
    rings.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  const ticks = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);

  return (
    <group position={[0, -1.25, 0]}>
      {/* Disco metálico */}
      <mesh position={[0, -0.08, 0]}>
        <cylinderGeometry args={[2.4, 2.4, 0.16, 64]} />
        <meshStandardMaterial color="#06152B" metalness={0.8} roughness={0.32} />
      </mesh>
      {/* Halo interior */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <circleGeometry args={[1.7, 64]} />
        <meshBasicMaterial color={ELECTRIC} transparent opacity={0.1} toneMapped={false} />
      </mesh>

      <group ref={rings}>
        {/* Anillos concéntricos */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[2.34, 0.022, 8, 96]} />
          <meshBasicMaterial color={CYAN} toneMapped={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[1.94, 0.014, 8, 96]} />
          <meshBasicMaterial color={ELECTRIC} toneMapped={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <torusGeometry args={[1.5, 0.02, 8, 96]} />
          <meshBasicMaterial color={ENERGY} toneMapped={false} />
        </mesh>
        {/* Marcas radiales */}
        {ticks.map((i) => {
          const a = (i / ticks.length) * Math.PI * 2;
          const major = i % 6 === 0;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 2.15, 0.02, Math.sin(a) * 2.15]}
              rotation={[0, -a, 0]}
            >
              <boxGeometry args={[major ? 0.18 : 0.09, 0.012, 0.02]} />
              <meshBasicMaterial
                color={major ? ENERGY : CYAN}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Particles() {
  const dots = useMemo(
    () => [
      [-2.9, 1.5, -1.2],
      [2.7, 1.9, -0.6],
      [3.1, 0.4, 1.0],
      [-3.0, -0.2, 1.1],
      [1.9, 2.4, -1.4],
      [-1.8, 2.2, 0.9],
      [2.4, -0.9, -1.6],
      [-2.4, -0.8, -1.5],
    ],
    [],
  );
  return (
    <group>
      {dots.map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? ENERGY : CYAN} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <ambientLight intensity={0.55} color="#9ec4ff" />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#EAF6FF" />
      <pointLight position={[-4, 1.6, 3]} intensity={40} distance={18} color={ELECTRIC} />
      <pointLight position={[4, -0.2, 2]} intensity={20} distance={14} color={ENERGY} />
      <pointLight position={[0, -1, 0]} intensity={16} distance={10} color={CYAN} />

      <Laptop reduced={reduced} />
      <TechPlatform reduced={reduced} />
      <Particles />
    </>
  );
}

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Componente cliente aislado: el Canvas nunca se renderiza en el servidor y
 * se carga de forma dinámica desde `hero-visual.tsx`.
 */
export default function HeroScene({ lowPower = false }: { lowPower?: boolean }) {
  const reduced = useReducedMotionPreference();

  return (
    <Canvas
      camera={{ position: [0, 1.35, 7.4], fov: 38 }}
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <Scene reduced={reduced} />
    </Canvas>
  );
}
