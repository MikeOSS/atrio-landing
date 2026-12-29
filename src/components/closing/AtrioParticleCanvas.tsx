"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ATRIO_BRAND } from "@/config/brand";

export interface SymbolAnchorLayout {
  /** Center X of Logo 05 in CSS px relative to the canvas container */
  cx: number;
  /** Center Y of Logo 05 in CSS px relative to the canvas container */
  cy: number;
  /** Square rendered pixel size of the official Logo 05 */
  size: number;
}

interface AtrioParticleCanvasProps {
  /** Exact pixel center & size so particles align 1:1 with the persistent solid Logo 05 */
  layoutRef: React.RefObject<SymbolAnchorLayout>;
  /** 0..1 driven by scroll scrub: 0 = living particle sculpture, 1 = solidified */
  materializeRef: React.RefObject<number>;
  className?: string;
}

interface SimParticle {
  kind: "symbol" | "breeze";
  /** Normalized coordinates (-0.5..0.5) inside Logo 05 */
  nx: number;
  ny: number;
  /** Breeze lane params */
  lane: number;
  t: number;
  speed: number;
  /** Progressive formation intro offset */
  introX: number;
  introY: number;
  introDelay: number;
  /** Spring physics offsets & velocities (cursor/touch repulsion) */
  ox: number;
  oy: number;
  oz: number;
  vx: number;
  vy: number;
  vz: number;
  phase: number;
  baseZ: number;
  baseSize: number;
  r: number;
  g: number;
  b: number;
  brightness: number;
}

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float depthScale = clamp(1.0 + position.z * 0.011, 0.74, 1.34);
    gl_PointSize = aSize * depthScale * uPixelRatio;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    if (vAlpha <= 0.01) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Warm organic luminous spark — soft golden-ivory center, never harsh neon
    float core = smoothstep(0.5, 0.16, d);
    float warmCenter = smoothstep(0.30, 0.0, d) * 0.24;
    vec3 finalColor = mix(vColor, vec3(1.0, 0.985, 0.945), warmCenter);

    gl_FragColor = vec4(finalColor, core * vAlpha);
  }
