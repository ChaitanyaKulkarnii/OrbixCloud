import React, { useEffect, useRef, useState, useCallback } from "react";
import globeDots from "@/data/globe-dots.json";
import { ButtonSheen, PRIMARY_PILL_GRADIENT } from "@/components/ButtonSheen";
import {
  Cpu,
  Server,
  Shield,
  Globe2,
  MapPin,
  Compass,
} from "lucide-react";
import singaporeBg from "@/assets/locations/singapore.jpg";
import indiaBg from "@/assets/locations/india.jpg";
import germanyBg from "@/assets/locations/germany.jpg";
import usaBg from "@/assets/locations/usa.jpg";
import flagSG from "@/assets/flags/singapore.png";
import flagIN from "@/assets/flags/india.png";
import flagDE from "@/assets/flags/germany.png";
import flagUS from "@/assets/flags/usa.png";

export interface DatacenterLocation {
  id: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  bg: string;
  lat: number;
  lon: number;
  cpus: string[];
  uplink: string;
  popular?: boolean;
  tagline: string;
  calloutNote: string;
}

const DATACENTERS: DatacenterLocation[] = [
  {
    id: "india",
    name: "India",
    city: "Mumbai",
    country: "India",
    flag: flagIN,
    bg: indiaBg,
    lat: 19.076,
    lon: 72.877,
    cpus: ["AMD Ryzen 9 9950X", "Intel Platinum", "AMD EPYC 7F72"],
    uplink: "10 Gbps Direct",
    popular: true,
    tagline: "Primary Asian Gaming Hub",
    calloutNote: "Ultra-low latency connectivity across South Asia with zero packet jitter.",
  },
  {
    id: "singapore",
    name: "Singapore",
    city: "Singapore",
    country: "Singapore",
    flag: flagSG,
    bg: singaporeBg,
    lat: 1.352,
    lon: 103.82,
    cpus: ["AMD EPYC 7F72", "Intel Platinum"],
    uplink: "10 Gbps Tier-1",
    tagline: "Southeast Asia Gateway",
    calloutNote: "Direct submarine cable routing to Indonesia, Malaysia, and APAC.",
  },
  {
    id: "germany",
    name: "Germany",
    city: "Frankfurt",
    country: "Germany",
    flag: flagDE,
    bg: germanyBg,
    lat: 50.11,
    lon: 8.68,
    cpus: ["AMD Ryzen 9 9950X", "AMD EPYC 7F72"],
    uplink: "20 Gbps Transit",
    tagline: "European Core Backbone",
    calloutNote: "Direct DE-CIX peering connects 800+ European networks at line-rate.",
  },
  {
    id: "usa",
    name: "USA — California",
    city: "San Jose",
    country: "United States",
    flag: flagUS,
    bg: usaBg,
    lat: 37.338,
    lon: -121.886,
    cpus: ["AMD EPYC 7F72", "Intel Platinum"],
    uplink: "10 Gbps Anycast",
    tagline: "Americas Pacific Core",
    calloutNote: "Equinix Silicon Valley datacenter with redundant 100G fiber uplinks.",
  },
];

// Great-circle routes between hubs
const ROUTES: [string, string][] = [
  ["india", "singapore"],
  ["singapore", "germany"],
  ["germany", "usa"],
  ["usa", "india"],
  ["india", "germany"],
];

function latLonTo3D(lat: number, lon: number, radius: number): [number, number, number] {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lon * Math.PI) / 180;
  const x = radius * Math.cos(latRad) * Math.sin(lonRad);
  const y = -radius * Math.sin(latRad);
  const z = radius * Math.cos(latRad) * Math.cos(lonRad);
  return [x, y, z];
}

function formatCoord(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}`;
  const lonStr = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`;
  return `${latStr}, ${lonStr}`;
}

const PI2 = Math.PI * 2;

// Precomputed 3D geometry so frames never re-run static trig
const DOTS_3D: [number, number, number][] = (globeDots as [number, number][]).map(([lat, lon]) =>
  latLonTo3D(lat, lon, 1)
);

