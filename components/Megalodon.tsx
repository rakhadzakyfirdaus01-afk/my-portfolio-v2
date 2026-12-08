"use client";

import { useEffect, useRef } from "react";

const LOWERCASE_POOL = "abcdefghijklmnopqrstuvwxyz".split("");
const MAX_SNACKS = 9;
const MAX_EXITS = 10;
const MAX_CHOMPS = 4;
const MAX_WAKE = 8;

interface SnackLetter {
  active: boolean;
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  el: HTMLSpanElement | null;
}

interface ExitParticle {
  active: boolean;
  char: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  el: HTMLSpanElement | null;
}

interface ChompBurst {
  active: boolean;
  x: number;
  y: number;
  life: number;
  el: HTMLSpanElement | null;
}

interface WakeBubble {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  el: HTMLSpanElement | null;
}

interface DigestingItem {
  char: string;
  timer: number;
}

function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * Realistic Interactive Deep-Sea Megalodon
 * - Fisika renang berbasis sudut haluan (heading) & radius belok alami (tidak pernah jalan mundur/melayang miring)
 * - Tubuh 3-segmen (kepala/badan depan, batang belakang, ekor sabit heterocercal) melengkung mengikuti belokan & kayuhan ekor
 * - Rolling bank halus saat berbalik arah kiri/kanan sehingga sirip punggung selalu menghadap ke atas
 * - Membuka rahang saat mendekati huruf kecil, menggigit (*chomp!*), mencerna, lalu mengeluarkannya dari bagian bawah ekor
 */
