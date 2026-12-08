"use client";

export type BiomeId = "udara" | "darat" | "laut";

export function detectActiveBiome(): BiomeId {
  if (typeof window === "undefined") return "udara";
  const midY = window.innerHeight * 0.45;
  const oceanEl = document.getElementById("keahlian");
  if (oceanEl && oceanEl.getBoundingClientRect().top <= midY) {
    return "laut";
  }
  const landEl = document.getElementById("pendidikan");
  if (landEl && landEl.getBoundingClientRect().top <= midY) {
    return "darat";
  }
  return "udara";
}

class NatureAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private lfoGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private lfo: OscillatorNode | null = null;
  private accentTimer: number | null = null;
  private enabled = false;
  private currentBiome: BiomeId = "udara";

  private createPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private setupGraph() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = this.createPinkNoiseBuffer(ctx);
    noiseSource.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.Q.setValueAtTime(0.9, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.45, ctx.currentTime);

    // Modulasi lambat agar suara angin/arus bernapas alami
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(140, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noiseSource.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);

    noiseSource.start();
    lfo.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filter = filter;
    this.noiseGain = noiseGain;
    this.lfoGain = lfoGain;
    this.noiseSource = noiseSource;
    this.lfo = lfo;
  }

  private applyBiomeParams(biome: BiomeId) {
    if (!this.ctx || !this.filter || !this.noiseGain || !this.lfoGain || !this.lfo) return;
    const now = this.ctx.currentTime;

    if (biome === "udara") {
      this.filter.type = "bandpass";
      this.filter.frequency.setTargetAtTime(720, now, 0.55);
      this.filter.Q.setTargetAtTime(0.85, now, 0.55);
      this.noiseGain.gain.setTargetAtTime(0.42, now, 0.55);
      this.lfo.frequency.setTargetAtTime(0.14, now, 0.55);
      this.lfoGain.gain.setTargetAtTime(180, now, 0.55);
    } else if (biome === "darat") {
      this.filter.type = "bandpass";
      this.filter.frequency.setTargetAtTime(420, now, 0.55);
      this.filter.Q.setTargetAtTime(1.15, now, 0.55);
      this.noiseGain.gain.setTargetAtTime(0.48, now, 0.55);
      this.lfo.frequency.setTargetAtTime(0.18, now, 0.55);
      this.lfoGain.gain.setTargetAtTime(110, now, 0.55);
    } else {
      this.filter.type = "lowpass";
      this.filter.frequency.setTargetAtTime(195, now, 0.6);
      this.filter.Q.setTargetAtTime(1.4, now, 0.6);
      this.noiseGain.gain.setTargetAtTime(0.75, now, 0.6);
      this.lfo.frequency.setTargetAtTime(0.11, now, 0.6);
      this.lfoGain.gain.setTargetAtTime(55, now, 0.6);
    }
  }

  private playBiomeAccent() {
    if (!this.enabled || !this.ctx || !this.masterGain || document.hidden) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    if (this.currentBiome === "udara") {
      // Kicau burung jauh yang sangat lembut (dua nada pendek)
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      const baseFreq = 2300 + Math.random() * 550;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.24, now + 0.09);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.96, now + 0.2);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.022, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (this.currentBiome === "laut") {
      // Gelembung bawah air halus
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      const startFreq = 320 + Math.random() * 140;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 2.1, now + 0.14);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.028, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.18);
    } else {
      // Desir sabana halus (nada alami singkat)
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1650 + Math.random() * 240, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.01, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  }

  private scheduleNextAccent() {
    if (!this.enabled) return;
    if (this.accentTimer !== null) window.clearTimeout(this.accentTimer);
    const delayMs = 3400 + Math.random() * 3800;
    this.accentTimer = window.setTimeout(() => {
      this.playBiomeAccent();
      this.scheduleNextAccent();
    }, delayMs);
  }

  public start(biome: BiomeId) {
    this.currentBiome = biome;
    this.setupGraph();
    if (!this.ctx || !this.masterGain) return;

    this.enabled = true;
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    this.applyBiomeParams(biome);
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(0.18, this.ctx.currentTime, 0.35);
    this.scheduleNextAccent();
  }

  public stop() {
    this.enabled = false;
    if (this.accentTimer !== null) {
      window.clearTimeout(this.accentTimer);
      this.accentTimer = null;
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    const ctxRef = this.ctx;
    window.setTimeout(() => {
      if (!this.enabled && ctxRef.state === "running") {
        void ctxRef.suspend();
      }
    }, 320);
  }

  public setBiome(biome: BiomeId) {
    if (this.currentBiome === biome) return;
    this.currentBiome = biome;
    if (this.enabled) {
      this.applyBiomeParams(biome);
    }
  }

  public isPlaying(): boolean {
    return this.enabled;
  }
}

export const natureAudio = new NatureAudioEngine();