const NODES_3D: { [id: string]: [number, number, number] } = Object.fromEntries(
  DATACENTERS.map((dc) => [dc.id, latLonTo3D(dc.lat, dc.lon, 1)])
);

const LAT_GRIDS: [number, number, number][][] = [-40, -20, 0, 20, 40, 60].map((lat) => {
  const pts: [number, number, number][] = [];
  for (let lon = -180; lon <= 180; lon += 6) pts.push(latLonTo3D(lat, lon, 1));
  return pts;
});

const LON_GRIDS: [number, number, number][][] = [-150, -100, -50, 0, 50, 100, 150].map((lon) => {
  const pts: [number, number, number][] = [];
  for (let lat = -80; lat <= 80; lat += 6) pts.push(latLonTo3D(lat, lon, 1));
  return pts;
});

const ARC_STEPS = 36;
const ROUTE_ARCS: [number, number, number][][] = ROUTES.map(([srcId, dstId]) => {
  const src = NODES_3D[srcId];
  const dst = NODES_3D[dstId];
  if (!src || !dst) return [];
  const pts: [number, number, number][] = [];
  for (let s = 0; s <= ARC_STEPS; s++) {
    const t = s / ARC_STEPS;
    const nx = src[0] * (1 - t) + dst[0] * t;
    const ny = src[1] * (1 - t) + dst[1] * t;
    const nz = src[2] * (1 - t) + dst[2] * t;
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
    const altitude = 1 + 0.14 * Math.sin(Math.PI * t);
    pts.push([(nx / len) * altitude, (ny / len) * altitude, (nz / len) * altitude]);
  }
  return pts;
});

const DOT_BUCKET_COLORS = [
  "rgba(59, 130, 246, 0.14)",
  "rgba(59, 130, 246, 0.28)",
  "rgba(59, 130, 246, 0.44)",
  "rgba(96, 165, 250, 0.62)",
  "rgba(96, 165, 250, 0.78)",
  "rgba(147, 197, 253, 0.92)",
] as const;