export default function Megalodon() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sharkRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const rearRef = useRef<SVGGElement | null>(null);
  const tailRef = useRef<SVGGElement | null>(null);
  const jawRef = useRef<SVGGElement | null>(null);
  const pecFinRef = useRef<SVGPathElement | null>(null);

  const eatenTotalRef = useRef(0);

  const snacksRef = useRef<SnackLetter[]>(
    Array.from({ length: MAX_SNACKS }, () => ({
      active: false,
      char: "a",
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      phase: 0,
      el: null,
    }))
  );

  const exitsRef = useRef<ExitParticle[]>(
    Array.from({ length: MAX_EXITS }, () => ({
      active: false,
      char: "a",
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      life: 0,
      maxLife: 1.7,
      el: null,
    }))
  );

  const chompsRef = useRef<ChompBurst[]>(
    Array.from({ length: MAX_CHOMPS }, () => ({
      active: false,
      x: 0,
      y: 0,
      life: 0,
      el: null,
    }))
  );

  const wakeRef = useRef<WakeBubble[]>(
    Array.from({ length: MAX_WAKE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 4,
      life: 0,
      maxLife: 0.9,
      el: null,
    }))
  );

  const queueRef = useRef<DigestingItem[]>([]);

  const sharkStateRef = useRef({
    x: 220,
    y: 120,
    heading: 0.08, // radian, 0 = menghadap kanan
    speed: 115,
    angularVel: 0,
    facingSign: 1 as 1 | -1, // hysteresis kiri/kanan agar tidak terjepit pipih saat menukik vertikal
    bankScaleY: 1, // +1 saat menghadap kanan, smoothly interpolates ke -1 saat menghadap kiri
    swimPhase: 0,
    jawAngle: 0,
    chompSnap: 0,
    boostTimer: 0,
    wakeTimer: 0,
    wanderTargetX: 600,
    wanderTargetY: 180,
    wanderTimer: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const spawnWake = (x: number, y: number, vx: number, vy: number) => {
      const slot = wakeRef.current.find((w) => !w.active);
      if (!slot || !slot.el) return;
      slot.active = true;
      slot.x = x + (Math.random() - 0.5) * 8;
      slot.y = y + (Math.random() - 0.5) * 8;
      slot.vx = vx + (Math.random() - 0.5) * 14;
      slot.vy = vy - 10 - Math.random() * 14;
      slot.size = 3 + Math.random() * 3.5;
      slot.maxLife = 0.7 + Math.random() * 0.45;
      slot.life = slot.maxLife;
      slot.el.style.width = `${slot.size}px`;
      slot.el.style.height = `${slot.size}px`;
      slot.el.style.opacity = "0.6";
    };

    const spawnSnack = (
      charInput?: string,
      targetX?: number,
      targetY?: number,
      force = false
    ) => {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 900;

      let slot = snacksRef.current.find((s) => !s.active);
      if (!slot && force) {
        // Daur ulang huruf yang paling jauh dari hiu agar klik pengguna selalu langsung memunculkan huruf baru
        const shark = sharkStateRef.current;
        let farthest: SnackLetter | undefined;
        let maxD = -1;
        for (const s of snacksRef.current) {
          const d = Math.hypot(s.x - shark.x, s.y - shark.y);
          if (d > maxD) {
            maxD = d;
            farthest = s;
          }
        }
        slot = farthest;
      }
      if (!slot) return;

      const rawChar = (charInput || LOWERCASE_POOL[Math.floor(Math.random() * LOWERCASE_POOL.length)])
        .toLowerCase()
        .replace(/[^a-z]/g, "");
      const char = rawChar[0] || LOWERCASE_POOL[Math.floor(Math.random() * LOWERCASE_POOL.length)];

      // Cari posisi yang cukup berjarak dari huruf lain agar hiu berenang dengan lintasan melengkung lebar & alami
      let chosenX = targetX;
      let chosenY = targetY;

      if (chosenX === undefined || chosenY === undefined) {
        for (let attempt = 0; attempt < 6; attempt++) {
          const corridorPick = Math.random();
          const candX = 75 + Math.random() * Math.max(140, width - 150);
          const candY =
            corridorPick < 0.38
              ? 55 + Math.random() * 85
              : corridorPick < 0.74
                ? height * 0.42 + Math.random() * 110
                : Math.max(95, height - 155) + Math.random() * 75;

          const tooClose = snacksRef.current.some(
            (s) => s.active && Math.hypot(s.x - candX, s.y - candY) < 70
          );
          chosenX = candX;
          chosenY = Math.min(height - 65, candY);
          if (!tooClose) break;
        }
      }

      slot.active = true;
      slot.char = char;
      slot.x = Math.max(45, Math.min(width - 45, chosenX ?? width * 0.5));
      slot.y = Math.max(45, Math.min(height - 55, chosenY ?? 120));
      slot.vx = (Math.random() - 0.5) * 14;
      slot.vy = (Math.random() - 0.5) * 6;
      slot.phase = Math.random() * Math.PI * 2;

      if (slot.el) {
        slot.el.textContent = char;
        slot.el.style.opacity = "1";
      }
    };

    // Seed awal 5 huruf kecil dengan jarak alami
    for (let i = 0; i < 5; i++) {
      spawnSnack();
    }

    let isVisible = false;
    let rafId = 0;
    let lastTime = performance.now();
    let autoSpawnTimer = 0;

    const handleFeedEvent = (ev: Event) => {
      const customEv = ev as CustomEvent<{ text?: string; clientX?: number; clientY?: number }>;
      const rect = container.getBoundingClientRect();
      const baseX =
        customEv.detail?.clientX !== undefined
          ? Math.max(55, Math.min(container.clientWidth - 55, customEv.detail.clientX - rect.left))
          : undefined;
      const baseY =
        customEv.detail?.clientY !== undefined
          ? Math.max(55, Math.min(container.clientHeight - 70, customEv.detail.clientY - rect.top))
          : undefined;

      const text = (customEv.detail?.text || "").toLowerCase().replace(/[^a-z]/g, "");
      if (text.length > 0) {
        const count = Math.min(3, text.length);
        for (let i = 0; i < count; i++) {
          const ch = text[Math.floor(Math.random() * text.length)];
          const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
          const dist = 40 + Math.random() * 45;
          const ox = baseX !== undefined ? baseX + Math.cos(angle) * dist : undefined;
          const oy = baseY !== undefined ? baseY + Math.sin(angle) * dist : undefined;
          spawnSnack(ch, ox, oy, true);
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const angle = (i / 3) * Math.PI * 2 + Math.random() * 0.5;
          const dist = 45 + Math.random() * 40;
          const ox = baseX !== undefined ? baseX + Math.cos(angle) * dist : undefined;
          const oy = baseY !== undefined ? baseY + Math.sin(angle) * dist : undefined;
          spawnSnack(undefined, ox, oy, true);
        }
      }
      sharkStateRef.current.boostTimer = 1.6;
    };

    const parentEl = container.parentElement;
    const handleOceanClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest("a, button, input, textarea, select, form, label")) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      spawnSnack(undefined, x, y, true);
      spawnSnack(undefined, Math.min(rect.width - 45, x + 46), Math.max(45, y - 22), true);
      sharkStateRef.current.boostTimer = 1.5;
    };

    window.addEventListener("megalodon-feed", handleFeedEvent);
    parentEl?.addEventListener("click", handleOceanClick);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(container);

    const tick = (now: number) => {
      if (!isVisible || document.documentElement.dataset.motion === "paused") {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const width = container.clientWidth || 800;
      const height = container.clientHeight || 900;
      const shark = sharkStateRef.current;

      // Auto-spawn huruf kecil berkala
      autoSpawnTimer += dt;
      const activeSnacksCount = snacksRef.current.filter((s) => s.active).length;
      if (autoSpawnTimer > 1.8 && activeSnacksCount < 5) {
        autoSpawnTimer = 0;
        spawnSnack();
      }

      // Pilih target terbaik dengan penalti untuk mangsa yang berada tepat di samping/bawah perut (radius belok)
      // sehingga hiu selalu memilih target di depan atau memutar lebar dengan anggun tanpa mondar-mandir
      let targetSnack: SnackLetter | null = null;
      let bestScore = Infinity;

      for (const s of snacksRef.current) {
        if (!s.active) continue;
        const dx = s.x - shark.x;
        const dy = s.y - shark.y;
        const dist = Math.hypot(dx, dy);
        const angleToSnack = Math.atan2(dy, dx);
        const angleDiff = Math.abs(normalizeAngle(angleToSnack - shark.heading));

        // Jika terlalu dekat di samping (<65px) dan sudutnya tajam (>70°), beri penalti agar hiu melingkar mulus
        const turnPenalty = dist < 85 && angleDiff > 1.1 ? 180 : angleDiff * 55;
        const score = dist + turnPenalty;
        if (score < bestScore) {
          bestScore = score;
          targetSnack = s;
        }
      }

      let desiredX = shark.wanderTargetX;
      let desiredY = shark.wanderTargetY;
      if (targetSnack) {
        desiredX = targetSnack.x;
        desiredY = targetSnack.y;
      } else {
        shark.wanderTimer -= dt;
        const distWander = Math.hypot(shark.wanderTargetX - shark.x, shark.wanderTargetY - shark.y);
        if (shark.wanderTimer <= 0 || distWander < 90) {
          shark.wanderTimer = 4.0;
          shark.wanderTargetX = 130 + Math.random() * Math.max(160, width - 260);
          shark.wanderTargetY = 95 + Math.random() * Math.max(180, height - 210);
        }
      }

      // Hindari dinding tepi secara lembut (soft wall steering) agar hiu berbelok melengkung sebelum menabrak batas
      const marginX = Math.min(125, width * 0.16);
      const marginY = 85;
      let steerX = desiredX - shark.x;
      let steerY = desiredY - shark.y;
      const steerMag = Math.hypot(steerX, steerY) || 1;
      steerX /= steerMag;
      steerY /= steerMag;

      if (shark.x < marginX) steerX += ((marginX - shark.x) / marginX) * 2.2;
      if (shark.x > width - marginX) steerX -= ((shark.x - (width - marginX)) / marginX) * 2.2;
      if (shark.y < marginY) steerY += ((marginY - shark.y) / marginY) * 2.2;
      if (shark.y > height - marginY) steerY -= ((shark.y - (height - marginY)) / marginY) * 2.2;

      const targetHeading = Math.atan2(steerY, steerX);
      const headingError = normalizeAngle(targetHeading - shark.heading);
      const distToTarget = targetSnack
        ? Math.hypot(targetSnack.x - shark.x, targetSnack.y - shark.y)
        : 999;

      // Laju belok realistis: makin lincah saat mengejar target dekat agar tidak pernah mengorbit berputar-putar
      const maxTurnRate =
        distToTarget < 130 ? 3.25 : shark.boostTimer > 0 ? 2.75 : targetSnack ? 2.35 : 1.45;
      const desiredAngVel = Math.max(-maxTurnRate, Math.min(maxTurnRate, headingError * 3.0));
      shark.angularVel += (desiredAngVel - shark.angularVel) * Math.min(1, dt * 7.5);
      shark.heading = normalizeAngle(shark.heading + shark.angularVel * dt);

      // Kecepatan berenang dinamis: melambat halus saat belok tajam agar radius belok rapat, meluncur cepat saat lurus
      const alignment = Math.max(0, Math.cos(headingError));
      const baseSpeed = shark.boostTimer > 0 ? 225 : targetSnack ? 170 : 102;
      const minTurnFactor = distToTarget < 130 ? 0.36 : 0.56;
      const targetSpeed = baseSpeed * (minTurnFactor + (1 - minTurnFactor) * alignment);
      shark.speed += (targetSpeed - shark.speed) * Math.min(1, dt * 4.5);
      if (shark.boostTimer > 0) shark.boostTimer -= dt;

      const newFwdX = Math.cos(shark.heading);
      const newFwdY = Math.sin(shark.heading);
      shark.x += newFwdX * shark.speed * dt;
      shark.y += newFwdY * shark.speed * dt;

      // Clamp lembut di batas layar
      shark.x = Math.max(50, Math.min(width - 50, shark.x));
      shark.y = Math.max(45, Math.min(height - 55, shark.y));

      // Hysteresis roll-bank kiri <-> kanan: hanya membalik saat arah horizontal jelas melewati threshold
      // sehingga hiu tetap proporsional (tidak pernah terlihat pipih) saat menukik vertikal
      if (newFwdX > 0.22) shark.facingSign = 1;
      else if (newFwdX < -0.22) shark.facingSign = -1;

      const targetFlip = shark.facingSign;
      shark.bankScaleY += (targetFlip - shark.bankScaleY) * Math.min(1, dt * 14);
      const renderScaleY =
        Math.abs(shark.bankScaleY) < 0.42
          ? (shark.bankScaleY >= 0 ? 0.42 : -0.42)
          : shark.bankScaleY;

      // Frekuensi kayuhan ekor dinamis selaras dengan kecepatan renang
      const beatFreq = 4.2 + (shark.speed / 170) * 5.8 + Math.abs(shark.angularVel) * 1.4;
      shark.swimPhase += dt * beatFreq;

      // Hitung ulang posisi mulut dan pangkal ekor dunia
      const finalBellyX = -newFwdY * targetFlip;
      const finalBellyY = newFwdX * targetFlip;
      const updatedMouthX = shark.x + newFwdX * 68 + finalBellyX * 4;
      const updatedMouthY = shark.y + newFwdY * 68 + finalBellyY * 4;
      const tailTipX = shark.x - newFwdX * 76;
      const tailTipY = shark.y - newFwdY * 76;

      // Gelembung jejak halus dari kibasan ekor saat berakselerasi atau berbelok tajam
      shark.wakeTimer += dt;
      const wakeInterval = shark.speed > 155 || Math.abs(shark.angularVel) > 1.2 ? 0.14 : 0.36;
      if (shark.wakeTimer >= wakeInterval) {
        shark.wakeTimer = 0;
        spawnWake(tailTipX, tailTipY, -newFwdX * 18, -newFwdY * 18);
      }

      // Cek jarak mulut ke SEMUA huruf aktif untuk gigitan realistis
      let closestMouthDist = Infinity;
      let eatenSnack: SnackLetter | null = null;
      for (const s of snacksRef.current) {
        if (!s.active) continue;
        const dEat = Math.hypot(s.x - updatedMouthX, s.y - updatedMouthY);
        if (dEat < closestMouthDist) closestMouthDist = dEat;
        if (dEat < 36 && !eatenSnack) {
          eatenSnack = s;
        }
      }

      let targetJaw = 0;
      if (closestMouthDist < 120) {
        // Buka rahang makin lebar saat moncong mendekati huruf
        targetJaw = Math.min(26, ((120 - closestMouthDist) / 92) * 26);
      }

      if (eatenSnack) {
        const eatenChar = eatenSnack.char;
        eatenSnack.active = false;
        if (eatenSnack.el) eatenSnack.el.style.opacity = "0";

        shark.chompSnap = 0.22;
        eatenTotalRef.current += 1;
        window.dispatchEvent(
          new CustomEvent("megalodon-ate", { detail: { count: eatenTotalRef.current } })
        );

        // Dicerna selama ~1.0 detik lalu keluar dari bagian bawah ekor
        queueRef.current.push({ char: eatenChar, timer: 1.0 });

        const burst = chompsRef.current.find((c) => !c.active);
        if (burst) {
          burst.active = true;
          burst.x = updatedMouthX;
          burst.y = updatedMouthY - 14;
          burst.life = 0.48;
          if (burst.el) burst.el.style.opacity = "1";
        }

        // Sedikit gelembung air saat mulut mengatup
        spawnWake(updatedMouthX, updatedMouthY, newFwdX * 10, -14);
      }

      if (shark.chompSnap > 0) {
        shark.chompSnap -= dt;
        shark.jawAngle += (0 - shark.jawAngle) * Math.min(1, dt * 28);
      } else {
        shark.jawAngle += (targetJaw - shark.jawAngle) * Math.min(1, dt * 11);
      }

      // Undulasi 3-segmen alami + kelengkungan tubuh mengikuti belokan (turnBend)
      const turnBendLocal = Math.max(-13, Math.min(13, -shark.angularVel * targetFlip * 5.2));
      const headSway = Math.sin(shark.swimPhase) * 2.2;
      const rearSway = Math.sin(shark.swimPhase - 0.95) * 7.5 + turnBendLocal;
      const tailSway = Math.sin(shark.swimPhase - 1.95) * 14.5 + turnBendLocal * 0.7;
      const pecTilt = Math.sin(shark.swimPhase - 0.5) * 3.5 + turnBendLocal * 0.3;

      const headingDeg = (shark.heading * 180) / Math.PI;
      if (sharkRef.current) {
        sharkRef.current.style.transform = `translate3d(${shark.x - 95}px, ${shark.y - 44}px, 0) rotate(${headingDeg}deg) scaleY(${renderScaleY})`;
      }
      if (headRef.current) {
        headRef.current.style.transform = `rotate(${headSway}deg)`;
      }
      if (rearRef.current) {
        rearRef.current.style.transform = `rotate(${rearSway}deg)`;
      }
      if (tailRef.current) {
        tailRef.current.style.transform = `rotate(${tailSway}deg)`;
      }
      if (jawRef.current) {
        jawRef.current.style.transform = `rotate(${shark.jawAngle}deg)`;
      }
      if (pecFinRef.current) {
        pecFinRef.current.style.transform = `rotate(${pecTilt}deg)`;
      }

      // Update posisi huruf kecil melayang lembut di arus laut
      for (const s of snacksRef.current) {
        if (!s.active || !s.el) continue;
        s.phase += dt * 2.1;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 34 || s.x > width - 34) s.vx *= -1;
        if (s.y < 38 || s.y > height - 48) s.vy *= -1;
        const bobY = Math.sin(s.phase) * 4.5;
        s.el.style.transform = `translate3d(${s.x - 12}px, ${s.y + bobY - 12}px, 0)`;
      }

      // Keluarkan huruf yang sudah dicerna tepat dari bagian bawah ekor Megalodon
      for (let i = queueRef.current.length - 1; i >= 0; i--) {
        queueRef.current[i].timer -= dt;
        if (queueRef.current[i].timer <= 0) {
          const digested = queueRef.current.splice(i, 1)[0];
          const exitSlot = exitsRef.current.find((e) => !e.active);
          if (exitSlot) {
            const tailBottomX = shark.x - newFwdX * 42 + finalBellyX * 16;
            const tailBottomY = shark.y - newFwdY * 42 + finalBellyY * 16;
            exitSlot.active = true;
            exitSlot.char = digested.char;
            exitSlot.x = tailBottomX;
            exitSlot.y = tailBottomY;
            exitSlot.vx = -newFwdX * (26 + Math.random() * 18) + (Math.random() - 0.5) * 12;
            exitSlot.vy = 28 + Math.random() * 20;
            exitSlot.rot = (Math.random() - 0.5) * 40;
            exitSlot.vRot = (Math.random() - 0.5) * 165;
            exitSlot.life = exitSlot.maxLife;
            if (exitSlot.el) {
              exitSlot.el.textContent = `${digested.char}°`;
              exitSlot.el.style.opacity = "0.95";
            }
            spawnWake(tailBottomX, tailBottomY, -newFwdX * 12, 8);
          }
        }
      }

      for (const e of exitsRef.current) {
        if (!e.active || !e.el) continue;
        e.life -= dt;
        if (e.life <= 0) {
          e.active = false;
          e.el.style.opacity = "0";
          continue;
        }
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vx *= 0.985;
        e.vy += 10 * dt;
        e.rot += e.vRot * dt;
        const fade = Math.min(1, e.life / 0.65);
        const scale = 0.72 + (e.life / e.maxLife) * 0.25;
        e.el.style.opacity = String(fade);
        e.el.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) rotate(${e.rot}deg) scale(${scale})`;
      }

      for (const c of chompsRef.current) {
        if (!c.active || !c.el) continue;
        c.life -= dt;
        if (c.life <= 0) {
          c.active = false;
          c.el.style.opacity = "0";
          continue;
        }
        c.y -= 26 * dt;
        c.el.style.opacity = String(c.life / 0.48);
        c.el.style.transform = `translate3d(${c.x - 18}px, ${c.y}px, 0)`;
      }

      for (const w of wakeRef.current) {
        if (!w.active || !w.el) continue;
        w.life -= dt;
        if (w.life <= 0) {
          w.active = false;
          w.el.style.opacity = "0";
          continue;
        }
        w.x += w.vx * dt;
        w.y += w.vy * dt;
        w.el.style.opacity = String((w.life / w.maxLife) * 0.55);
        w.el.style.transform = `translate3d(${w.x}px, ${w.y}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (
        !document.hidden &&
        isVisible &&
        document.documentElement.dataset.motion !== "paused" &&
        !rafId
      ) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    const handleMotionToggle = () => {
      if (document.documentElement.dataset.motion === "paused" && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (
        document.documentElement.dataset.motion !== "paused" &&
        !document.hidden &&
        isVisible &&
        !rafId
      ) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("portfolio-motion-toggle", handleMotionToggle);

    return () => {
      window.removeEventListener("megalodon-feed", handleFeedEvent);
      parentEl?.removeEventListener("click", handleOceanClick);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("portfolio-motion-toggle", handleMotionToggle);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
    >
      {/* Gelembung Jejak Renang Ekor */}
      {Array.from({ length: MAX_WAKE }).map((_, i) => (
        <span
          key={`wake-${i}`}
          ref={(el) => {
            wakeRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 rounded-full border border-[#b8d2e0]/45 bg-[#edf5f9]/15 will-change-transform"
        />
      ))}

      {/* Pool Huruf Kecil Melayang */}
      {Array.from({ length: MAX_SNACKS }).map((_, i) => (
        <span
          key={`snack-${i}`}
          ref={(el) => {
            snacksRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#5a92ae] bg-[#133d54]/90 font-mono text-xs font-bold text-[#edf5f9] will-change-transform"
        />
      ))}

      {/* Pool Huruf Keluar dari Bagian Bawah Ekor */}
      {Array.from({ length: MAX_EXITS }).map((_, i) => (
        <span
          key={`exit-${i}`}
          ref={(el) => {
            exitsRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 font-mono text-[11px] font-bold text-[#e8c488] will-change-transform"
        />
      ))}

      {/* Efek Teks Gigitan (*chomp!*) */}
      {Array.from({ length: MAX_CHOMPS }).map((_, i) => (
        <span
          key={`chomp-${i}`}
          ref={(el) => {
            chompsRef.current[i].el = el;
          }}
          style={{ opacity: 0 }}
          className="absolute top-0 left-0 font-mono text-[11px] font-extrabold text-[#8ed5ea] tracking-wide will-change-transform"
        >
          *chomp!*
        </span>
      ))}

      {/* MEGALODON 3-SEGMEN LENTUR & REALISTIS */}
      <div
        ref={sharkRef}
        className="absolute top-0 left-0 w-[190px] h-[88px] opacity-95 will-change-transform"
      >
        <svg viewBox="0 0 190 88" className="w-full h-full overflow-visible">
          <defs>
            {/* Shading punggung hiu pelagis alami (steel-ocean countershading) */}
            <linearGradient id="megaDorsalGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#3d647a" />
              <stop offset="48%" stopColor="#1e3f53" />
              <stop offset="100%" stopColor="#0d2230" />
            </linearGradient>
            {/* Shading perut hiu perak-abu alami */}
            <linearGradient id="megaBellyReal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#85a0b0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#3c5869" stopOpacity="0.95" />
            </linearGradient>
            {/* Rongga mulut bagian dalam */}
            <linearGradient id="megaMouthInner" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1c0f14" />
              <stop offset="100%" stopColor="#4c1824" />
            </linearGradient>
          </defs>

          {/* SEGMEN 2 & 3: BATANG BELAKANG + EKOR SABIT HETEROCERCAL (MELENGKUNG SAAT BERBELOK & BERENANG) */}
          <g ref={rearRef} style={{ transformOrigin: "86px 42px" }}>
            {/* Segmen 3: Ekor Sabit Raksasa (Lobe atas lebih panjang seperti hiu asli) */}
            <g ref={tailRef} style={{ transformOrigin: "44px 41px" }}>
              <path
                d="M 46 37 C 32 28, 18 14, 6 6 C 14 21, 20 32, 22 41 C 19 49, 14 58, 12 69 C 24 61, 35 52, 46 45 Z"
                fill="url(#megaDorsalGrad)"
                stroke="#8ed5ea"
                strokeWidth="0.65"
                strokeOpacity="0.45"
              />
            </g>

            {/* Sirip Punggung Kedua (Kecil di belakang) */}
            <path
              d="M 55 34 C 58 29, 63 26, 66 26 C 65 30, 66 33, 68 35 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />

            {/* Sirip Dubur (Bagian Bawah Pangkal Ekor, tempat keluarnya huruf) */}
            <path
              d="M 54 47 C 52 52, 49 56, 47 57 C 54 55, 59 51, 63 48 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />

            {/* Sirip Perut (Pelvic Fin) */}
            <path
              d="M 74 50 C 71 57, 68 62, 66 64 C 74 61, 80 56, 85 51 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.5"
              strokeOpacity="0.4"
            />

            {/* Batang Belakang (Caudal Peduncle) dengan overlap mulus ke badan depan */}
            <path
              d="M 42 38 C 56 32, 74 27, 94 25 L 94 54 C 74 52, 56 48, 42 44 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.55"
              strokeOpacity="0.35"
            />
            <path
              d="M 44 43 C 58 47, 74 51, 94 53 L 94 46 C 75 46, 58 44, 44 41 Z"
              fill="url(#megaBellyReal)"
            />
          </g>

          {/* SEGMEN 1: KEPALA, BADAN DEPAN, SIRIP PUNGGUNG UTAMA, RAHANG & SIRIP DADA */}
          <g ref={headRef} style={{ transformOrigin: "105px 42px" }}>
            {/* Sirip Punggung Utama Melengkung Tajam */}
            <path
              d="M 84 26 C 89 12, 99 3, 107 2 C 106 12, 109 20, 118 25 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.7"
              strokeOpacity="0.48"
            />

            {/* Rongga Mulut Dalam (Terlihat saat rahang bawah membuka) */}
            <path
              d="M 136 42 C 150 40, 166 41, 174 44 C 168 53, 150 54, 136 49 Z"
              fill="url(#megaMouthInner)"
            />

            {/* Rahang Bawah Artikulasi (Terhubung alami ke pangkal rahang) */}
            <g ref={jawRef} style={{ transformOrigin: "138px 45px" }}>
              <path
                d="M 135 45 C 148 45, 162 44, 172 45 C 166 53, 150 56, 134 53 Z"
                fill="url(#megaBellyReal)"
                stroke="#8ed5ea"
                strokeWidth="0.6"
                strokeOpacity="0.44"
              />
              {/* Gigi Rahang Bawah */}
              <path
                d="M 144 45 L 147 41.5 L 150 45 L 153 41.5 L 156 45 L 159 42 L 162 45 L 165 42.5 L 168 45"
                fill="#edf5f9"
              />
            </g>

            {/* Badan Depan & Moncong Torpedo Aerodinamis */}
            <path
              d="M 86 25 C 108 21, 136 22, 158 28 C 171 31, 181 36, 184 40 C 175 43, 156 44, 138 44 L 136 53 C 118 56, 100 56, 86 53 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.7"
              strokeOpacity="0.5"
            />

            {/* Perut Depan Countershaded */}
            <path
              d="M 86 46 C 104 49, 122 50, 137 47 L 136 53 C 118 56, 100 56, 86 53 Z"
              fill="url(#megaBellyReal)"
            />

            {/* Gigi Rahang Atas */}
            <path
              d="M 143 44 L 146 48 L 149 44 L 152 48 L 155 44 L 158 47.5 L 161 44 L 164 47 L 167 43.5 L 170 46.5 L 173 43"
              fill="#edf5f9"
            />

            {/* Garis Lateral Halus & Highlight Punggung */}
            <path
              d="M 92 31 C 118 28, 146 30, 174 37"
              fill="none"
              stroke="#b8d2e0"
              strokeWidth="0.6"
              strokeOpacity="0.3"
            />

            {/* 5 Celah Insang Melengkung Khas Hiu */}
            <g stroke="#8ed5ea" strokeWidth="0.95" strokeOpacity="0.48" strokeLinecap="round">
              <path d="M 116 33 Q 114 39, 116 46" fill="none" />
              <path d="M 120 33 Q 118 39, 120 46" fill="none" />
              <path d="M 124 34 Q 122 39, 124 46" fill="none" />
              <path d="M 128 34 Q 126 40, 128 45" fill="none" />
              <path d="M 132 35 Q 130 40, 132 45" fill="none" />
            </g>

            {/* Sirip Dada Lebar (Pectoral Fin - Sedikit mengayun saat meluncur) */}
            <path
              ref={pecFinRef}
              style={{ transformOrigin: "116px 49px" }}
              d="M 106 49 C 113 62, 124 74, 134 79 C 130 67, 127 57, 125 48 Z"
              fill="url(#megaDorsalGrad)"
              stroke="#8ed5ea"
              strokeWidth="0.65"
              strokeOpacity="0.45"
            />

            {/* Lubang Hidung (Nare) & Mata Predator Dalam */}
            <ellipse cx="171" cy="39" rx="1.6" ry="0.9" fill="#081a26" />
            <circle cx="159" cy="35.5" r="2.3" fill="#0b2333" stroke="#8ed5ea" strokeWidth="0.6" />
            <circle cx="159.4" cy="35.2" r="1.1" fill="#b8e5f2" />
          </g>
        </svg>
      </div>
    </div>
  );
}
