"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";

interface BirdDomRefs {
  root: HTMLDivElement | null;
  nearWing: SVGPathElement | null;
  farWing: SVGPathElement | null;
  tail: SVGGElement | null;
}

type BirdSpecies = "hawk" | "swallow";

interface FlockBirdState {
  id: string;
  species: BirdSpecies;
  mobileVisible: boolean;
  dir: 1 | -1;
  depth: number;
  baseYRatio: number;
  opacity: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  pitchDeg: number;
  wingPhase: number;
  flapFreq: number;
  mode: "flap" | "glide";
  modeTimer: number;
  glideBlend: number;
  thermalPhase: number;
  thermalSpeed: number;
  thermalAmp: number;
}

type BranchFlightStage = "perched" | "flying_out" | "offscreen_wait" | "returning";

interface BranchBirdState {
  stage: BranchFlightStage;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dir: 1 | -1;
  pitchDeg: number;
  wingPhase: number;
  flapFreq: number;
  glideBlend: number;
  brakeFlare: number;
  stageTime: number;
  opacity: number;
}

function clamp(val: number, min: number, max: number): number {
  return val < min ? min : val > max ? max : val;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Kurva sayap 2-sendi (bahu -> pergelangan carpal -> ujung bulu primer)
 * - Untuk Elang Bondol ("hawk"): sayap lebih lebar & mantap untuk soaring termal
 * - Untuk Walet ("swallow"): sayap sabit ramping & lincah
 */
function buildWingPath(
  sxL: number,
  syL: number,
  sxT: number,
  syT: number,
  alphaInner: number,
  alphaOuter: number,
  tuck: number,
  scale: number,
  species: BirdSpecies
): string {
  const isHawk = species === "hawk";
  const innerReachY = (isHawk ? 19.5 : 17.5) * scale;
  const wy = syL - alphaInner * innerReachY;
  const wx =
    sxL -
    (isHawk ? 1.5 : 2.4) * scale +
    (1 - Math.abs(alphaInner)) * 4.4 * scale -
    tuck * 4.0 * scale;

  const outerReachY = (isHawk ? 26.5 : 23.0) * scale * (1 - tuck * 0.32);
  const ty = wy - alphaOuter * outerReachY;
  const tx =
    wx -
    ((isHawk ? 29.5 : 26.0) - tuck * 7.0) * scale -
    Math.max(0, -alphaOuter) * 3.2 * scale;

  const cx1 = (sxL + wx) * 0.5 + 3.4 * scale;
  const cy1 = (syL + wy) * 0.5 - alphaInner * 2.5 * scale;

  const cx2 = wx - (isHawk ? 9.5 : 8.5) * scale + (1 - Math.abs(alphaOuter)) * 3.0 * scale;
  const cy2 = (wy + ty) * 0.5 - alphaOuter * 3.8 * scale;

  const surfaceOffset = (Math.tanh(alphaInner * 3.0) * (isHawk ? 4.2 : 2.8) + 0.8) * scale;
  const mx = (wx + sxT) * 0.5 - (isHawk ? 8.5 : 7.2) * scale;
  const my = (wy + syT) * 0.5 + surfaceOffset;

  const cx3 = (tx + mx) * 0.5 + 4.8 * scale;
  const cy3 = (ty + my) * 0.5 + surfaceOffset * 0.55;

  const cx4 = (mx + sxT) * 0.5 - 1.4 * scale;
  const cy4 = (my + syT) * 0.5 + 0.8 * scale;

  return (
    `M ${sxL.toFixed(1)} ${syL.toFixed(1)} ` +
    `Q ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${wx.toFixed(1)} ${wy.toFixed(1)} ` +
    `Q ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)} ` +
    `Q ${cx3.toFixed(1)} ${cy3.toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)} ` +
    `Q ${cx4.toFixed(1)} ${cy4.toFixed(1)}, ${sxT.toFixed(1)} ${syT.toFixed(1)} Z`
  );
}

function applyBirdPose(
  dom: BirdDomRefs,
  species: BirdSpecies,
  x: number,
  y: number,
  dir: 1 | -1,
  scale: number,
  pitchDeg: number,
  wingPhase: number,
  glideBlend: number,
  brakeFlare: number,
  opacity: number
) {
  if (!dom.root) return;

  const rawInner = Math.cos(wingPhase) - 0.16 * Math.sin(2 * wingPhase);
  const lagPhase = wingPhase - 0.82;
  const rawOuter = Math.cos(lagPhase) - 0.14 * Math.sin(2 * lagPhase);

  const upstrokeRate = Math.max(0, -Math.sin(wingPhase));
  const rawTuck = upstrokeRate * (species === "hawk" ? 0.28 : 0.36);

  const glideMicro = Math.sin(wingPhase * 0.25) * 0.045;
  const glideInner = (species === "hawk" ? 0.32 : 0.28) + glideMicro;
  const glideOuter = (species === "hawk" ? 0.14 : 0.06) + glideMicro * 0.7;

  const alphaInner = lerp(rawInner, glideInner, glideBlend);
  const alphaOuter = lerp(rawOuter, glideOuter, glideBlend);
  const tuck = lerp(rawTuck, 0.04, glideBlend) * (1 - brakeFlare * 0.8);

  const downstrokeLift = Math.sin(wingPhase) * (1 - glideBlend);
  const bodyBobY = -downstrokeLift * 2.2 * scale;
  const bodyPitchMicro = -downstrokeLift * 2.2;
  const totalPitch = clamp(pitchDeg + bodyPitchMicro, -32, 28);

  dom.root.style.opacity = opacity.toFixed(3);
  dom.root.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + bodyBobY).toFixed(1)}px, 0) scaleX(${dir}) rotate(${totalPitch.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

  if (dom.nearWing) {
    dom.nearWing.setAttribute(
      "d",
      buildWingPath(8, -2.4, -9, 1.8, alphaInner, alphaOuter, tuck, 1.0, species)
    );
  }

  if (dom.farWing) {
    const farInner = clamp(alphaInner * 0.92 + 0.14, -1.0, 1.12);
    const farOuter = clamp(alphaOuter * 0.88 + 0.1, -1.0, 1.08);
    dom.farWing.setAttribute(
      "d",
      buildWingPath(11, -4.4, -5.5, -1.2, farInner, farOuter, tuck * 0.9, 0.84, species)
    );
  }

  if (dom.tail) {
    const tailAngle = clamp(
      -totalPitch * 0.28 - downstrokeLift * 5.0 + brakeFlare * 22,
      -16,
      28
    );
    const tailSpread = 1 + brakeFlare * 0.48 + (1 - glideBlend) * 0.08;
    dom.tail.setAttribute(
      "transform",
      `translate(-19, 1.8) rotate(${tailAngle.toFixed(1)}) scale(1, ${tailSpread.toFixed(2)}) translate(19, -1.8)`
    );
  }
}

/**
 * Siluet Elang Bondol (Brahminy Kite) & Walet Senja Profil Samping 3/4
 */
const ArticulatedSkyBirdSvg = memo(function ArticulatedSkyBirdSvg({
  uid,
  species,
  onRegister,
}: {
  uid: string;
  species: BirdSpecies;
  onRegister: (uid: string, refs: BirdDomRefs) => void;
}) {
  const localRefs = useRef<BirdDomRefs>({
    root: null,
    nearWing: null,
    farWing: null,
    tail: null,
  });

  const register = useCallback(() => {
    onRegister(uid, localRefs.current);
  }, [onRegister, uid]);

  const isHawk = species === "hawk";

  return (
    <div
      ref={(el) => {
        localRefs.current.root = el;
        register();
      }}
      data-sky-bird={uid}
      className={`absolute top-0 left-0 opacity-0 pointer-events-none select-none will-change-transform ${
        isHawk
          ? "w-[118px] h-[88px] -ml-[59px] -mt-[44px]"
          : "w-[88px] h-[66px] -ml-[44px] -mt-[33px]"
      }`}
    >
      <svg
        viewBox="-64 -48 128 96"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`wingFar-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isHawk ? "#7b3921" : "#4a382e"} />
            <stop offset="65%" stopColor={isHawk ? "#4b2215" : "#2f231c"} />
            <stop offset="100%" stopColor="#1d140f" />
          </linearGradient>
          <linearGradient id={`wingNear-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor={isHawk ? "#9a4526" : "#3c2d25"} />
            <stop offset="55%" stopColor={isHawk ? "#5c2716" : "#271d18"} />
            <stop offset="100%" stopColor="#1b120d" />
          </linearGradient>
          <linearGradient id={`bodyGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isHawk ? "#8c3d22" : "#3a2b23"} />
            <stop offset="58%" stopColor={isHawk ? "#562516" : "#251b16"} />
            <stop offset="100%" stopColor="#1a120e" />
          </linearGradient>
        </defs>

        {/* Sayap Belakang */}
        <path
          ref={(el) => {
            localRefs.current.farWing = el;
            register();
          }}
          d={buildWingPath(11, -4.4, -5.5, -1.2, 0.35, 0.14, 0.04, 0.84, species)}
          fill={`url(#wingFar-${uid})`}
          stroke="#7a5e4d"
          strokeWidth="0.55"
          strokeOpacity="0.45"
          strokeLinejoin="round"
        />

        {/* Ekor: Elang (ekor kipas lebar khas raptor) vs Walet (ekor gunting bercabang) */}
        <g
          ref={(el) => {
            localRefs.current.tail = el;
            register();
          }}
        >
          {isHawk ? (
            <path
              d="M -18 -0.6 L -44 -6.8 C -46 -1.2, -46 4.8, -43 9.2 L -18 4.2 Z"
              fill={`url(#bodyGrad-${uid})`}
              stroke="#7a5e4d"
              strokeWidth="0.55"
              strokeOpacity="0.5"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M -18 0.2 L -48 -5.0 L -31 1.8 L -47 8.8 L -18 3.6 Z"
              fill={`url(#bodyGrad-${uid})`}
              stroke="#7a5e4d"
              strokeWidth="0.55"
              strokeOpacity="0.5"
              strokeLinejoin="round"
            />
          )}
        </g>

        {/* Badan, Kepala & Paruh */}
        <g>
          <path
            d="M -21 0.5 C -10 -3.2, 4 -4.5, 16 -3.8 C 20 -5.6, 25.5 -5.8, 28 -2.8 C 28.5 -0.8, 26.8 1.6, 23 2.8 C 15 5.8, 2 6.6, -11 4.8 C -16 4.1, -19.5 3.6, -21 2.8 Z"
            fill={`url(#bodyGrad-${uid})`}
            stroke="#664b3b"
            strokeWidth="0.55"
            strokeOpacity="0.55"
          />

          {isHawk ? (
            <>
              {/* Kepala & Dada Putih Krem Khas Elang Bondol Nusantara */}
              <path
                d="M 10 -3.6 C 17 -4.6, 24.5 -5.6, 28 -2.8 C 28.5 -0.6, 26.5 1.8, 22.8 3.0 C 17.5 4.6, 12 4.9, 7 4.4 C 11 1.6, 12 -1.2, 10 -3.6 Z"
                fill="#faf2e6"
              />
              {/* Paruh Melengkung Tajam Elang */}
              <path
                d="M 27.2 -3.4 C 31.5 -3.4, 34.5 -1.8, 34.8 0.4 C 32.8 -0.6, 30.2 -0.6, 27.4 -0.4 Z"
                fill="#c28e3a"
              />
              <circle cx="24.2" cy="-2.6" r="1.05" fill="#231a14" />
            </>
          ) : (
            <>
              {/* Dada Krem Hangat Walet */}
              <path
                d="M -8 4.4 C 4 6.1, 16 5.3, 24.2 2.1 C 16.8 3.8, 5 4.2, -8 4.4 Z"
                fill="#f6ece0"
                fillOpacity="0.9"
              />
              <path d="M 27.2 -3.3 L 34.0 -1.7 L 27.4 -0.4 Z" fill="#4f3d32" />
              <circle cx="23.8" cy="-2.7" r="1.05" fill="#fbf4ea" />
            </>
          )}
        </g>

        {/* Sayap Depan */}
        <path
          ref={(el) => {
            localRefs.current.nearWing = el;
            register();
          }}
          d={buildWingPath(8, -2.4, -9, 1.8, 0.28, 0.06, 0.04, 1.0, species)}
          fill={`url(#wingNear-${uid})`}
          stroke="#966e56"
          strokeWidth="0.65"
          strokeOpacity="0.65"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
});

/**
 * Burung Bertengger di Ranting Aras Pesisir (Klik untuk Lepas Landas)
 */
function PerchedCedarBird({
  visible,
  onTakeoff,
  anchorRef,
}: {
  visible: boolean;
  onTakeoff: () => void;
  anchorRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={anchorRef}
      onClick={visible ? onTakeoff : undefined}
      title={visible ? "Klik untuk menerbangkan burung dari ranting" : undefined}
      className={`absolute top-[24.5%] right-[46%] w-[14%] aspect-[46/40] transition-opacity duration-200 ${
        visible
          ? "opacity-100 cursor-pointer pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="anim-perched-breathe h-full w-full">
        <svg viewBox="0 0 46 40" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="perchedWarmGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#8c3d22" />
              <stop offset="55%" stopColor="#522415" />
              <stop offset="100%" stopColor="#26150e" />
            </linearGradient>
          </defs>

          <g className="anim-perched-tail">
            <path
              d="M 24 25 L 38 38 L 31 35 L 34 40 L 22 28 Z"
              fill="url(#perchedWarmGrad)"
              stroke="#7a5643"
              strokeWidth="0.55"
              strokeOpacity="0.6"
            />
          </g>

          <path
            d="M 16 28 L 15 32.5 M 19 28 L 18 32.5"
            stroke="#4d3b30"
            strokeWidth="1"
            strokeLinecap="round"
          />

          <path
            d="M 15 14 C 20 13, 25 16, 27 21 C 29 25, 27 29, 24 32 C 21 31, 18 28, 16 23 C 14 19, 14 16, 15 14 Z"
            fill="url(#perchedWarmGrad)"
            stroke="#7a5643"
            strokeWidth="0.6"
            strokeOpacity="0.65"
          />

          <path
            d="M 16 16 C 18 16, 27 21, 30 28 C 27 28.5, 22 27, 18 22 Z"
            fill="#3a1b11"
            stroke="#966e56"
            strokeWidth="0.55"
            strokeOpacity="0.6"
          />

          <g className="anim-perched-head">
            <path
              d="M 9 15 C 8 11, 11 8, 15 8 C 18 8, 20 10, 19 14 C 16 13, 12 13, 9 15 Z"
              fill="#faf2e6"
              stroke="#8c6d58"
              strokeWidth="0.5"
              strokeOpacity="0.7"
            />
            <path d="M 3.6 14 L 9 12.2 L 9 15.8 Z" fill="#c28e3a" />
            <circle cx="12.2" cy="11.4" r="0.85" fill="#231a14" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Ranting Pohon Kayu Hangat di Pojok Kanan Atas
 */
function CedarCornerBranch({ children }: { children?: React.ReactNode }) {
  return (
    <div className="absolute top-16 right-0 pointer-events-none z-10 w-[160px] sm:w-[300px] aspect-[360/240] overflow-visible opacity-90">
      <div className="anim-branch-sway relative h-full w-full">
        <svg viewBox="0 0 360 240" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="cedarBark" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5c4534" />
              <stop offset="60%" stopColor="#3e2f23" />
              <stop offset="100%" stopColor="#261d16" />
            </linearGradient>

            <linearGradient id="cedarLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f7245" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#355331" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#233920" />
            </linearGradient>
          </defs>

          <path
            d="M 360 0 C 310 15, 250 42, 205 82 C 160 122, 135 152, 105 180"
            stroke="url(#cedarBark)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 205 82 C 170 92, 135 100, 85 106 C 132 107, 168 98, 198 87 Z"
            fill="url(#cedarBark)"
            stroke="#6e5440"
            strokeWidth="0.5"
            strokeOpacity="0.45"
          />
          <path
            d="M 270 28 C 235 22, 205 18, 165 14"
            stroke="url(#cedarBark)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 145 140 C 115 150, 75 160, 40 148"
            stroke="url(#cedarBark)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          <g>
            <path d="M 170 14 C 160 7, 146 8, 138 16 C 148 19, 163 18, 170 14 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.5" strokeOpacity="0.5" />
            <path d="M 218 22 C 213 12, 202 10, 196 17 C 204 21, 213 22, 218 22 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.5" strokeOpacity="0.45" />
            <path d="M 85 106 C 75 100, 64 104, 58 113 C 69 115, 80 111, 85 106 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.6" strokeOpacity="0.55" />
            <path d="M 142 96 C 137 87, 127 86, 122 93 C 130 96, 138 97, 142 96 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.5" strokeOpacity="0.45" />
            <path d="M 120 172 C 111 168, 100 173, 96 183 C 107 183, 116 178, 120 172 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.5" strokeOpacity="0.5" />
            <path d="M 50 142 C 39 138, 28 145, 25 155 C 36 155, 46 150, 50 142 Z" fill="url(#cedarLeaf)" stroke="#355331" strokeWidth="0.5" strokeOpacity="0.5" />
          </g>
        </svg>

        {children}
      </div>
    </div>
  );
}

const FLOCK_PRESETS: Array<{
  id: string;
  species: BirdSpecies;
  mobileVisible: boolean;
  dir: 1 | -1;
  depth: number;
  baseYRatio: number;
  opacity: number;
  startXRatio: number;
  baseSpeed: number;
  flapFreq: number;
  thermalPhase: number;
  thermalSpeed: number;
  thermalAmp: number;
  initialMode: "flap" | "glide";
  initialTimer: number;
}> = [
  {
    // Elang Bondol Utama meluncur agung kiri -> kanan
    id: "hawk-lead",
    species: "hawk",
    mobileVisible: true,
    dir: 1,
    depth: 0.94,
    baseYRatio: 0.19,
    opacity: 0.92,
    startXRatio: 0.22,
    baseSpeed: 74,
    flapFreq: 2.15,
    thermalPhase: 0.5,
    thermalSpeed: 0.34,
    thermalAmp: 16,
    initialMode: "glide",
    initialTimer: 1.8,
  },
  {
    // Elang Bondol Jauh kanan -> kiri
    id: "hawk-distant",
    species: "hawk",
    mobileVisible: false,
    dir: -1,
    depth: 0.56,
    baseYRatio: 0.22,
    opacity: 0.55,
    startXRatio: 0.68,
    baseSpeed: 52,
    flapFreq: 2.0,
    thermalPhase: 2.1,
    thermalSpeed: 0.28,
    thermalAmp: 14,
    initialMode: "glide",
    initialTimer: 2.1,
  },
  {
    // Walet Senja Lincah kanan -> kiri
    id: "swallow-mid",
    species: "swallow",
    mobileVisible: true,
    dir: -1,
    depth: 0.78,
    baseYRatio: 0.45,
    opacity: 0.78,
    startXRatio: 0.78,
    baseSpeed: 94,
    flapFreq: 3.6,
    thermalPhase: 3.4,
    thermalSpeed: 0.42,
    thermalAmp: 18,
    initialMode: "flap",
    initialTimer: 1.0,
  },
  {
    // Walet Pasangan kiri -> kanan
    id: "swallow-pair",
    species: "swallow",
    mobileVisible: false,
    dir: 1,
    depth: 0.64,
    baseYRatio: 0.16,
    opacity: 0.65,
    startXRatio: 0.06,
    baseSpeed: 86,
    flapFreq: 3.5,
    thermalPhase: 1.4,
    thermalSpeed: 0.38,
    thermalAmp: 14,
    initialMode: "flap",
    initialTimer: 0.9,
  },
];

export default function SkyWildlife() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const perchAnchorRef = useRef<HTMLDivElement | null>(null);
  const [isPerched, setIsPerched] = useState(true);

  const flockDomRefs = useRef<Array<BirdDomRefs | null>>(FLOCK_PRESETS.map(() => null));
  const branchDomRef = useRef<BirdDomRefs | null>(null);

  const registerBirdDom = useCallback((uid: string, refs: BirdDomRefs) => {
    if (uid === "branch") {
      branchDomRef.current = refs;
      return;
    }
    const idx = FLOCK_PRESETS.findIndex((p) => p.id === uid);
    if (idx !== -1) flockDomRefs.current[idx] = refs;
  }, []);

  const branchStateRef = useRef<BranchBirdState>({
    stage: "perched",
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dir: -1,
    pitchDeg: 0,
    wingPhase: 0,
    flapFreq: 4.4,
    glideBlend: 0,
    brakeFlare: 0,
    stageTime: 0,
    opacity: 0,
  });

  const getPerchCoords = useCallback(() => {
    const container = containerRef.current;
    const anchor = perchAnchorRef.current;
    if (!container || !anchor) return { x: 900, y: 120 };
    const cRect = container.getBoundingClientRect();
    const aRect = anchor.getBoundingClientRect();
    return {
      x: aRect.left - cRect.left + aRect.width * 0.48,
      y: aRect.top - cRect.top + aRect.height * 0.48,
    };
  }, []);

  const triggerTakeoff = useCallback(() => {
    const bs = branchStateRef.current;
    if (bs.stage !== "perched") return;

    const perch = getPerchCoords();
    bs.stage = "flying_out";
    bs.stageTime = 0;
    bs.x = perch.x;
    bs.y = perch.y;
    bs.vx = -65;
    bs.vy = 50;
    bs.dir = -1;
    bs.pitchDeg = 20;
    bs.wingPhase = 0.2;
    bs.flapFreq = 4.6;
    bs.glideBlend = 0;
    bs.brakeFlare = 0;
    bs.opacity = 1;
    setIsPerched(false);
  }, [getPerchCoords]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 560;
    let isMobile = width < 640;

    const flock: FlockBirdState[] = FLOCK_PRESETS.map((preset, idx) => ({
      id: preset.id,
      species: preset.species,
      mobileVisible: preset.mobileVisible,
      dir: preset.dir,
      depth: preset.depth,
      baseYRatio: preset.baseYRatio,
      opacity: preset.opacity,
      x: preset.startXRatio * width,
      y: preset.baseYRatio * height,
      vx: preset.dir * preset.baseSpeed,
      vy: 0,
      baseSpeed: preset.baseSpeed,
      pitchDeg: 0,
      wingPhase: idx * 1.5,
      flapFreq: preset.flapFreq,
      mode: preset.initialMode,
      modeTimer: preset.initialTimer,
      glideBlend: preset.initialMode === "glide" ? 1 : 0,
      thermalPhase: preset.thermalPhase,
      thermalSpeed: preset.thermalSpeed,
      thermalAmp: preset.thermalAmp,
    }));

    if (reducedMotion) {
      flock.forEach((b, i) => {
        const dom = flockDomRefs.current[i];
        if (!dom) return;
        const show = !isMobile || b.mobileVisible;
        applyBirdPose(
          dom,
          b.species,
          b.x,
          b.y,
          b.dir,
          b.depth * 0.88,
          -3,
          0.4,
          1,
          0,
          show ? b.opacity : 0
        );
      });
      return;
    }

    const onResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 560;
      isMobile = width < 640;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const onPointerDown = (e: PointerEvent) => {
      if (branchStateRef.current.stage !== "perched") return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest("a, button, input, textarea, [role='dialog']")) return;
      const anchor = perchAnchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      const pad = 16;
      if (
        e.clientX >= rect.left - pad &&
        e.clientX <= rect.right + pad &&
        e.clientY >= rect.top - pad &&
        e.clientY <= rect.bottom + pad
      ) {
        triggerTakeoff();
      }
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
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

      for (let i = 0; i < flock.length; i++) {
        const b = flock[i];
        const dom = flockDomRefs.current[i];
        if (!dom) continue;

        if (isMobile && !b.mobileVisible) {
          if (dom.root) dom.root.style.opacity = "0";
          continue;
        }

        b.thermalPhase += dt * b.thermalSpeed;
        const targetY =
          b.baseYRatio * height +
          Math.sin(b.thermalPhase) * b.thermalAmp +
          Math.cos(b.thermalPhase * 0.55) * (b.thermalAmp * 0.4);

        const yError = targetY - b.y;

        b.modeTimer -= dt;
        if (b.modeTimer <= 0) {
          if (b.mode === "flap") {
            if (yError > -14) {
              b.mode = "glide";
              b.modeTimer = (b.species === "hawk" ? 1.8 : 0.95) + Math.random() * 1.5;
            } else {
              b.modeTimer = 0.5 + Math.random() * 0.35;
            }
          } else {
            b.mode = "flap";
            b.modeTimer = (b.species === "hawk" ? 0.9 : 0.72) + Math.random() * 0.85;
          }
        }

        const targetGlide = b.mode === "glide" ? 1 : 0;
        b.glideBlend = lerp(b.glideBlend, targetGlide, Math.min(1, dt * 4.8));

        const diveBoost = clamp(b.vy * 0.2, -10, 14);
        const speedScale = isMobile ? 0.72 : 1.0;
        const desiredVx = b.dir * (b.baseSpeed * speedScale + diveBoost);
        b.vx = lerp(b.vx, desiredVx, Math.min(1, dt * 2.4));

        const flapLiftAccel = (1 - b.glideBlend) * -26;
        const glideGravity = b.glideBlend * 18;
        const desiredVy = clamp(
          yError * 0.95 + flapLiftAccel * 0.52 + glideGravity * 0.52,
          -40,
          40
        );
        b.vy = lerp(b.vy, desiredVy, Math.min(1, dt * 2.4));

        b.x += b.vx * dt;
        b.y += b.vy * dt;

        const climbBoost = b.vy < -6 ? 1.15 : 1.0;
        b.wingPhase += dt * Math.PI * 2 * b.flapFreq * climbBoost * (1 - b.glideBlend * 0.8);

        const targetPitch = clamp(
          (Math.atan2(b.vy, Math.max(24, Math.abs(b.vx))) * 180) / Math.PI,
          -18,
          18
        );
        b.pitchDeg = lerp(b.pitchDeg, targetPitch, Math.min(1, dt * 6.0));

        const margin = 110;
        if (b.dir === 1 && b.x > width + margin) {
          b.x = -margin;
          b.y = clamp(b.baseYRatio * height + (Math.random() - 0.5) * 24, 80, height * 0.55);
          b.vy = (Math.random() - 0.5) * 12;
        } else if (b.dir === -1 && b.x < -margin) {
          b.x = width + margin;
          b.y = clamp(b.baseYRatio * height + (Math.random() - 0.5) * 24, 80, height * 0.55);
          b.vy = (Math.random() - 0.5) * 12;
        }

        const edgeDist = Math.min(b.x + 50, width + 50 - b.x);
        const edgeFade = clamp(edgeDist / 90, 0, 1);

        applyBirdPose(
          dom,
          b.species,
          b.x,
          b.y,
          b.dir,
          b.depth * (isMobile ? 0.72 : 0.9),
          b.pitchDeg,
          b.wingPhase,
          b.glideBlend,
          0,
          b.opacity * edgeFade
        );
      }

      // Burung Dahan Interaktif
      const bs = branchStateRef.current;
      const bDom = branchDomRef.current;
      bs.stageTime += dt;

      if (bs.stage === "perched") {
        if (bDom?.root) bDom.root.style.opacity = "0";
        if (bs.stageTime >= 9.5) triggerTakeoff();
      } else if (bs.stage === "flying_out") {
        if (bs.stageTime < 0.55) {
          bs.vx = lerp(bs.vx, -(isMobile ? 115 : 155), Math.min(1, dt * 4.5));
          bs.vy = lerp(bs.vy, 36 - bs.stageTime * 105, Math.min(1, dt * 6));
          bs.flapFreq = 4.6;
          bs.glideBlend = lerp(bs.glideBlend, 0, Math.min(1, dt * 8));
        } else if (bs.stageTime < 2.2) {
          bs.vx = lerp(bs.vx, -(isMobile ? 110 : 148), Math.min(1, dt * 2.5));
          bs.vy = lerp(bs.vy, -16 + Math.sin((bs.stageTime - 0.55) * 2.0) * 22, Math.min(1, dt * 3));
          bs.flapFreq = 3.2;
          bs.glideBlend = lerp(bs.glideBlend, bs.stageTime > 1.1 ? 0.92 : 0, Math.min(1, dt * 4.5));
        } else {
          bs.vx = lerp(bs.vx, -(isMobile ? 112 : 145), Math.min(1, dt * 2.0));
          bs.vy = lerp(bs.vy, Math.cos(bs.stageTime * 1.9) * 20, Math.min(1, dt * 2.5));
          bs.flapFreq = 3.0;
          bs.glideBlend = lerp(bs.glideBlend, Math.sin(bs.stageTime * 2.1) > 0.1 ? 0.9 : 0, Math.min(1, dt * 4));
        }

        bs.x += bs.vx * dt;
        bs.y += bs.vy * dt;
        bs.wingPhase += dt * Math.PI * 2 * bs.flapFreq * (1 - bs.glideBlend * 0.8);

        const targetPitch = clamp((Math.atan2(bs.vy, Math.max(30, Math.abs(bs.vx))) * 180) / Math.PI, -22, 24);
        bs.pitchDeg = lerp(bs.pitchDeg, targetPitch, Math.min(1, dt * 7));

        const fadeIn = clamp(bs.stageTime / 0.14, 0, 1);
        const fadeOut = clamp((bs.x + 80) / 85, 0, 1);
        bs.opacity = 0.94 * fadeIn * fadeOut;

        if (bDom) {
          applyBirdPose(bDom, "hawk", bs.x, bs.y, -1, isMobile ? 0.62 : 0.78, bs.pitchDeg, bs.wingPhase, bs.glideBlend, 0, bs.opacity);
        }

        if (bs.x < -95 || bs.stageTime > 12) {
          bs.stage = "offscreen_wait";
          bs.stageTime = 0;
          if (bDom?.root) bDom.root.style.opacity = "0";
        }
      } else if (bs.stage === "offscreen_wait") {
        if (bDom?.root) bDom.root.style.opacity = "0";
        if (bs.stageTime >= 2.2) {
          const perch = getPerchCoords();
          bs.stage = "returning";
          bs.stageTime = 0;
          bs.x = -75;
          bs.y = clamp(perch.y + 46, 95, height * 0.45);
          bs.vx = isMobile ? 110 : 155;
          bs.vy = -8;
          bs.dir = 1;
          bs.pitchDeg = -4;
          bs.wingPhase = 0;
          bs.flapFreq = 3.2;
          bs.glideBlend = 0.78;
          bs.brakeFlare = 0;
          bs.opacity = 0;
        }
      } else if (bs.stage === "returning") {
        const perch = getPerchCoords();
        const dx = perch.x - bs.x;
        const dy = perch.y - bs.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 14 || bs.stageTime > 11) {
          bs.stage = "perched";
          bs.stageTime = 0;
          bs.brakeFlare = 0;
          if (bDom?.root) bDom.root.style.opacity = "0";
          setIsPerched(true);
        } else {
          const approachFactor = clamp(dist / 160, 0, 1);
          const inFlare = dist < 135;
          const desiredSpeed = inFlare ? Math.max(26, dist * 1.15) : isMobile ? 112 : 162;

          const aimX = dx;
          const aimY = dy + approachFactor * 24;
          const aimLen = Math.max(1, Math.hypot(aimX, aimY));

          bs.vx = lerp(bs.vx, (aimX / aimLen) * desiredSpeed, Math.min(1, dt * (inFlare ? 6.5 : 3.2)));
          bs.vy = lerp(bs.vy, (aimY / aimLen) * desiredSpeed, Math.min(1, dt * (inFlare ? 6.5 : 3.2)));
          bs.x += bs.vx * dt;
          bs.y += bs.vy * dt;

          bs.brakeFlare = lerp(bs.brakeFlare, inFlare ? clamp(1 - dist / 135, 0, 1) : 0, Math.min(1, dt * 6));
          bs.flapFreq = inFlare ? 4.8 : 3.0;
          const glideTarget = inFlare ? 0 : Math.sin(bs.stageTime * 2.2) > 0.05 ? 0.88 : 0;
          bs.glideBlend = lerp(bs.glideBlend, glideTarget, Math.min(1, dt * 5));
          bs.wingPhase += dt * Math.PI * 2 * bs.flapFreq * (1 - bs.glideBlend * 0.8);

          const flightPitch = (Math.atan2(bs.vy, Math.max(18, Math.abs(bs.vx))) * 180) / Math.PI;
          bs.pitchDeg = lerp(bs.pitchDeg, clamp(flightPitch - bs.brakeFlare * 22, -30, 18), Math.min(1, dt * 7.5));

          const enterFade = clamp((bs.x + 70) / 85, 0, 1);
          const settleFade = clamp(dist / 22, 0.25, 1);
          bs.opacity = 0.94 * enterFade * settleFade;

          if (bDom) {
            applyBirdPose(bDom, "hawk", bs.x, bs.y, 1, isMobile ? 0.62 : 0.78, bs.pitchDeg, bs.wingPhase, bs.glideBlend, bs.brakeFlare, bs.opacity);
          }
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [getPerchCoords, triggerTakeoff]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute top-0 left-0 right-0 z-0 h-[560px] overflow-hidden"
    >
      <CedarCornerBranch>
        <PerchedCedarBird
          visible={isPerched}
          onTakeoff={triggerTakeoff}
          anchorRef={perchAnchorRef}
        />
      </CedarCornerBranch>

      <ArticulatedSkyBirdSvg uid="branch" species="hawk" onRegister={registerBirdDom} />

      {FLOCK_PRESETS.map((preset) => (
        <ArticulatedSkyBirdSvg
          key={preset.id}
          uid={preset.id}
          species={preset.species}
          onRegister={registerBirdDom}
        />
      ))}
    </div>
  );
}