export function NetworkGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Rotation state in radians
  const rotYRef = useRef<number>(1.45);
  const rotXRef = useRef<number>(-0.22);
  const targetRotYRef = useRef<number | null>(null);
  const targetRotXRef = useRef<number | null>(null);

  // Dragging state
  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const velocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const sizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const isInViewportRef = useRef<boolean>(true);

  // Screen positions of datacenter nodes (kept in ref for 60fps performance without React re-renders)
  const nodePositionsRef = useRef<{
    [id: string]: {
      x: number;
      y: number;
      visible: boolean;
    };
  }>({});
  const pointerStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [activeLocationId, setActiveLocationId] = useState<string | null>(null);
  const [hoveredLocationId, setHoveredLocationId] = useState<string | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  activeIdRef.current = activeLocationId;
  hoveredIdRef.current = hoveredLocationId;

  // Focus on a specific location with smooth rotation
  const focusLocation = useCallback((id: string) => {
    const loc = DATACENTERS.find((d) => d.id === id);
    if (!loc) return;
    setActiveLocationId(id);

    const targetY = (loc.lon * Math.PI) / 180;
    const targetX = -((loc.lat * Math.PI) / 180) * 0.65;

    const currentY = rotYRef.current;
    const raw = (targetY - currentY + Math.PI) % PI2;
    const diffY = (raw < 0 ? raw + PI2 : raw) - Math.PI;
    targetRotYRef.current = currentY + diffY;
    targetRotXRef.current = Math.max(-0.55, Math.min(0.55, targetX));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const updateSize = (w: number, h: number) => {
      sizeRef.current = { width: w, height: h };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.floor(w * dpr);
      const ph = Math.floor(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
    };

    const initialRect = container.getBoundingClientRect();
    updateSize(initialRect.width, initialRect.height);

    const resizeObs =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (entry) updateSize(entry.contentRect.width, entry.contentRect.height);
          })
        : null;
    resizeObs?.observe(container);

    // Pre-allocated coordinate buckets to batch ~6,485 dots into 6 canvas fills
    const buckets: number[][] = DOT_BUCKET_COLORS.map(() => []);

    const render = () => {
      if (!isInViewportRef.current) {
        animId = 0;
        return;
      }

      time += 0.016;
      const { width, height } = sizeRef.current;
      if (width <= 0 || height <= 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.4;
      const fov = 750;

      // Handle smooth rotation physics
      if (targetRotYRef.current !== null && targetRotXRef.current !== null) {
        rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.08;
        rotXRef.current += (targetRotXRef.current - rotXRef.current) * 0.08;

        if (
          Math.abs(targetRotYRef.current - rotYRef.current) < 0.002 &&
          Math.abs(targetRotXRef.current - rotXRef.current) < 0.002
        ) {
          targetRotYRef.current = null;
          targetRotXRef.current = null;
        }
      } else if (!isDraggingRef.current) {
        rotYRef.current += velocityRef.current.y;
        rotXRef.current += velocityRef.current.x;
        velocityRef.current.y *= 0.94;
        velocityRef.current.x *= 0.94;

        if (!reduceMotion && Math.abs(velocityRef.current.y) < 0.001) {
          rotYRef.current += 0.0018;
        }
      }

      rotXRef.current = Math.max(-0.6, Math.min(0.6, rotXRef.current));

      const cosY = Math.cos(rotYRef.current);
      const sinY = Math.sin(rotYRef.current);
      const cosX = Math.cos(rotXRef.current);
      const sinX = Math.sin(rotXRef.current);

      const project = (x0: number, y0: number, z0: number) => {
        const px = x0 * radius;
        const py = y0 * radius;
        const pz = z0 * radius;

        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const scale = fov / (fov + z2);
        return {
          sx: centerX + x1 * scale,
          sy: centerY + y2 * scale,
          sz: z2,
          scale,
        };
      };

      // ── 1. Clean Obsidian Sphere Base (Zero Excessive Glow) ──
      const sphereGrad = ctx.createRadialGradient(
        centerX - radius * 0.35,
        centerY - radius * 0.35,
        radius * 0.05,
        centerX,
        centerY,
        radius
      );
      sphereGrad.addColorStop(0, "#0b1220");
      sphereGrad.addColorStop(0.55, "#060912");
      sphereGrad.addColorStop(1, "#03050a");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, PI2);
      ctx.fill();

      // ── 2. Subtle Latitude & Longitude Grid Lines ──
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.07)";
      ctx.beginPath();
      for (let l = 0; l < LAT_GRIDS.length; l++) {
        const pts = LAT_GRIDS[l];
        let first = true;
        for (let i = 0; i < pts.length; i++) {
          const [ux, uy, uz] = pts[i];
          const p = project(ux, uy, uz);
          if (p.sz > 0) {
            if (first) {
              ctx.moveTo(p.sx, p.sy);
              first = false;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            first = true;
          }
        }
      }
      for (let l = 0; l < LON_GRIDS.length; l++) {
        const pts = LON_GRIDS[l];
        let first = true;
        for (let i = 0; i < pts.length; i++) {
          const [ux, uy, uz] = pts[i];
          const p = project(ux, uy, uz);
          if (p.sz > 0) {
            if (first) {
              ctx.moveTo(p.sx, p.sy);
              first = false;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            first = true;
          }
        }
      }
      ctx.stroke();

      // ── 3. Batched Continental Dot Cloud (6 Draw Calls) ──
      for (let b = 0; b < buckets.length; b++) buckets[b].length = 0;

      const minVisZ = -radius * 0.08;
      const invTwoRadius = 1 / (2 * radius);
      const bucketCount = buckets.length;

      for (let i = 0; i < DOTS_3D.length; i++) {
        const [ux, uy, uz] = DOTS_3D[i];
        const px = ux * radius;
        const py = uy * radius;
        const pz = uz * radius;

        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;
        if (z2 <= minVisZ) continue;

        const scale = fov / (fov + z2);
        const sx = centerX + x1 * scale;
        const sy = centerY + y2 * scale;
        const depth = Math.max(0, Math.min(0.999, (z2 + radius) * invTwoRadius));
        const bIdx = (depth * bucketCount) | 0;
        const dotR = Math.max(0.8, 1.2 * scale);

        buckets[bIdx].push(sx, sy, dotR);
      }

      for (let b = 0; b < bucketCount; b++) {
        const pts = buckets[b];
        if (pts.length === 0) continue;
        ctx.beginPath();
        for (let j = 0; j < pts.length; j += 3) {
          const x = pts[j];
          const y = pts[j + 1];
          const r = pts[j + 2];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, PI2);
        }
        ctx.fillStyle = DOT_BUCKET_COLORS[b];
        ctx.fill();
      }

      // ── 4. Crisp Great-Circle Geodesics (No ShadowBlur Bloom) ──
      ROUTE_ARCS.forEach((pts, routeIdx) => {
        if (pts.length === 0) return;

        const arcPoints: { sx: number; sy: number; sz: number }[] = [];
        let anyVisible = false;
        for (let s = 0; s < pts.length; s++) {
          const [ux, uy, uz] = pts[s];
          const p = project(ux, uy, uz);
          arcPoints.push(p);
          if (p.sz > 0) anyVisible = true;
        }
        if (!anyVisible) return;

        ctx.beginPath();
        let started = false;
        for (let s = 0; s < arcPoints.length; s++) {
          const pt = arcPoints[s];
          if (pt.sz > -radius * 0.15) {
            if (!started) {
              ctx.moveTo(pt.sx, pt.sy);
              started = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "rgba(59, 130, 246, 0.28)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (!reduceMotion) {
          const progress = (time * 0.32 + routeIdx * 0.22) % 1;
          const pulseIdx = Math.floor(progress * ARC_STEPS);
          const pulsePt = arcPoints[pulseIdx];
          if (pulsePt && pulsePt.sz > -radius * 0.08) {
            ctx.beginPath();
            ctx.arc(pulsePt.sx, pulsePt.sy, 2.2, 0, PI2);
            ctx.fillStyle = "#93C5FD";
            ctx.fill();
          }
        }
      });

      // ── 5. Crisp Precision Datacenter Pins & City Labels (Zero Blur Glow) ──
      const curActive = activeIdRef.current;
      const curHovered = hoveredIdRef.current;
      const updatedPositions: {
        [id: string]: {
          x: number;
          y: number;
          visible: boolean;
        };
      } = {};

      DATACENTERS.forEach((dc) => {
        const [ux, uy, uz] = NODES_3D[dc.id];
        const p = project(ux * 1.01, uy * 1.01, uz * 1.01);
        const isFacing = p.sz > radius * 0.05;

        updatedPositions[dc.id] = {
          x: p.sx,
          y: p.sy,
          visible: isFacing,
        };

        if (p.sz > -radius * 0.1) {
          const isSelected = curActive !== null && dc.id === curActive;
          const isHovered = curHovered !== null && dc.id === curHovered;
          const highlighted = isSelected || isHovered;

          // Whisper radar ring only on selected/hovered pin
          if (highlighted && isFacing && !reduceMotion) {
            const pulseR = 5 + ((time * 14) % 11);
            const pulseAlpha = Math.max(0, 1 - (pulseR - 5) / 11);
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, pulseR, 0, PI2);
            ctx.strokeStyle = `rgba(96, 165, 250, ${pulseAlpha * 0.4})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Crisp hairline outer ring
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, highlighted ? 5.5 : 4, 0, PI2);
          ctx.strokeStyle = highlighted ? "#60A5FA" : "rgba(96, 165, 250, 0.45)";
          ctx.lineWidth = 1;
          ctx.stroke();

          // Sharp pinpoint center
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, highlighted ? 2.6 : 2, 0, PI2);
          ctx.fillStyle = highlighted ? "#ffffff" : "#93C5FD";
          ctx.fill();

          if (isFacing) {
            const labelText = dc.city;
            ctx.font = highlighted
              ? "600 11px 'IBM Plex Sans', sans-serif"
              : "500 11px 'IBM Plex Sans', sans-serif";
            const textWidth = ctx.measureText(labelText).width;
            const padX = 7;
            const bHeight = 20;
            const bWidth = textWidth + padX * 2 + 10;
            const bX = p.sx + 9;
            const bY = p.sy - bHeight / 2;

            ctx.beginPath();
            if (ctx.roundRect) {
              ctx.roundRect(bX, bY, bWidth, bHeight, 5);
            } else {
              ctx.rect(bX, bY, bWidth, bHeight);
            }
            ctx.fillStyle = highlighted ? "rgba(10, 16, 28, 0.92)" : "rgba(6, 10, 18, 0.80)";
            ctx.fill();
            ctx.strokeStyle = highlighted ? "rgba(59, 130, 246, 0.7)" : "rgba(255, 255, 255, 0.12)";
            ctx.lineWidth = 1;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(bX + padX + 2, bY + bHeight / 2, 2, 0, PI2);
            ctx.fillStyle = highlighted ? "#60A5FA" : "#34D399";
            ctx.fill();

            ctx.fillStyle = highlighted ? "#ffffff" : "#cbd5e1";
            ctx.textBaseline = "middle";
            ctx.fillText(labelText, bX + padX + 8, bY + bHeight / 2);
          }
        }
      });

      nodePositionsRef.current = updatedPositions;

      // ── 6. Crisp Subtle 1px Edge Rim (Zero Neon Glow) ──
      ctx.strokeStyle = "rgba(96, 165, 250, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, PI2);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    const interObs =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              const visible = entry.isIntersecting;
              isInViewportRef.current = visible;
              if (visible && animId === 0) {
                animId = requestAnimationFrame(render);
              }
            },
            { threshold: 0.02 }
          )
        : null;
    interObs?.observe(container);

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      resizeObs?.disconnect();
      interObs?.disconnect();
    };
  }, []);

  // Pointer drag and click controls
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    pointerStartPosRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    targetRotYRef.current = null;
    targetRotXRef.current = null;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };

    const speed = 0.005;
    rotYRef.current -= dx * speed;
    rotXRef.current -= dy * speed;

    velocityRef.current = {
      y: -dx * speed * 0.4,
      x: -dy * speed * 0.4,
    };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const dist = Math.hypot(
      e.clientX - pointerStartPosRef.current.x,
      e.clientY - pointerStartPosRef.current.y
    );
    if (dist < 6 && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      for (const [id, pos] of Object.entries(nodePositionsRef.current)) {
        if (pos.visible && Math.hypot(clickX - pos.x, clickY - pos.y) < 32) {
          focusLocation(id);
          break;
        }
      }
    }
  };

  const inspectedDc =
    DATACENTERS.find((d) => d.id === (hoveredLocationId ?? activeLocationId)) ?? null;

  return (
    <div className="relative mx-auto w-full max-w-7xl overflow-hidden py-4">
      {/* 3D Globe Interactive Canvas Viewport */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mx-auto h-[420px] w-full max-w-4xl cursor-grab select-none active:cursor-grabbing md:h-[520px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Redesigned Interactive Hub & Coordinate Dock */}
      <div className="mt-2 flex flex-col items-center gap-2.5">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/[0.08] bg-[#070b14]/85 p-1.5 backdrop-blur-md">
          {DATACENTERS.map((dc) => {
            const isActive = activeLocationId === dc.id;
            return (
              <button
                key={dc.id}
                type="button"
                onClick={() => focusLocation(dc.id)}
                onMouseEnter={() => setHoveredLocationId(dc.id)}
                onMouseLeave={() => setHoveredLocationId(null)}
                style={isActive ? { backgroundImage: PRIMARY_PILL_GRADIENT } : undefined}
                className={`group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300 active:scale-[0.98] motion-reduce:transition-none ${
                  isActive
                    ? "border-white/20 text-white hover:brightness-110"
                    : "border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <ButtonSheen />
                <span
                  className={`relative h-1.5 w-1.5 rounded-full transition-colors ${
                    isActive ? "bg-white" : "bg-emerald-400"
                  }`}
                />
                <span className="relative">{dc.city}</span>
              </button>
            );
          })}

          <div className="hidden items-center gap-2 border-l border-white/[0.08] pl-3.5 pr-3 font-mono text-[11px] tabular-nums text-zinc-400 md:flex">
            <Compass className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span>
              {inspectedDc
                ? formatCoord(inspectedDc.lat, inspectedDc.lon)
                : "4 Edge Regions"}
            </span>
          </div>
        </div>

        <p className="text-[11px] font-mono tracking-wide text-zinc-500">
          {inspectedDc
            ? `${inspectedDc.name} — ${inspectedDc.uplink}`
            : "Drag globe to rotate or choose a hub"}
        </p>
      </div>

      {/* ── Datacenter Region Cards Below ── */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DATACENTERS.map((loc) => {
          const isActive = loc.id === activeLocationId;
          const isHovered = loc.id === hoveredLocationId;

          return (
            <div
              key={loc.id}
              onClick={() => focusLocation(loc.id)}
              onMouseEnter={() => setHoveredLocationId(loc.id)}
              onMouseLeave={() => setHoveredLocationId(null)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                isActive
                  ? "border-[#3B82F6]/80 bg-[#0c1322]/90 translate-y-[-2px]"
                  : isHovered
                  ? "border-white/25 bg-[#080d18]/80 translate-y-[-1px]"
                  : "border-white/[0.08] bg-[#050811]/60 hover:border-white/20"
              }`}
            >
              {/* Subtle Ambient City Background */}
              <img
                src={loc.bg}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-15 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/90 to-transparent" />

              <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={loc.flag}
                        alt={loc.name}
                        className="h-5 w-5 object-cover rounded-full ring-1 ring-white/20"
                      />
                      <h3 className="text-base font-bold text-white tracking-tight font-space-grotesk">
                        {loc.name}
                      </h3>
                    </div>
                    {loc.popular && (
                      <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
                        Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-zinc-400 font-ibm-plex">{loc.city} Datacenter Hub</p>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-3 text-xs font-ibm-plex text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-zinc-400">
                      <Cpu className="h-3.5 w-3.5 text-[#60A5FA]" />
                      CPU
                    </span>
                    <span className="font-semibold text-white truncate max-w-[140px]">{loc.cpus[0]}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-zinc-400">
                      <Server className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Uplink
                    </span>
                    <span className="font-semibold text-[#60A5FA]">{loc.uplink}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Network Pillars: Clean, Modern 3-Column Feature Grid ── */}
      <div className="relative mt-8 rounded-2xl border border-white/[0.08] bg-[#070b14]/70 backdrop-blur-md overflow-hidden">
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="group p-6 transition duration-300 hover:bg-white/[0.02]">
            <div className="mb-3.5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#60A5FA] transition group-hover:border-[#3B82F6]/50 group-hover:bg-[#3B82F6]/10">
                <Globe2 className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">Run Everywhere</h4>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 font-ibm-plex">
              Security, low latency, and high-performance compute deployed across Tier-1 multi-region edge facilities worldwide.
            </p>
          </div>

          <div className="group p-6 transition duration-300 hover:bg-white/[0.02]">
            <div className="mb-3.5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#60A5FA] transition group-hover:border-[#3B82F6]/50 group-hover:bg-[#3B82F6]/10">
                <MapPin className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">Zero-Jitter Peering</h4>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 font-ibm-plex">
              Direct BGP Anycast and internet exchange connections ensure optimal game server routing and sub-millisecond switching.
            </p>
          </div>

          <div className="group p-6 transition duration-300 hover:bg-white/[0.02]">
            <div className="mb-3.5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#60A5FA] transition group-hover:border-[#3B82F6]/50 group-hover:bg-[#3B82F6]/10">
                <Shield className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white tracking-tight">Hardware DDoS Shield</h4>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400 font-ibm-plex">
              Always-on 17+ Tbps multi-terabit inline scrubbing hardware instantly mitigates volumetric Layer 3, 4, and 7 attacks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
