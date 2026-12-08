"use client";

import { useEffect, useRef, CSSProperties } from "react";

interface DeerDomRefs {
  root: HTMLDivElement | null;
  torso: SVGGElement | null;
  neck: SVGGElement | null;
  tail: SVGPathElement | null;
  flLeg: SVGPathElement | null;
  frLeg: SVGPathElement | null;
  hlLeg: SVGPathElement | null;
  hrLeg: SVGPathElement | null;
  shadow: HTMLDivElement | null;
}

interface FoxDomRefs {
  root: HTMLDivElement | null;
  head: SVGGElement | null;
  tail: SVGGElement | null;
  flLeg: SVGPathElement | null;
  frLeg: SVGPathElement | null;
  hlLeg: SVGPathElement | null;
  hrLeg: SVGPathElement | null;
  shadow: HTMLDivElement | null;
}

interface RabbitDomRefs {
  root: HTMLDivElement | null;
  body: SVGGElement | null;
  ears: SVGGElement | null;
  hindLeg: SVGPathElement | null;
  frontLeg: SVGPathElement | null;
  shadow: HTMLDivElement | null;
}

interface ButterflyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wingPhase: number;
  dir: 1 | -1;
  root: HTMLDivElement | null;
  foreWing: SVGPathElement | null;
  hindWing: SVGPathElement | null;
}

interface DragonflyState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  dir: 1 | -1;
  hoverTimer: number;
  wingPhase: number;
  root: HTMLDivElement | null;
  upperWing: SVGPathElement | null;
  lowerWing: SVGPathElement | null;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Kontur punggung bukit sabana utama (viewBox 1440 x 250) tempat Rusa Timor melangkah
 */
function getMeadowRidgeY(normX: number): number {
  const x = clamp(normX, 0, 1);
  return (
    146 -
    Math.sin(x * Math.PI * 1.15 + 0.25) * 24 +
    Math.cos(x * Math.PI * 2.4) * 7
  );
}

/**
 * Kontur lereng tanah & padang rumput tengah (tempat Rubah Sabana & Kelinci Liar melintas)
 */
function getLowerSlopeY(normX: number): number {
  const x = clamp(normX, 0, 1);
  return (
    184 -
    Math.sin(x * Math.PI * 1.35 + 1.1) * 12 +
    Math.cos(x * Math.PI * 2.6) * 5
  );
}

function buildFrontLeg(
  hipX: number,
  hipY: number,
  phase: number,
  strideAmp: number,
  isStanding: boolean,
  upperLen = 15,
  lowerLen = 17
): string {
  const swing = isStanding ? 0 : Math.sin(phase);
  const lift = isStanding ? 0 : Math.max(0, Math.cos(phase));

  const upperAngle = swing * strideAmp * 0.62;
  const kneeX = hipX + Math.sin(upperAngle) * upperLen;
  const kneeY = hipY + Math.cos(upperAngle) * upperLen - lift * strideAmp * 3.2;

  const kneeBend = isStanding ? 0.04 : lift * strideAmp * 0.9;
  const lowerAngle = upperAngle - kneeBend;
  const hoofX = kneeX + Math.sin(lowerAngle) * lowerLen;
  const hoofY = kneeY + Math.cos(lowerAngle) * lowerLen;

  return `M ${hipX.toFixed(1)} ${hipY.toFixed(1)} L ${kneeX.toFixed(1)} ${kneeY.toFixed(1)} L ${hoofX.toFixed(1)} ${hoofY.toFixed(1)}`;
}

function buildHindLeg(
  hipX: number,
  hipY: number,
  phase: number,
  strideAmp: number,
  isStanding: boolean,
  thighLen = 15,
  shinLen = 18
): string {
  const swing = isStanding ? 0 : Math.sin(phase);
  const lift = isStanding ? 0 : Math.max(0, Math.cos(phase));

  const thighAngle = -0.22 + swing * strideAmp * 0.64;
  const hockX = hipX + Math.sin(thighAngle) * thighLen;
  const hockY = hipY + Math.cos(thighAngle) * thighLen - lift * strideAmp * 3.0;

  const shinAngle = 0.16 + swing * strideAmp * 0.42 - lift * strideAmp * 0.48;
  const hoofX = hockX + Math.sin(shinAngle) * shinLen;
  const hoofY = hockY + Math.cos(shinAngle) * shinLen;

  return `M ${hipX.toFixed(1)} ${hipY.toFixed(1)} L ${hockX.toFixed(1)} ${hockY.toFixed(1)} L ${hoofX.toFixed(1)} ${hoofY.toFixed(1)}`;
}

/**
 * Alam Darat Panorama:
 * - Pegunungan jauh berkabut, perbukitan sabana, pohon akasia, lapisan tanah liat & kerikil, bebatuan, rumput & bunga liar
 * - 4 satwa darat realistis: Rusa Timor 4-kaki, Rubah Sabana berekor lebat, Kelinci Liar melompat parabolik, serta Kupu-kupu 3D & Capung
 */
