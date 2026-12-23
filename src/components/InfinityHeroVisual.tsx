import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface RibbonSample {
  x: number;
  y: number;
  z: number;
  t: number;
  depth: number;
  px: number;
  py: number;
  scale: number;
}

function projectPoint(
  v: Vec3,
  width: number,
  height: number,
  rotX: number,
  rotY: number,
  rotZ: number
): { px: number; py: number; depth: number; scale: number } {
  // Rotate around Y
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const x1 = v.x * cy - v.z * sy;
  const z1 = v.x * sy + v.z * cy;
  const y1 = v.y;

  // Rotate around X
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;
  const x2 = x1;

  // Slight tilt around Z
  const cz = Math.cos(rotZ);
  const sz = Math.sin(rotZ);
  const x3 = x2 * cz - y2 * sz;
  const y3 = x2 * sz + y2 * cz;

  const fov = Math.min(width, height) * 1.15;
  const viewerDist = 4.2;
  const scale = fov / (viewerDist - z2);

  return {
    px: width * 0.5 + x3 * scale,
    py: height * 0.5 + y3 * scale,
    depth: z2,
    scale,
  };
}

function lerpColor(t: number, alpha: number): string {
  // Smooth blend between Electric Blue (#168BFF) -> Indigo (#5360FF) -> Neon Purple (#7B35FF)
  const w = (Math.sin(t * Math.PI * 2) + 1) * 0.5;
  const r = Math.round(22 + (123 - 22) * w);
  const g = Math.round(139 + (53 - 139) * w);
  const b = Math.round(255 + (255 - 255) * w);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function InfinityHeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 520;
    let height = 520;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrapper);

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = wrapper.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    wrapper.addEventListener('pointermove', handlePointerMove);
    wrapper.addEventListener('pointerleave', handlePointerLeave);

    const NUM_POINTS = 220;
    const NUM_PARTICLES = 34;

    const renderFrame = (timeMs: number) => {
      const time = prefersReduced ? 0.6 : timeMs * 0.00055;

      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient volumetric glow centered behind the sculpture
      const cx = width * 0.5;
      const cy = height * 0.5;
      const rOuter = Math.min(width, height) * 0.48;

      const blueGlow = ctx.createRadialGradient(
        cx - rOuter * 0.36,
        cy - rOuter * 0.08,
        10,
        cx - rOuter * 0.25,
        cy,
        rOuter * 0.85
      );
      blueGlow.addColorStop(0, 'rgba(22, 139, 255, 0.26)');
      blueGlow.addColorStop(0.55, 'rgba(22, 139, 255, 0.06)');
      blueGlow.addColorStop(1, 'rgba(8, 10, 18, 0)');
      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      const purpleGlow = ctx.createRadialGradient(
        cx + rOuter * 0.36,
        cy + rOuter * 0.08,
        10,
        cx + rOuter * 0.25,
        cy,
        rOuter * 0.85
      );
      purpleGlow.addColorStop(0, 'rgba(123, 53, 255, 0.26)');
      purpleGlow.addColorStop(0.55, 'rgba(123, 53, 255, 0.06)');
      purpleGlow.addColorStop(1, 'rgba(8, 10, 18, 0)');
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);

      // Faint precision orbital ring in the background
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.24 + smoothMouseX * 0.04);
      ctx.strokeStyle = 'rgba(245, 245, 250, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rOuter * 0.92, rOuter * 0.46, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(22, 139, 255, 0.14)';
      ctx.setLineDash([4, 10]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rOuter * 1.02, rOuter * 0.56, 0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const rotX = 0.28 + Math.sin(time * 0.7) * 0.12 + smoothMouseY * 0.22;
      const rotY = Math.sin(time * 0.52) * 0.28 + smoothMouseX * 0.3;
      const rotZ = -0.18 + Math.cos(time * 0.4) * 0.05;

      // Helper to build a 3D twisted lemniscate ribbon
      const sampleLoop = (phaseOffset: number, radiusScale: number, zTwist: number): RibbonSample[] => {
        const arr: RibbonSample[] = [];
        for (let i = 0; i < NUM_POINTS; i++) {
          const t = i / NUM_POINTS;
          const a = t * Math.PI * 2;
          const denom = 1 + Math.sin(a) * Math.sin(a);
          const lx = (1.62 * radiusScale * Math.cos(a)) / denom;
          const ly = (1.35 * radiusScale * Math.sin(a) * Math.cos(a)) / denom;
          // 3D sculpted depth crossing cleanly like a twisted infinity-X sculpture
          const lz =
            0.52 * radiusScale * Math.sin(a) +
            0.16 * Math.sin(a * 2 + phaseOffset + time * 1.6) * zTwist;
          const proj = projectPoint({ x: lx, y: ly, z: lz }, width, height, rotX, rotY, rotZ);
          arr.push({
            x: lx,
            y: ly,
            z: lz,
            t,
            depth: proj.depth,
            px: proj.px,
            py: proj.py,
            scale: proj.scale,
          });
        }
        return arr;
      };

      const mainLoop = sampleLoop(0, 1.0, 1.0);
      const secondaryLoop = sampleLoop(Math.PI, 0.96, 1.25);

      // Build depth-sorted segments for true 3D over/under crossing
      interface Segment {
        p1: RibbonSample;
        p2: RibbonSample;
        avgDepth: number;
        layer: 'main' | 'secondary';
      }

      const segments: Segment[] = [];
      for (let i = 0; i < NUM_POINTS; i++) {
        const next = (i + 1) % NUM_POINTS;
        segments.push({
          p1: mainLoop[i],
          p2: mainLoop[next],
          avgDepth: (mainLoop[i].depth + mainLoop[next].depth) * 0.5,
          layer: 'main',
        });
        segments.push({
          p1: secondaryLoop[i],
          p2: secondaryLoop[next],
          avgDepth: (secondaryLoop[i].depth + secondaryLoop[next].depth) * 0.5 - 0.04,
          layer: 'secondary',
        });
      }

      segments.sort((a, b) => a.avgDepth - b.avgDepth);

      // Pass 1: Obsidian / volumetric shadow core ribbon
      for (const seg of segments) {
        const normDepth = Math.max(0, Math.min(1, (seg.avgDepth + 0.85) / 1.7));
        const pulse = (Math.sin(seg.p1.t * Math.PI * 4 - time * 3.2) + 1) * 0.5;
        const tShifted = (seg.p1.t + time * 0.16) % 1;

        ctx.lineCap = 'round';
        if (seg.layer === 'secondary') {
          ctx.strokeStyle = lerpColor((tShifted + 0.45) % 1, 0.16 + normDepth * 0.24);
          ctx.lineWidth = (4.5 + normDepth * 8.5) * (width / 520);
          ctx.beginPath();
          ctx.moveTo(seg.p1.px, seg.p1.py);
          ctx.lineTo(seg.p2.px, seg.p2.py);
          ctx.stroke();
          continue;
        }

        // Wide translucent luminous aura
        ctx.strokeStyle = lerpColor(tShifted, 0.12 + normDepth * 0.16);
        ctx.lineWidth = (28 + normDepth * 22) * (width / 520);
        ctx.beginPath();
        ctx.moveTo(seg.p1.px, seg.p1.py);
        ctx.lineTo(seg.p2.px, seg.p2.py);
        ctx.stroke();

        // Dark smoked obsidian body
        ctx.strokeStyle = `rgba(10, 14, 28, ${0.82 + normDepth * 0.18})`;
        ctx.lineWidth = (16 + normDepth * 14) * (width / 520);
        ctx.beginPath();
        ctx.moveTo(seg.p1.px, seg.p1.py);
        ctx.lineTo(seg.p2.px, seg.p2.py);
        ctx.stroke();

        // Saturated electric blue <-> purple ribbon core
        ctx.strokeStyle = lerpColor(tShifted, 0.52 + normDepth * 0.42);
        ctx.lineWidth = (6.5 + normDepth * 7.5 + pulse * 1.4) * (width / 520);
        ctx.beginPath();
        ctx.moveTo(seg.p1.px, seg.p1.py);
        ctx.lineTo(seg.p2.px, seg.p2.py);
        ctx.stroke();

        // Crisp specular glass rim highlight
        ctx.strokeStyle = `rgba(245, 245, 250, ${0.14 + normDepth * 0.58 * (0.65 + pulse * 0.35)})`;
        ctx.lineWidth = (1.4 + normDepth * 1.8) * (width / 520);
        ctx.beginPath();
        ctx.moveTo(seg.p1.px, seg.p1.py);
        ctx.lineTo(seg.p2.px, seg.p2.py);
        ctx.stroke();
      }

      // Pass 2: Subtle orbiting light energy particles
      for (let i = 0; i < NUM_PARTICLES; i++) {
        const speed = 0.08 + (i % 5) * 0.015;
        const t = (i / NUM_PARTICLES + time * speed) % 1;
        const a = t * Math.PI * 2;
        const denom = 1 + Math.sin(a) * Math.sin(a);
        const offsetR = 1.08 + Math.sin(i * 4.3 + time * 1.8) * 0.14;
        const lx = (1.62 * offsetR * Math.cos(a)) / denom;
        const ly = (1.35 * offsetR * Math.sin(a) * Math.cos(a)) / denom + Math.sin(i * 2.1 + time) * 0.08;
        const lz = 0.55 * offsetR * Math.sin(a) + Math.cos(i * 3.7) * 0.18;
        const p = projectPoint({ x: lx, y: ly, z: lz }, width, height, rotX, rotY, rotZ);
        const depthNorm = Math.max(0.15, Math.min(1, (p.depth + 0.9) / 1.8));
        const r = (1.2 + (i % 3) * 0.95) * depthNorm * (width / 520);

        ctx.fillStyle = lerpColor((t + i * 0.07) % 1, 0.35 + depthNorm * 0.55);
        ctx.beginPath();
        ctx.arc(p.px, p.py, r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(245, 245, 250, ${0.45 + depthNorm * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(0);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      wrapper.removeEventListener('pointermove', handlePointerMove);
      wrapper.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto flex aspect-square w-full max-w-[300px] touch-pan-y items-center justify-center sm:max-w-[430px] lg:max-w-[540px]"
      role="img"
      aria-label="Abstract sculpted 3D infinity symbol illuminated with electric blue and neon purple light"
    >
      {/* Subtle geometric backdrop reticle */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full border border-[#F5F5FA]/[0.05] sm:inset-6"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#168BFF]/15 via-transparent to-[#7B35FF]/15 blur-3xl sm:inset-16"
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        className="relative z-10 h-full w-full"
      />

      {/* Minimal restrained technical readout pill */}
      <div
        className="glass-panel pointer-events-none absolute bottom-4 right-2 z-20 hidden items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#969BAE] sm:flex"
        aria-hidden="true"
      >
        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#7B35FF] shadow-[0_0_12px_rgba(22,139,255,0.85)]" />
        <span className="text-[#F5F5FA]">∞</span>
        <span>INFINITE LOOP SYSTEM</span>
      </div>
    </div>
  );
}