`;

/**
 * Logo 05 — Pombas em Aliança energized by warm Three.js WebGL + GLSL particles
 * (with automatic Canvas2D fallback).
 *
 * Extracts geometry directly from the official Logo 05 asset (`logo_5_coram.webp`
 * foreground mask), accurately isolating ONLY the circular halo ring, the two
 * symmetric ivory doves, the pine olive branch, and the terracotta berry —
 * strictly preventing any rectangular background block.
 */
export function AtrioParticleCanvas({
  layoutRef,
  materializeRef,
  className = "",
}: AtrioParticleCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let disposed = false;
    let rafId = 0;
    let isVisible = false;
    let formedAt: number | null = null;
    let width = Math.max(300, container.clientWidth);
    let height = Math.max(240, container.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      active: false,
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (
        x >= -40 &&
        x <= rect.width + 40 &&
        y >= -40 &&
        y <= rect.height + 40
      ) {
        pointer.active = true;
        pointer.x = x;
        pointer.y = y;
        if (pointer.smoothX < -5000) {
          pointer.smoothX = x;
          pointer.smoothY = y;
        }
      } else {
        pointer.active = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    // Passive touch interaction so native vertical scroll is never interrupted
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        const nowVis = entries[0]?.isIntersecting ?? false;
        isVisible = nowVis;
        if (nowVis && formedAt === null) {
          formedAt = performance.now();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let pointsMesh: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let fallbackCanvas: HTMLCanvasElement | null = null;
    let fallbackCtx: CanvasRenderingContext2D | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(0, width, height, 0, -220, 220);
      camera.position.z = 110;
    } catch {
      renderer = null;
      fallbackCanvas = document.createElement("canvas");
      fallbackCanvas.style.width = "100%";
      fallbackCanvas.style.height = "100%";
      fallbackCanvas.style.display = "block";
      container.appendChild(fallbackCanvas);
      fallbackCtx = fallbackCanvas.getContext("2d");
    }

    let particles: SimParticle[] = [];
    let posArr = new Float32Array(0);
    let colArr = new Float32Array(0);
    let sizeArr = new Float32Array(0);
    let alphaArr = new Float32Array(0);

    const handleResize = () => {
      width = Math.max(300, container.clientWidth);
      height = Math.max(240, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (renderer && camera) {
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        camera.left = 0;
        camera.right = width;
        camera.top = height;
        camera.bottom = 0;
        camera.updateProjectionMatrix();
        if (material) material.uniforms.uPixelRatio.value = dpr;
      } else if (fallbackCanvas) {
        fallbackCanvas.width = Math.floor(width * dpr);
        fallbackCanvas.height = Math.floor(height * dpr);
      }
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Sample the pixel-exact transparent Logo 05 cutout extracted from logo_5_coram.webp
    // (guarantees zero rectangular background block and 1:1 geometric match with the solid docking logo)
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = ATRIO_BRAND.assets.logoDarkCutout;

    img.onload = () => {
      if (disposed) return;

      const sampleSize = 192;
      const off = document.createElement("canvas");
      off.width = sampleSize;
      off.height = sampleSize;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, sampleSize, sampleSize);
      octx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const data = octx.getImageData(0, 0, sampleSize, sampleSize).data;

      const isMobile = window.innerWidth < 768;
      // Adaptive density: crisp geometry on desktop, lightweight silky 60fps on mobile
      const step = isMobile ? 5 : 4;
      const built: SimParticle[] = [];

      // 1. Symbol particles directly from Logo 05 foreground geometry
      for (let py = 2; py < sampleSize - 2; py += step) {
        for (let px = 2; px < sampleSize - 2; px += step) {
          const i = (py * sampleSize + px) * 4;
          const alpha = data[i + 3];
          if (alpha < 95) continue;

          const sr = data[i] / 255;
          const sg = data[i + 1] / 255;
          const sb = data[i + 2] / 255;

          const nx = px / sampleSize - 0.5;
          const ny = py / sampleSize - 0.5;
          const rad = Math.hypot(nx, ny);

          const seed = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
          const rand = seed - Math.floor(seed);

          // Classify authentic Logo 05 anatomy so colors shine warmly in Design System harmony:
          // - Outer circular halo -> Liturgical Gold (#E7B769)
          // - Terracotta olive berry -> Terracotta Spark (#CC6447)
          // - Olive branch -> Pine Brand / Mint Glow blend (#096451 <-> #8CE8C6)
          // - Two symmetric doves -> Warm Sunlit Ivory (#FFFCF6) with faint gold shimmer
          let colR = sr;
          let colG = sg;
          let colB = sb;
          let sizeBoost = 0;

          const isTerracotta = sr > 0.65 && sg < 0.52 && sb < 0.42;
          const isOliveBranch = rad < 0.31 && sg > sr * 1.18 && sg > 0.45;
          const isHalo = rad > 0.34;

          if (isTerracotta) {
            colR = 0.88;
            colG = 0.44;
            colB = 0.32;
            sizeBoost = 1.1;
          } else if (isOliveBranch) {
            colR = 0.32 + rand * 0.16;
            colG = 0.82 + rand * 0.1;
            colB = 0.68 + rand * 0.1;
            sizeBoost = 0.8;
          } else if (isHalo) {
            colR = 0.91 + rand * 0.05;
            colG = 0.72 + rand * 0.08;
            colB = 0.41 + rand * 0.06;
            sizeBoost = 0.4;
          } else {
            // Ivory doves with subtle warm gold highlight
            colR = 0.99;
            colG = 0.975 - rand * 0.03;
            colB = 0.92 - rand * 0.06;
          }

          const angle = Math.atan2(ny, nx) + (rand - 0.5) * 0.8;
          const scatterDist = (isMobile ? 48 : 88) + rand * 72;

          built.push({
            kind: "symbol",
            nx,
            ny,
            lane: 0,
            t: 0,
            speed: 0,
            introX: Math.cos(angle) * scatterDist,
            introY: Math.sin(angle) * scatterDist,
            introDelay: rand * 0.45,
            ox: 0,
            oy: 0,
            oz: 0,
            vx: 0,
            vy: 0,
            vz: 0,
            phase: rand * Math.PI * 2,
            baseZ: (rand - 0.5) * 16,
            baseSize: (isMobile ? 4.0 : 5.0) + rand * 1.4 + sizeBoost,
            r: colR,
            g: colG,
            b: colB,
            brightness: (0.78 + rand * 0.22) * Math.min(1, alpha / 220),
          });
        }
      }

      // 2. Subtle warm golden converging breeze flowing from the left toward the halo
      const lanes = isMobile ? 9 : 16;
      const perLane = isMobile ? 16 : 26;

      for (let lane = 0; lane < lanes; lane++) {
        const laneNorm = lane / Math.max(1, lanes - 1) - 0.5;
        for (let d = 0; d < perLane; d++) {
          const t = d / perLane;
          const seed = Math.sin((lane * 41 + d * 23) * 12.9898) * 43758.5453;
          const rand = seed - Math.floor(seed);
          const isMintFleck = (lane + d) % 5 === 0;

          built.push({
            kind: "breeze",
            nx: 0,
            ny: 0,
            lane: laneNorm,
            t,
            speed: 0.036 + (1 - Math.abs(laneNorm)) * 0.016,
            introX: 0,
            introY: 0,
            introDelay: 0,
            ox: 0,
            oy: 0,
            oz: 0,
            vx: 0,
            vy: 0,
            vz: 0,
            phase: rand * Math.PI * 2,
            baseZ: (rand - 0.5) * 20 - (1 - t) * 14,
            baseSize: (isMobile ? 2.1 : 2.6) + t * 1.9,
            r: isMintFleck ? 0.52 : 0.92,
            g: isMintFleck ? 0.88 : 0.74 + t * 0.12,
            b: isMintFleck ? 0.76 : 0.44 + t * 0.18,
            brightness: 0.26 + t * 0.54,
          });
        }
      }

      particles = built;
      const count = particles.length;
      posArr = new Float32Array(count * 3);
      colArr = new Float32Array(count * 3);
      sizeArr = new Float32Array(count);
      alphaArr = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        colArr[i * 3] = particles[i].r;
        colArr[i * 3 + 1] = particles[i].g;
        colArr[i * 3 + 2] = particles[i].b;
        sizeArr[i] = particles[i].baseSize;
        alphaArr[i] = 0;
      }

      if (scene && renderer) {
        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
        geometry.setAttribute("aColor", new THREE.BufferAttribute(colArr, 3));
        geometry.setAttribute("aSize", new THREE.BufferAttribute(sizeArr, 1));
        geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphaArr, 1));

        material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms: {
            uPixelRatio: { value: dpr },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

        pointsMesh = new THREE.Points(geometry, material);
        scene.add(pointsMesh);
      }

      handleResize();

      let lastNow = performance.now();

      const stepAndRender = (now: number) => {
        if (disposed) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
        lastNow = now;
        const timeSec = now * 0.001;
        const introElapsed =
          formedAt !== null ? Math.max(0, (now - formedAt) * 0.001) : 1.8;

        const layout = layoutRef.current ?? {
          cx: width * 0.34,
          cy: height * 0.5,
          size: Math.min(width * 0.34, 340),
        };
        const mat = Math.max(0, Math.min(1, materializeRef.current ?? 0));

        if (pointer.active) {
          pointer.smoothX += (pointer.x - pointer.smoothX) * 0.26;
          pointer.smoothY += (pointer.y - pointer.smoothY) * 0.26;
        }

        const interactionWeight = Math.max(0, 1 - mat * 1.6);
        const repelRadius = width < 768 ? 78 : 116;
        const repelRadiusSq = repelRadius * repelRadius;
        const springK = 0.084;
        const damping = 0.82;

        const breezeVis = Math.max(0, 1 - mat * 2.1);
        const symbolVis =
          mat < 0.16 ? 1 : Math.max(0, 1 - (mat - 0.16) / 0.56);
        const orbitTighten = Math.max(0, 1 - mat * 1.75);
        const dtScale = dt * 60;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          let homeX = 0;
          let homeY = 0;
          let homeZ = p.baseZ * orbitTighten;
          let targetAlpha = 0;

          if (p.kind === "symbol") {
            // Smooth progressive formation upon entering viewport
            const rawForm = prefersReducedMotion
              ? 1
              : Math.max(0, Math.min(1, (introElapsed - p.introDelay) / 1.15));
            const formEase = 1 - Math.pow(1 - rawForm, 3);

            const breatheX = prefersReducedMotion
              ? 0
              : Math.sin(timeSec * 1.05 + p.phase) * 1.6 * orbitTighten;
            const breatheY = prefersReducedMotion
              ? 0
              : Math.cos(timeSec * 0.96 + p.phase * 1.25) * 1.6 * orbitTighten;
            const breatheZ = prefersReducedMotion
              ? 0
              : Math.sin(timeSec * 1.3 + p.phase) * 4.5 * orbitTighten;

            homeX =
              layout.cx +
              p.nx * layout.size +
              p.introX * (1 - formEase) +
              breatheX;
            homeY =
              layout.cy +
              p.ny * layout.size +
              p.introY * (1 - formEase) +
              breatheY;
            homeZ = p.baseZ * orbitTighten + breatheZ;

            const shimmer = prefersReducedMotion
              ? 1
              : 0.85 + 0.15 * Math.sin(timeSec * 2.0 + p.phase);
            targetAlpha = p.brightness * shimmer * symbolVis * formEase;
          } else {
            if (!prefersReducedMotion) {
              p.t = (p.t + p.speed * dt) % 1;
            }
            const t = p.t;
            const startX = -16;
            const endX = layout.cx - layout.size * 0.45;
            const spanX = Math.max(52, endX - startX);
            const funnelSpread = (1 - t * 0.72) * layout.size * 1.04;
            const waveY = prefersReducedMotion
              ? 0
              : Math.sin(t * 4.8 - timeSec * 1.45 + p.lane * 3.8) *
                6.0 *
                (1 - t * 0.4);

            homeX = startX + t * spanX;
            homeY = layout.cy + p.lane * funnelSpread + waveY;

            const edgeIn = Math.min(1, t / 0.18);
            const edgeOut = Math.min(1, (1 - t) / 0.14);
            targetAlpha = p.brightness * edgeIn * edgeOut * breezeVis * 0.88;
          }

          // Localized radial repulsion on cursor/touch approach + inertia
          if (
            !prefersReducedMotion &&
            pointer.active &&
            interactionWeight > 0.02
          ) {
            const curX = homeX + p.ox;
            const curY = homeY + p.oy;
            const dx = curX - pointer.smoothX;
            const dy = curY - pointer.smoothY;
            const distSq = dx * dx + dy * dy;

            if (distSq < repelRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / repelRadius;
              const strength =
                falloff *
                falloff *
                (p.kind === "symbol" ? 13.0 : 9.5) *
                interactionWeight;
              const inv = 1 / dist;
              p.vx += dx * inv * strength * dtScale;
              p.vy += dy * inv * strength * dtScale;
              p.vz += falloff * 3.4 * interactionWeight * dtScale;
            }
          }

          // Fluid spring return physics + damping
          p.vx += -p.ox * springK * dtScale;
          p.vy += -p.oy * springK * dtScale;
          p.vz += -p.oz * springK * dtScale;

          const dampPow = Math.pow(damping, dtScale);
          p.vx *= dampPow;
          p.vy *= dampPow;
          p.vz *= dampPow;

          p.ox += p.vx * dtScale;
          p.oy += p.vy * dtScale;
          p.oz += p.vz * dtScale;

          if (mat > 0.15) {
            const tighten = Math.max(0.14, 1 - mat * 0.86);
            p.ox *= tighten;
            p.oy *= tighten;
          }

          const finalX = homeX + p.ox;
          const finalY = homeY + p.oy;
          const finalZ = homeZ + p.oz;

          posArr[i * 3] = finalX;
          posArr[i * 3 + 1] = height - finalY;
          posArr[i * 3 + 2] = finalZ;

          const dispMag = Math.min(1, Math.hypot(p.ox, p.oy) / 36);
          sizeArr[i] = p.baseSize * (1 + dispMag * 0.34);
          alphaArr[i] = Math.min(1, targetAlpha * (1 + dispMag * 0.22));
        }

        if (renderer && scene && camera && geometry) {
          (geometry.attributes.position as THREE.BufferAttribute).needsUpdate =
            true;
          (geometry.attributes.aSize as THREE.BufferAttribute).needsUpdate =
            true;
          (geometry.attributes.aAlpha as THREE.BufferAttribute).needsUpdate =
            true;
          renderer.render(scene, camera);
        } else if (fallbackCtx && fallbackCanvas) {
          fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          fallbackCtx.clearRect(0, 0, width, height);
          for (let i = 0; i < particles.length; i++) {
            const a = alphaArr[i];
            if (a <= 0.02) continue;
            const x = posArr[i * 3];
            const y = height - posArr[i * 3 + 1];
            const rad = sizeArr[i] * 0.44;
            const r = Math.round(colArr[i * 3] * 255);
            const g = Math.round(colArr[i * 3 + 1] * 255);
            const b = Math.round(colArr[i * 3 + 2] * 255);
            fallbackCtx.beginPath();
            fallbackCtx.arc(x, y, rad, 0, Math.PI * 2);
            fallbackCtx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
            fallbackCtx.fill();
          }
        }
      };

      if (prefersReducedMotion) {
        formedAt = performance.now() - 5000;
        stepAndRender(performance.now());
      } else {
        const loop = (now: number) => {
          rafId = window.requestAnimationFrame(loop);
          if (!isVisible) return;
          stepAndRender(now);
        };
        rafId = window.requestAnimationFrame(loop);
      }
    };

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", onTouchEnd);

      if (pointsMesh && scene) scene.remove(pointsMesh);
      geometry?.dispose();
      material?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      if (fallbackCanvas) fallbackCanvas.remove();
    };
  }, [layoutRef, materializeRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-auto h-full w-full ${className}`}
    />
  );
}