export default function LandWildlife() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const deerDomRef = useRef<DeerDomRefs>({
    root: null,
    torso: null,
    neck: null,
    tail: null,
    flLeg: null,
    frLeg: null,
    hlLeg: null,
    hrLeg: null,
    shadow: null,
  });

  const foxDomRef = useRef<FoxDomRefs>({
    root: null,
    head: null,
    tail: null,
    flLeg: null,
    frLeg: null,
    hlLeg: null,
    hrLeg: null,
    shadow: null,
  });

  const rabbitDomRef = useRef<RabbitDomRefs>({
    root: null,
    body: null,
    ears: null,
    hindLeg: null,
    frontLeg: null,
    shadow: null,
  });

  const butterfliesRef = useRef<ButterflyState[]>([
    {
      x: 240,
      y: 78,
      vx: 28,
      vy: 0,
      wingPhase: 0,
      dir: 1,
      root: null,
      foreWing: null,
      hindWing: null,
    },
    {
      x: 820,
      y: 96,
      vx: -24,
      vy: 0,
      wingPhase: 2.1,
      dir: -1,
      root: null,
      foreWing: null,
      hindWing: null,
    },
  ]);

  const dragonflyRef = useRef<DragonflyState>({
    x: 540,
    y: 120,
    targetX: 740,
    targetY: 98,
    dir: 1,
    hoverTimer: 1.8,
    wingPhase: 0,
    root: null,
    upperWing: null,
    lowerWing: null,
  });

  const deerStateRef = useRef({
    normX: 0.24,
    dir: 1 as 1 | -1,
    mode: "walk" as "walk" | "graze" | "alert" | "canter",
    modeTimer: 4.5,
    speed: 38,
    stridePhase: 0,
    neckAngle: -6,
    bodyPitch: 0,
  });

  const foxStateRef = useRef({
    normX: 0.76,
    dir: -1 as 1 | -1,
    mode: "trot" as "trot" | "sniff" | "sprint",
    modeTimer: 5.2,
    speed: 52,
    stridePhase: 1.4,
    headAngle: 2,
    bodyPitch: 0,
  });

  const rabbitStateRef = useRef({
    normX: 0.48,
    dir: 1 as 1 | -1,
    mode: "sit" as "sit" | "hop",
    timer: 1.6,
    hopProgress: 0,
    hopDuration: 0.62,
    hopStartNormX: 0.48,
    hopEndNormX: 0.54,
    earPhase: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 240;

    const renderDeerFrame = () => {
      const ds = deerStateRef.current;
      const dom = deerDomRef.current;
      if (!dom.root) return;

      const xPx = ds.normX * width;
      const ridgeSvgY = getMeadowRidgeY(ds.normX);
      const ridgeNextSvgY = getMeadowRidgeY(clamp(ds.normX + 0.01 * ds.dir, 0, 1));
      const slopeRad = Math.atan2(
        (ridgeNextSvgY - ridgeSvgY) * (height / 250),
        0.01 * width
      );
      const slopeDeg = clamp((slopeRad * 180) / Math.PI, -12, 12);
      ds.bodyPitch = lerp(ds.bodyPitch, slopeDeg, 0.2);

      const yPx = (ridgeSvgY / 250) * height;
      const isStanding = ds.mode === "graze" || ds.mode === "alert";
      const isCanter = ds.mode === "canter";

      const strideAmp = isCanter ? 1.18 : 0.72;
      const bounceY = isStanding
        ? 0
        : isCanter
          ? -Math.abs(Math.sin(ds.stridePhase)) * 7.5
          : -Math.abs(Math.sin(ds.stridePhase * 2)) * 1.8;

      const canterPitch = isCanter ? Math.cos(ds.stridePhase) * 6.5 : 0;
      const deerScale = width < 640 ? 0.78 : 1.0;

      dom.root.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx + bounceY).toFixed(1)}px, 0) scaleX(${ds.dir}) rotate(${(ds.bodyPitch + canterPitch).toFixed(2)}deg) scale(${deerScale})`;

      if (dom.shadow) {
        const shadowScale = clamp(1 + bounceY * 0.025, 0.72, 1);
        dom.shadow.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx + 2).toFixed(1)}px, 0) scale(${shadowScale.toFixed(2)}, 1)`;
      }

      const pFL = ds.stridePhase;
      const pFR = ds.stridePhase + (isCanter ? 0.85 : Math.PI);
      const pHL = ds.stridePhase + (isCanter ? 3.2 : Math.PI * 1.5);
      const pHR = ds.stridePhase + (isCanter ? 3.9 : Math.PI * 0.5);

      if (dom.flLeg) dom.flLeg.setAttribute("d", buildFrontLeg(15, 2, pFL, strideAmp, isStanding));
      if (dom.frLeg) dom.frLeg.setAttribute("d", buildFrontLeg(19, 2, pFR, strideAmp, isStanding));
      if (dom.hlLeg) dom.hlLeg.setAttribute("d", buildHindLeg(-18, 1, pHL, strideAmp, isStanding));
      if (dom.hrLeg) dom.hrLeg.setAttribute("d", buildHindLeg(-14, 1, pHR, strideAmp, isStanding));

      if (dom.neck) {
        const strideBob = isStanding
          ? Math.sin(ds.stridePhase * 0.6) * 1.5
          : Math.sin(ds.stridePhase * (isCanter ? 1 : 2)) * (isCanter ? 4.5 : 2.2);
        dom.neck.setAttribute(
          "transform",
          `translate(17, -7) rotate(${(ds.neckAngle + strideBob).toFixed(1)}) translate(-17, 7)`
        );
      }

      if (dom.tail) {
        const tailLift = isCanter ? -26 : ds.mode === "alert" ? -16 : Math.sin(ds.stridePhase * 2) * 5;
        dom.tail.setAttribute(
          "transform",
          `translate(-22, -6) rotate(${tailLift.toFixed(1)}) translate(22, 6)`
        );
      }
    };

    const renderFoxFrame = () => {
      const fs = foxStateRef.current;
      const dom = foxDomRef.current;
      if (!dom.root) return;

      const xPx = fs.normX * width;
      const slopeSvgY = getLowerSlopeY(fs.normX);
      const slopeNextSvgY = getLowerSlopeY(clamp(fs.normX + 0.01 * fs.dir, 0, 1));
      const slopeRad = Math.atan2(
        (slopeNextSvgY - slopeSvgY) * (height / 250),
        0.01 * width
      );
      const slopeDeg = clamp((slopeRad * 180) / Math.PI, -10, 10);
      fs.bodyPitch = lerp(fs.bodyPitch, slopeDeg, 0.22);

      const yPx = (slopeSvgY / 250) * height;
      const isSniff = fs.mode === "sniff";
      const isSprint = fs.mode === "sprint";

      const strideAmp = isSprint ? 1.05 : 0.78;
      const bounceY = isSniff
        ? 0
        : isSprint
          ? -Math.abs(Math.sin(fs.stridePhase)) * 4.5
          : -Math.abs(Math.sin(fs.stridePhase * 2)) * 1.5;

      const foxScale = width < 640 ? 0.76 : 0.96;
      dom.root.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx + bounceY).toFixed(1)}px, 0) scaleX(${fs.dir}) rotate(${fs.bodyPitch.toFixed(2)}deg) scale(${foxScale})`;

      if (dom.shadow) {
        const shadowScale = clamp(1 + bounceY * 0.03, 0.76, 1);
        dom.shadow.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx + 1).toFixed(1)}px, 0) scale(${shadowScale.toFixed(2)}, 1)`;
      }

      // Trot diagonal alami rubah (kaki depan-kiri & belakang-kanan bergerak seirama)
      const pFL = fs.stridePhase;
      const pHR = fs.stridePhase + 0.25;
      const pFR = fs.stridePhase + Math.PI;
      const pHL = fs.stridePhase + Math.PI + 0.25;

      if (dom.flLeg) dom.flLeg.setAttribute("d", buildFrontLeg(11, 2, pFL, strideAmp, isSniff, 8.5, 9.5));
      if (dom.frLeg) dom.frLeg.setAttribute("d", buildFrontLeg(14.5, 2, pFR, strideAmp, isSniff, 8.5, 9.5));
      if (dom.hlLeg) dom.hlLeg.setAttribute("d", buildHindLeg(-13, 1, pHL, strideAmp, isSniff, 9, 10));
      if (dom.hrLeg) dom.hrLeg.setAttribute("d", buildHindLeg(-9.5, 1, pHR, strideAmp, isSniff, 9, 10));

      if (dom.head) {
        const headBob = isSniff ? Math.sin(fs.stridePhase * 1.6) * 3.5 : Math.sin(fs.stridePhase * 2) * 1.8;
        dom.head.setAttribute(
          "transform",
          `translate(14, -4) rotate(${(fs.headAngle + headBob).toFixed(1)}) translate(-14, 4)`
        );
      }

      if (dom.tail) {
        const tailWave = isSniff
          ? Math.sin(fs.stridePhase * 0.9) * 6
          : Math.sin(fs.stridePhase * 1.5) * 9 - (isSprint ? 10 : 2);
        dom.tail.setAttribute(
          "transform",
          `translate(-16, -2) rotate(${tailWave.toFixed(1)}) translate(16, 2)`
        );
      }
    };

    const renderRabbitFrame = () => {
      const rs = rabbitStateRef.current;
      const dom = rabbitDomRef.current;
      if (!dom.root) return;

      const xPx = rs.normX * width;
      const baseSvgY = getLowerSlopeY(rs.normX) + 12;
      const yPx = (baseSvgY / 250) * height;

      let hopLift = 0;
      let pitchDeg = 0;
      let stretchX = 1;
      let stretchY = 1;

      if (rs.mode === "hop") {
        const t = clamp(rs.hopProgress, 0, 1);
        hopLift = Math.sin(t * Math.PI) * (width < 640 ? 18 : 24);
        pitchDeg = (0.5 - t) * 34;
        stretchX = 1 + Math.sin(t * Math.PI) * 0.16;
        stretchY = 1 - Math.sin(t * Math.PI) * 0.08;
      }

      const rabbitScale = width < 640 ? 0.78 : 0.95;
      dom.root.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx - hopLift).toFixed(1)}px, 0) scaleX(${rs.dir}) scale(${rabbitScale})`;

      if (dom.body) {
        dom.body.setAttribute(
          "transform",
          `rotate(${pitchDeg.toFixed(1)}) scale(${stretchX.toFixed(2)}, ${stretchY.toFixed(2)})`
        );
      }

      if (dom.ears) {
        const earTwitch =
          rs.mode === "hop"
            ? -22
            : Math.sin(rs.earPhase) * 6 + Math.sin(rs.earPhase * 2.7) * 3;
        dom.ears.setAttribute(
          "transform",
          `translate(6, -10) rotate(${earTwitch.toFixed(1)}) translate(-6, 10)`
        );
      }

      if (dom.hindLeg) {
        const legPath =
          rs.mode === "hop"
            ? "M -6 0 C -11 5, -17 9, -20 11"
            : "M -6 0 C -11 2, -10 8, -3 9";
        dom.hindLeg.setAttribute("d", legPath);
      }

      if (dom.frontLeg) {
        const frontPath =
          rs.mode === "hop"
            ? "M 7 1 C 11 4, 15 6, 17 8"
            : "M 7 1 C 8 5, 9 8, 11 9";
        dom.frontLeg.setAttribute("d", frontPath);
      }

      if (dom.shadow) {
        const sScale = clamp(1 - hopLift * 0.02, 0.55, 1);
        dom.shadow.style.transform = `translate3d(${xPx.toFixed(1)}px, ${(yPx + 1).toFixed(1)}px, 0) scale(${sScale.toFixed(2)}, 1)`;
      }
    };

    if (reducedMotion) {
      deerStateRef.current.mode = "alert";
      deerStateRef.current.neckAngle = -8;
      foxStateRef.current.mode = "sniff";
      foxStateRef.current.headAngle = 14;
      rabbitStateRef.current.mode = "sit";
      renderDeerFrame();
      renderFoxFrame();
      renderRabbitFrame();
      return;
    }

    const onResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 240;
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Interaksi klik: memacu Rusa berlari anggun dan Kelinci melompat lincah
    const onMeadowClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clickX = e.clientX - rect.left;

      const ds = deerStateRef.current;
      ds.dir = clickX > ds.normX * width ? -1 : 1;
      ds.mode = "canter";
      ds.modeTimer = 3.0;

      const fs = foxStateRef.current;
      fs.dir = clickX > fs.normX * width ? -1 : 1;
      fs.mode = "sprint";
      fs.modeTimer = 2.4;

      const rs = rabbitStateRef.current;
      rs.dir = clickX > rs.normX * width ? -1 : 1;
      rs.mode = "hop";
      rs.hopProgress = 0;
      rs.hopStartNormX = rs.normX;
      rs.hopEndNormX = clamp(rs.normX + rs.dir * 0.09, 0.14, 0.86);
    };
    container.addEventListener("click", onMeadowClick);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "140px" }
    );
    observer.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);

      if (!isVisible || document.hidden || document.documentElement.dataset.motion === "paused") {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // 1. UPDATE RUSA TIMOR
      const ds = deerStateRef.current;
      ds.modeTimer -= dt;
      if (ds.modeTimer <= 0) {
        if (ds.mode === "walk") {
          ds.mode = Math.random() < 0.65 ? "graze" : "alert";
          ds.modeTimer = 2.6 + Math.random() * 2.4;
        } else if (ds.mode === "graze") {
          ds.mode = "alert";
          ds.modeTimer = 1.4 + Math.random() * 1.1;
        } else if (ds.mode === "alert") {
          ds.mode = Math.random() < 0.3 ? "canter" : "walk";
          ds.modeTimer = ds.mode === "canter" ? 2.4 + Math.random() * 1.4 : 4.5 + Math.random() * 3.5;
        } else {
          ds.mode = "walk";
          ds.modeTimer = 4.2 + Math.random() * 3.0;
        }
      }

      const desiredDeerSpeed =
        ds.mode === "canter"
          ? width < 640
            ? 92
            : 132
          : ds.mode === "walk"
            ? width < 640
              ? 28
              : 40
            : 0;
      ds.speed = lerp(ds.speed, desiredDeerSpeed, Math.min(1, dt * 4.5));

      const targetNeck =
        ds.mode === "graze" ? 48 : ds.mode === "alert" ? -14 : ds.mode === "canter" ? 6 : -2;
      ds.neckAngle = lerp(ds.neckAngle, targetNeck, Math.min(1, dt * 3.8));
      ds.normX += (ds.dir * ds.speed * dt) / Math.max(320, width);

      if (ds.normX > 0.88) {
        ds.normX = 0.88;
        ds.dir = -1;
        if (ds.mode === "canter") ds.mode = "walk";
      } else if (ds.normX < 0.12) {
        ds.normX = 0.12;
        ds.dir = 1;
        if (ds.mode === "canter") ds.mode = "walk";
      }

      ds.stridePhase += dt * (ds.mode === "canter" ? 11.5 : ds.mode === "walk" ? 5.6 : 1.5);
      renderDeerFrame();

      // 2. UPDATE RUBAH SABANA
      const fs = foxStateRef.current;
      fs.modeTimer -= dt;
      if (fs.modeTimer <= 0) {
        if (fs.mode === "trot") {
          fs.mode = Math.random() < 0.65 ? "sniff" : "sprint";
          fs.modeTimer = fs.mode === "sniff" ? 2.0 + Math.random() * 1.8 : 1.8 + Math.random() * 1.2;
        } else {
          fs.mode = "trot";
          fs.modeTimer = 4.5 + Math.random() * 3.2;
        }
      }

      const desiredFoxSpeed =
        fs.mode === "sprint"
          ? width < 640
            ? 96
            : 135
          : fs.mode === "trot"
            ? width < 640
              ? 36
              : 54
            : 0;
      fs.speed = lerp(fs.speed, desiredFoxSpeed, Math.min(1, dt * 5));
      fs.headAngle = lerp(fs.headAngle, fs.mode === "sniff" ? 28 : fs.mode === "sprint" ? -4 : 3, Math.min(1, dt * 4.5));
      fs.normX += (fs.dir * fs.speed * dt) / Math.max(320, width);

      if (fs.normX > 0.89) {
        fs.normX = 0.89;
        fs.dir = -1;
        if (fs.mode === "sprint") fs.mode = "trot";
      } else if (fs.normX < 0.11) {
        fs.normX = 0.11;
        fs.dir = 1;
        if (fs.mode === "sprint") fs.mode = "trot";
      }

      fs.stridePhase += dt * (fs.mode === "sprint" ? 14.5 : fs.mode === "trot" ? 8.4 : 2.2);
      renderFoxFrame();

      // 3. UPDATE KELINCI LIAR MELOMPAT PARABOLIK
      const rs = rabbitStateRef.current;
      rs.earPhase += dt * 3.2;
      if (rs.mode === "sit") {
        rs.timer -= dt;
        if (rs.timer <= 0) {
          rs.mode = "hop";
          rs.hopProgress = 0;
          rs.hopDuration = 0.56 + Math.random() * 0.14;
          if (rs.normX > 0.82) rs.dir = -1;
          else if (rs.normX < 0.18) rs.dir = 1;
          else if (Math.random() < 0.25) rs.dir = rs.dir === 1 ? -1 : 1;

          rs.hopStartNormX = rs.normX;
          rs.hopEndNormX = clamp(rs.normX + rs.dir * (0.055 + Math.random() * 0.035), 0.12, 0.88);
        }
      } else {
        rs.hopProgress += dt / rs.hopDuration;
        if (rs.hopProgress >= 1) {
          rs.normX = rs.hopEndNormX;
          rs.mode = "sit";
          rs.timer = Math.random() < 0.45 ? 0.25 : 1.4 + Math.random() * 2.0;
        } else {
          rs.normX = lerp(rs.hopStartNormX, rs.hopEndNormX, rs.hopProgress);
        }
      }
      renderRabbitFrame();

      // 4. UPDATE KUPU-KUPU 3D
      for (let i = 0; i < butterfliesRef.current.length; i++) {
        const bf = butterfliesRef.current[i];
        if (!bf.root) continue;

        bf.wingPhase += dt * (11.5 + i * 1.8);
        const flap = Math.sin(bf.wingPhase);
        const wingScaleY = 0.22 + Math.abs(flap) * 0.78;

        bf.vy = lerp(bf.vy, -flap * 24 + Math.sin(now * 0.0014 + i * 2) * 10, Math.min(1, dt * 5));
        bf.x += bf.vx * dt;
        bf.y = clamp(bf.y + bf.vy * dt, 30, height * 0.68);

        if (bf.x > width + 36) {
          bf.x = -32;
          bf.y = 42 + Math.random() * (height * 0.42);
        } else if (bf.x < -36) {
          bf.x = width + 32;
          bf.y = 42 + Math.random() * (height * 0.42);
        }

        const tilt = clamp(bf.vy * 0.45, -18, 18);
        bf.root.style.opacity = "0.9";
        bf.root.style.transform = `translate3d(${bf.x.toFixed(1)}px, ${bf.y.toFixed(1)}px, 0) scaleX(${bf.dir}) rotate(${tilt.toFixed(1)}deg)`;

        if (bf.foreWing) bf.foreWing.setAttribute("transform", `scale(1, ${wingScaleY.toFixed(2)})`);
        if (bf.hindWing) {
          bf.hindWing.setAttribute("transform", `scale(1, ${(0.28 + Math.abs(Math.sin(bf.wingPhase - 0.35)) * 0.72).toFixed(2)})`);
        }
      }

      // 5. UPDATE CAPUNG (Hover lalu melesat cepat di atas rumput)
      const df = dragonflyRef.current;
      if (df.root) {
        df.wingPhase += dt * 42;
        const dx = df.targetX - df.x;
        const dy = df.targetY - df.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 10) {
          df.hoverTimer -= dt;
          df.y += Math.sin(now * 0.008) * 14 * dt;
          if (df.hoverTimer <= 0) {
            df.targetX = 80 + Math.random() * Math.max(240, width - 160);
            df.targetY = 58 + Math.random() * (height * 0.44);
            df.dir = df.targetX >= df.x ? 1 : -1;
            df.hoverTimer = 1.4 + Math.random() * 1.8;
          }
        } else {
          const dartSpeed = 165;
          df.x += (dx / dist) * dartSpeed * dt;
          df.y += (dy / dist) * dartSpeed * dt;
        }

        const dfTilt = dist > 12 ? clamp((dy / dist) * 16, -14, 14) : 0;
        df.root.style.opacity = "0.92";
        df.root.style.transform = `translate3d(${df.x.toFixed(1)}px, ${df.y.toFixed(1)}px, 0) scaleX(${df.dir}) rotate(${dfTilt.toFixed(1)}deg)`;

        const wingBlurScale = 0.25 + Math.abs(Math.sin(df.wingPhase)) * 0.75;
        if (df.upperWing) df.upperWing.setAttribute("transform", `scale(1, ${wingBlurScale.toFixed(2)})`);
        if (df.lowerWing) df.lowerWing.setAttribute("transform", `scale(1, ${(0.25 + Math.abs(Math.cos(df.wingPhase)) * 0.75).toFixed(2)})`);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      container.removeEventListener("click", onMeadowClick);
    };
  }, []);

  // Bangun polyline SVG bukit tengah & lereng tanah dari fungsi matematika yang sama
  const ridgePoints: string[] = [];
  const slopePoints: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const nx = i / 48;
    const xVal = (nx * 1440).toFixed(1);
    ridgePoints.push(`${xVal},${getMeadowRidgeY(nx).toFixed(1)}`);
    slopePoints.push(`${xVal},${getLowerSlopeY(nx).toFixed(1)}`);
  }
  const midHillPath = `M 0 250 L ${ridgePoints.join(" L ")} L 1440 250 Z`;
  const midHillRimPath = `M ${ridgePoints.join(" L ")}`;
  const lowerSlopePath = `M 0 250 L ${slopePoints.join(" L ")} L 1440 250 Z`;

  return (
    <div
      ref={containerRef}
      title="Klik padang sabana untuk melihat rusa, rubah, dan kelinci bergerak melintasi perbukitan"
      className="relative -mb-px h-[200px] w-full cursor-pointer overflow-hidden bg-[#f6efe4] select-none sm:h-[250px]"
    >
      {/* Lapisan Pegunungan, Bukit Sabana, Pohon Akasia, Lapisan Tanah & Bebatuan */}
      <svg
        viewBox="0 0 1440 250"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="farMountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ebe1cf" />
            <stop offset="100%" stopColor="#dfd3bc" />
          </linearGradient>
          <linearGradient id="savannaHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d9d3bc" />
            <stop offset="55%" stopColor="#c7c0a4" />
            <stop offset="100%" stopColor="#b8ad8d" />
          </linearGradient>
          <linearGradient id="soilStrataGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d0c3a5" />
            <stop offset="38%" stopColor="#bda883" />
            <stop offset="72%" stopColor="#a78d67" />
            <stop offset="100%" stopColor="#ede7d8" />
          </linearGradient>
          <linearGradient id="meadowForegroundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2dac6" />
            <stop offset="45%" stopColor="#ede7d8" />
            <stop offset="100%" stopColor="#ede7d8" />
          </linearGradient>
        </defs>

        {/* Pegunungan Jauh Berkabut Hangat */}
        <path
          d="M 0 124 L 140 94 L 270 112 L 430 78 L 590 104 L 770 68 L 940 96 L 1120 62 L 1280 92 L 1440 72 L 1440 250 L 0 250 Z"
          fill="url(#farMountainGrad)"
        />

        {/* Punggung Bukit Menengah */}
        <path
          d="M 0 136 C 210 100, 440 122, 690 92 C 960 62, 1210 108, 1440 84 L 1440 250 L 0 250 Z"
          fill="#e1d6c0"
        />

        {/* Siluet Pohon Akasia Sabana */}
        <g fill="#bfb498" opacity="0.9">
          {/* Akasia Kanan */}
          <path d="M 1086 106 L 1086 80 M 1086 88 L 1072 78 M 1086 86 L 1101 77" stroke="#9e9175" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="1086" cy="74" rx="28" ry="7.5" fill="#b4aa8c" />
          <ellipse cx="1074" cy="76" rx="14" ry="4.5" fill="#c2b89b" />
          <path d="M 1134 110 L 1134 92 M 1134 97 L 1126 91" stroke="#9e9175" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="1134" cy="88" rx="16" ry="5" fill="#b4aa8c" />
          {/* Akasia Kiri */}
          <path d="M 248 118 L 248 97 M 248 104 L 238 97 M 248 103 L 259 96" stroke="#a69a7f" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="248" cy="93" rx="20" ry="5.5" fill="#b9af93" />
        </g>

        {/* Bukit Sabana Utama Tempat Rusa Berjalan */}
        <path d={midHillPath} fill="url(#savannaHillGrad)" />
        {/* Garis Sorotan Cahaya Matahari di Punggung Bukit */}
        <path d={midHillRimPath} fill="none" stroke="#ece6d4" strokeWidth="2.2" opacity="0.7" />

        {/* Lapisan Tanah & Lereng Sabana Bawah Tempat Rubah & Kelinci */}
        <path d={lowerSlopePath} fill="url(#soilStrataGrad)" />

        {/* Tekstur Strata Tanah Liat & Jalur Tanah Berbatu Halus */}
        <path
          d="M 0 198 C 220 186, 480 206, 760 194 C 1020 182, 1240 202, 1440 192 L 1440 220 L 0 220 Z"
          fill="#9f845e"
          opacity="0.32"
        />
        <path
          d="M 120 202 C 300 196, 460 208, 660 202 C 880 196, 1140 208, 1340 199"
          fill="none"
          stroke="#8a6f4c"
          strokeWidth="1.6"
          strokeDasharray="18 14 7 12"
          opacity="0.35"
        />

        {/* Bebatuan Sabana Realistis (Dengan Sisi Terkena Cahaya & Bayangan) */}
        <g>
          {/* Batu Kiri */}
          <ellipse cx="188" cy="203" rx="22" ry="6" fill="#7c684b" opacity="0.28" />
          <path d="M 168 202 L 175 189 L 192 186 L 206 194 L 209 202 Z" fill="#9c9382" />
          <path d="M 175 189 L 192 186 L 196 193 L 179 194 Z" fill="#c7bfb0" />
          <path d="M 212 203 L 217 196 L 226 197 L 229 203 Z" fill="#8d8474" />

          {/* Batu Kanan */}
          <ellipse cx="1210" cy="197" rx="28" ry="7" fill="#7c684b" opacity="0.26" />
          <path d="M 1184 196 L 1194 181 L 1216 178 L 1232 186 L 1236 196 Z" fill="#968d7d" />
          <path d="M 1194 181 L 1216 178 L 1221 186 L 1199 187 Z" fill="#c2baab" />
          <path d="M 1238 197 L 1244 189 L 1254 191 L 1257 197 Z" fill="#898070" />

          {/* Kerikil Kecil Tersebar di Tanah */}
          <circle cx="382" cy="198" r="2.2" fill="#8d7a60" opacity="0.6" />
          <circle cx="390" cy="201" r="1.5" fill="#a8977e" opacity="0.65" />
          <circle cx="678" cy="195" r="2.4" fill="#8d7a60" opacity="0.55" />
          <circle cx="688" cy="198" r="1.4" fill="#b3a48d" opacity="0.6" />
          <circle cx="945" cy="199" r="2.1" fill="#8d7a60" opacity="0.55" />
          <circle cx="954" cy="196" r="1.6" fill="#a8977e" opacity="0.6" />
        </g>
      </svg>

      {/* Bayangan Kontak Rusa Timor */}
      <div
        ref={(el) => {
          deerDomRef.current.shadow = el;
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[26px] h-[5px] w-[52px] rounded-full bg-[#5b523e]/30 will-change-transform"
      />

      {/* 1. RUSA TIMOR REALISTIS 4-KAKI 2-SENDI */}
      <div
        ref={(el) => {
          deerDomRef.current.root = el;
        }}
        data-land-deer="timor-deer"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[44px] -mt-[62px] h-[64px] w-[88px] will-change-transform"
      >
        <svg viewBox="-40 -34 84 70" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="deerCoat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#855838" />
              <stop offset="65%" stopColor="#603e25" />
              <stop offset="100%" stopColor="#432a18" />
            </linearGradient>
          </defs>

          <path
            ref={(el) => {
              deerDomRef.current.hrLeg = el;
            }}
            d="M -14 1 L -16 16 L -14 33"
            fill="none"
            stroke="#3f2818"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={(el) => {
              deerDomRef.current.frLeg = el;
            }}
            d="M 19 2 L 19 17 L 19 33"
            fill="none"
            stroke="#3f2818"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => {
              deerDomRef.current.tail = el;
            }}
            d="M -22 -6 C -27 -5, -30 -1, -28 3 C -25 2, -23 0, -21 -2 Z"
            fill="#5e3d25"
            stroke="#e8dcc8"
            strokeWidth="0.6"
          />

          <g
            ref={(el) => {
              deerDomRef.current.torso = el;
            }}
          >
            <path
              d="M -22 -5 C -20 -11, -10 -12, 2 -11 C 11 -10, 18 -11, 22 -6 C 24 -1, 21 5, 14 6 C 4 8, -10 7, -18 5 C -23 3, -24 -1, -22 -5 Z"
              fill="url(#deerCoat)"
            />
            <path
              d="M -14 4.5 C -4 6.8, 8 6.5, 17 4.2 C 9 4.5, -4 4.8, -14 4.5 Z"
              fill="#dfcfb4"
              fillOpacity="0.88"
            />
          </g>

          <path
            ref={(el) => {
              deerDomRef.current.hlLeg = el;
            }}
            d="M -18 1 L -20 16 L -18 33"
            fill="none"
            stroke="#5a3922"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={(el) => {
              deerDomRef.current.flLeg = el;
            }}
            d="M 15 2 L 15 17 L 15 33"
            fill="none"
            stroke="#634027"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g
            ref={(el) => {
              deerDomRef.current.neck = el;
            }}
          >
            <path
              d="M 14 -6 C 17 -12, 20 -18, 22 -22 L 28 -20 C 26 -14, 24 -8, 21 -3 Z"
              fill="url(#deerCoat)"
            />
            <path d="M 22 -22 L 19 -28 L 24 -24 Z" fill="#5e3d25" />
            <path
              d="M 24 -23 C 22 -29, 24 -34, 28 -36 M 24 -29 L 28 -31 M 26 -24 C 28 -29, 31 -32, 34 -33"
              fill="none"
              stroke="#453020"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M 21 -22 C 23 -25, 28 -25, 32 -22 L 36 -19.5 C 36.2 -18, 34.8 -17, 32.5 -17.2 L 26 -18.5 Z"
              fill="#6a452b"
            />
            <circle cx="35.4" cy="-19.2" r="0.9" fill="#231a14" />
            <circle cx="28.2" cy="-21.4" r="0.95" fill="#231a14" />
          </g>
        </svg>
      </div>

      {/* Bayangan Kontak Rubah Sabana */}
      <div
        ref={(el) => {
          foxDomRef.current.shadow = el;
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[20px] h-[4px] w-[40px] rounded-full bg-[#5b4d37]/30 will-change-transform"
      />

      {/* 2. RUBAH SABANA REALISTIS 4-KAKI & EKOR LEBAT */}
      <div
        ref={(el) => {
          foxDomRef.current.root = el;
        }}
        data-land-fox="savanna-fox"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[34px] -mt-[40px] h-[42px] w-[68px] will-change-transform"
      >
        <svg viewBox="-40 -22 74 44" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="foxCoat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c7592c" />
              <stop offset="68%" stopColor="#a4411d" />
              <stop offset="100%" stopColor="#7a2f15" />
            </linearGradient>
          </defs>

          {/* Kaki Jauh (Cokelat Gelap / Kaus Kaki Hitam Khas Rubah) */}
          <path
            ref={(el) => {
              foxDomRef.current.hrLeg = el;
            }}
            d="M -9.5 1 L -11 10 L -9.5 19"
            fill="none"
            stroke="#3a2319"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={(el) => {
              foxDomRef.current.frLeg = el;
            }}
            d="M 14.5 2 L 14.5 10.5 L 14.5 19"
            fill="none"
            stroke="#3a2319"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Ekor Lebat Bercorak Putih di Ujung */}
          <g
            ref={(el) => {
              foxDomRef.current.tail = el;
            }}
          >
            <path
              d="M -15 -2 C -23 -7, -33 -4, -37 3 C -32 8, -22 6, -14 2 Z"
              fill="url(#foxCoat)"
            />
            <path
              d="M -31 -1 C -35 0, -37 2, -37 3 C -34 6, -30 5.5, -28 3.5 Z"
              fill="#f3ead9"
            />
          </g>

          {/* Tubuh Ramping Rubah */}
          <path
            d="M -16 -3 C -13 -8, -4 -9, 6 -8 C 12 -7, 16 -5, 17 -1 C 17 3, 13 5, 7 5 C -2 6, -11 5, -15 3 C -17 1, -18 -1, -16 -3 Z"
            fill="url(#foxCoat)"
          />
          {/* Dada & Perut Krem */}
          <path
            d="M -8 3.8 C 0 5.4, 9 5, 15.5 2 C 9 3.2, -1 3.6, -8 3.8 Z"
            fill="#f2e5d0"
            fillOpacity="0.92"
          />

          {/* Kaki Dekat */}
          <path
            ref={(el) => {
              foxDomRef.current.hlLeg = el;
            }}
            d="M -13 1 L -14.5 10 L -13 19"
            fill="none"
            stroke="#592c1a"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={(el) => {
              foxDomRef.current.flLeg = el;
            }}
            d="M 11 2 L 11 10.5 L 11 19"
            fill="none"
            stroke="#592c1a"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Kepala Runcing & Telinga Tegak Rubah */}
          <g
            ref={(el) => {
              foxDomRef.current.head = el;
            }}
          >
            {/* Telinga Belakang & Depan Ujung Gelap */}
            <path d="M 15 -7 L 13.5 -14.5 L 18.5 -9.5 Z" fill="#462519" />
            <path d="M 17 -7.5 L 17 -15.5 L 21.5 -9.5 Z" fill="#b84d25" />
            <path d="M 17 -15.5 L 18.8 -12.8 L 16.5 -12.6 Z" fill="#2c1912" />
            {/* Moncong Runcing */}
            <path
              d="M 12 -6 C 15 -10, 21 -10, 24.5 -7.5 L 30.5 -5 C 30.5 -3.6, 29 -2.8, 26.5 -2.8 L 19 -2.5 L 13 -1 Z"
              fill="url(#foxCoat)"
            />
            {/* Pipi Putih */}
            <path d="M 18 -3.5 C 21 -2.5, 25 -2.8, 27.5 -3.8 C 24 -4.5, 20.5 -4.6, 18 -3.5 Z" fill="#f3ead9" />
            {/* Hidung & Mata */}
            <circle cx="30.2" cy="-4.6" r="0.95" fill="#1d1410" />
            <circle cx="22.4" cy="-6.8" r="0.95" fill="#1d1410" />
          </g>
        </svg>
      </div>

      {/* Bayangan Kontak Kelinci Liar */}
      <div
        ref={(el) => {
          rabbitDomRef.current.shadow = el;
        }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[12px] h-[4px] w-[24px] rounded-full bg-[#5b4d37]/28 will-change-transform"
      />

      {/* 3. KELINCI LIAR MELOMPAT PARABOLIK */}
      <div
        ref={(el) => {
          rabbitDomRef.current.root = el;
        }}
        data-land-rabbit="wild-rabbit"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -ml-[20px] -mt-[26px] h-[28px] w-[40px] will-change-transform"
      >
        <svg viewBox="-22 -20 44 32" className="h-full w-full overflow-visible">
          <g
            ref={(el) => {
              rabbitDomRef.current.body = el;
            }}
          >
            {/* Ekor Bulat Putih */}
            <circle cx="-11" cy="-2" r="3" fill="#f5efe2" />
            {/* Kaki Belakang Kuat */}
            <path
              ref={(el) => {
                rabbitDomRef.current.hindLeg = el;
              }}
              d="M -6 0 C -11 2, -10 8, -3 9"
              fill="none"
              stroke="#7e6c59"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Badan Bulat Kelinci */}
            <path
              d="M -11 -1 C -10 -7, -2 -9, 5 -7 C 9 -6, 11 -3, 11 1 C 10 5, 3 6, -4 5 C -9 4, -12 2, -11 -1 Z"
              fill="#9c8974"
            />
            <path d="M -5 3.5 C 0 5, 5 4.8, 9 2.8 C 4 3.5, -1 3.8, -5 3.5 Z" fill="#ebe3d5" />
            {/* Kaki Depan */}
            <path
              ref={(el) => {
                rabbitDomRef.current.frontLeg = el;
              }}
              d="M 7 1 C 8 5, 9 8, 11 9"
              fill="none"
              stroke="#857360"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            {/* Kepala */}
            <ellipse cx="10.5" cy="-5.5" rx="4.8" ry="3.8" fill="#a5927c" />
            {/* Telinga Panjang Bergerak */}
            <g
              ref={(el) => {
                rabbitDomRef.current.ears = el;
              }}
            >
              <ellipse cx="7.5" cy="-12.5" rx="1.6" ry="5.5" transform="rotate(-16 7.5 -12.5)" fill="#8e7b66" />
              <ellipse cx="9.8" cy="-12.5" rx="1.7" ry="5.8" transform="rotate(-5 9.8 -12.5)" fill="#a5927c" />
              <ellipse cx="9.8" cy="-12.5" rx="0.8" ry="3.8" transform="rotate(-5 9.8 -12.5)" fill="#d6b3a3" />
            </g>
            {/* Mata & Hidung */}
            <circle cx="12.2" cy="-6.2" r="0.85" fill="#231a14" />
            <circle cx="15" cy="-5.2" r="0.65" fill="#d19b92" />
          </g>
        </svg>
      </div>

      {/* 4A. KUPU-KUPU SABANA 3D */}
      {[
        { color: "#c96832", accent: "#f2b857" },
        { color: "#b0562c", accent: "#e8d29e" },
      ].map((palette, i) => (
        <div
          key={i}
          ref={(el) => {
            butterfliesRef.current[i].root = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[20px] w-[22px] opacity-0 will-change-transform"
        >
          <svg viewBox="-12 -12 24 24" className="h-full w-full overflow-visible">
            <path
              ref={(el) => {
                butterfliesRef.current[i].hindWing = el;
              }}
              d="M 0 0 C -5 -3, -9 2, -5 6 C -2 7, 1 4, 0 0 Z"
              fill={palette.accent}
              stroke="#3b2619"
              strokeWidth="0.6"
            />
            <path
              ref={(el) => {
                butterfliesRef.current[i].foreWing = el;
              }}
              d="M 0 0 C -3 -9, 6 -10, 8 -3 C 7 1, 2 2, 0 0 Z"
              fill={palette.color}
              stroke="#3b2619"
              strokeWidth="0.6"
            />
            <ellipse cx="0" cy="0" rx="3.2" ry="0.9" fill="#231a14" />
          </svg>
        </div>
      ))}

      {/* 4B. CAPUNG PADANG RUMPUT (HOVER & MELESAT) */}
      <div
        ref={(el) => {
          dragonflyRef.current.root = el;
        }}
        data-land-dragonfly="meadow-dragonfly"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[16px] w-[26px] opacity-0 will-change-transform"
      >
        <svg viewBox="-14 -10 28 20" className="h-full w-full overflow-visible">
          <path
            ref={(el) => {
              dragonflyRef.current.upperWing = el;
            }}
            d="M 1 0 C -2 -8, 6 -10, 9 -4 C 7 -1, 4 0, 1 0 Z"
            fill="#a7d7d4"
            fillOpacity="0.65"
            stroke="#3f6e6b"
            strokeWidth="0.45"
          />
          <path
            ref={(el) => {
              dragonflyRef.current.lowerWing = el;
            }}
            d="M -1 0 C -5 -7, 1 -8, 4 -3 C 3 0, 1 0, -1 0 Z"
            fill="#cbe8e5"
            fillOpacity="0.55"
            stroke="#3f6e6b"
            strokeWidth="0.4"
          />
          {/* Ekor panjang ramping & toraks capung */}
          <path d="M -12 0.8 L 3 0" stroke="#2d5f5d" strokeWidth="1.2" strokeLinecap="round" />
          <ellipse cx="4.5" cy="0" rx="2.6" ry="1.3" fill="#244f4d" />
          <circle cx="7.4" cy="-0.2" r="1.25" fill="#1c3c3a" />
        </svg>
      </div>

      {/* Daun Sabana & Serbuk Cahaya Melayang Pelan */}
      <div
        aria-hidden="true"
        data-land-detail="drifting-leaves"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {[
          { left: "6%", top: "24%", duration: "15s", delay: "0s", kind: "leaf", color: "#768a52" },
          { left: "28%", top: "18%", duration: "13s", delay: "-4.5s", kind: "pollen", color: "#e9ca7a" },
          { left: "48%", top: "30%", duration: "16s", delay: "-8s", kind: "leaf", color: "#c2864b" },
          { left: "68%", top: "20%", duration: "14s", delay: "-2.2s", kind: "pollen", color: "#f2dfaa" },
          { left: "82%", top: "28%", duration: "17s", delay: "-10s", kind: "leaf", color: "#6c7f4d" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="anim-leaf-drift absolute"
            style={
              {
                left: item.left,
                top: item.top,
                "--leaf-duration": item.duration,
                animationDelay: item.delay,
              } as CSSProperties
            }
          >
            {item.kind === "leaf" ? (
              <svg width="14" height="10" viewBox="0 0 14 10" className="overflow-visible">
                <path
                  d="M 1 6 C 4 1, 10 1, 13 4 C 10 8, 4 9, 1 6 Z"
                  fill={item.color}
                  fillOpacity="0.82"
                />
                <path d="M 1.5 6 L 11.5 4.2" stroke="#4d5a34" strokeWidth="0.5" opacity="0.55" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" className="overflow-visible">
                <circle cx="5" cy="5" r="1.8" fill={item.color} opacity="0.85" />
                <path
                  d="M 5 5 L 5 1 M 5 2 L 3 0.5 M 5 2 L 7 0.5"
                  stroke="#fff7e2"
                  strokeWidth="0.55"
                  opacity="0.7"
                />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Lapisan Rumput Sabana Depan Menyambung Mulus ke Alam Darat (#ede7d8) */}
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[52px] w-full sm:h-[68px]"
      >
        <path
          d="M 0 26 C 280 8, 560 40, 880 20 C 1140 6, 1300 30, 1440 18 L 1440 68 L 0 68 Z"
          fill="url(#meadowForegroundGrad)"
        />
      </svg>

      {/* Rumpun Rumput Alang-Alang & Bunga Liar Bergoyang Lembut */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-1 left-0 right-0 flex justify-around px-4 opacity-85">
        {[
          { h: 24, d: "4.8s", delay: "0s", stroke: "#5c714a", flower: "#d89a45" },
          { h: 30, d: "5.6s", delay: "-1.2s", stroke: "#6c8052", flower: null },
          { h: 21, d: "4.4s", delay: "-2.1s", stroke: "#556a44", flower: "#e3c57a" },
          { h: 28, d: "6.0s", delay: "-0.7s", stroke: "#7a8858", flower: null },
          { h: 25, d: "5.1s", delay: "-1.9s", stroke: "#5c714a", flower: "#c96f44" },
          { h: 22, d: "4.6s", delay: "-2.8s", stroke: "#697d50", flower: null },
          { h: 27, d: "5.4s", delay: "-1.5s", stroke: "#586d47", flower: "#d89a45" },
        ].map((g, idx) => (
          <svg
            key={idx}
            width="28"
            height={g.h}
            viewBox="0 0 28 30"
            className="anim-grass-sway overflow-visible"
            style={{ "--grass-duration": g.d, animationDelay: g.delay } as CSSProperties}
          >
            <path
              d="M 14 30 Q 10 15, 5 4 M 14 30 Q 15 14, 18 2 M 14 30 Q 19 18, 24 9 M 14 30 Q 8 20, 2 13"
              fill="none"
              stroke={g.stroke}
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            {g.flower && (
              <>
                <circle cx="18" cy="2.5" r="2.1" fill={g.flower} />
                <circle cx="18" cy="2.5" r="0.8" fill="#fff7e2" />
              </>
            )}
          </svg>
        ))}
      </div>
    </div>
  );
}
