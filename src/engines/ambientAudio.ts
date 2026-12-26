export type AmbienceMode = 'off' | 'rain' | 'cafe';

/**
 * Zero-dependency Web Audio API Study Ambience Synthesizer ("Seoul Study Ambience"):
 * - 'rain': Gentle filtered pink/white rain texture with subtle modulation
 * - 'cafe': Warm low-pass brown noise ("Warm Cafe Focus")
 * Automatically ducks (smooth mute) whenever Listening 3 audio or ko-KR speech plays.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private source: AudioBufferSourceNode | null = null;
  private masterGain: GainNode | null = null;
  private mode: AmbienceMode = 'off';
  private ducked = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public start(nextMode: AmbienceMode): void {
    this.stop();
    this.mode = nextMode;
    if (nextMode === 'off') return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSeconds = 4;
    const bufferSize = ctx.sampleRate * bufferSeconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (nextMode === 'rain') {
      // Soft pink-ish rain noise
      let b0 = 0,
        b1 = 0,
        b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.015) * 0.65;
      }
    } else {
      // Warm brown noise for Cafe Focus
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 2.6;
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    if (nextMode === 'rain') {
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.65;
    } else {
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.Q.value = 0.7;
    }

    const gain = ctx.createGain();
    const targetVol = this.ducked ? 0.0001 : nextMode === 'rain' ? 0.075 : 0.095;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(targetVol, ctx.currentTime + 0.45);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    this.source = src;
    this.masterGain = gain;
  }

  public setDucked(shouldDuck: boolean): void {
    this.ducked = shouldDuck;
    if (!this.ctx || !this.masterGain || this.mode === 'off') return;
    const target = shouldDuck
      ? 0.0001
      : this.mode === 'rain'
        ? 0.075
        : 0.095;
    try {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.12);
    } catch {
      // ignore audio scheduling race
    }
  }

  public stop(): void {
    if (this.source) {
      try {
        this.source.stop();
        this.source.disconnect();
      } catch {
        // ignore
      }
      this.source = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
    this.mode = 'off';
  }
}

export const ambientAudio = new AmbientAudioEngine();
