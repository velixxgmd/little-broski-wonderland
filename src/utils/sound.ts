class KawaiiSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private musicTimer: number | null = null;
  private musicStep = 0;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopChristmasMusic();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideTo?: number,
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(580, 0.08, 'sine', 0.06, 0, 740);
  }

  public playPop(pitchBoost = 0): void {
    this.playTone(460 + pitchBoost, 0.11, 'triangle', 0.09, 0, 780 + pitchBoost);
  }

  public playMatch(): void {
    this.playTone(523.25, 0.14, 'sine', 0.08, 0);
    this.playTone(659.25, 0.14, 'sine', 0.08, 0.08);
    this.playTone(783.99, 0.22, 'triangle', 0.09, 0.16);
  }

  public playMismatch(): void {
    this.playTone(340, 0.12, 'sine', 0.05, 0, 280);
  }

  public playSpinTick(): void {
    this.playTone(720, 0.045, 'triangle', 0.045);
  }

  public playPurr(): void {
    this.playTone(440, 0.12, 'sine', 0.06, 0, 560);
    this.playTone(560, 0.16, 'sine', 0.06, 0.1, 660);
  }

  public playEnvelopeOpen(): void {
    this.playTone(440, 0.12, 'triangle', 0.06, 0);
    this.playTone(554.37, 0.12, 'triangle', 0.06, 0.07);
    this.playTone(659.25, 0.16, 'sine', 0.07, 0.14);
    this.playTone(880, 0.28, 'sine', 0.06, 0.21);
  }

  public playCelebration(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.075, idx * 0.08);
    });
  }

  public playBell(): void {
    this.playTone(1046.5, 0.35, 'sine', 0.065, 0);
    this.playTone(1567.98, 0.28, 'sine', 0.035, 0.03);
  }

  public playSparkle(): void {
    this.playTone(880, 0.12, 'sine', 0.05, 0);
    this.playTone(1174.66, 0.14, 'sine', 0.05, 0.06);
    this.playTone(1318.51, 0.2, 'sine', 0.05, 0.12);
  }

  public startChristmasMusic(): void {
    if (!this.enabled || this.musicTimer !== null || typeof window === 'undefined') return;
    // Original gentle pastel music-box winter arpeggio (no copyrighted melody)
    const melody = [
      523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
      523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33,
    ];
    this.musicStep = 0;
    this.musicTimer = window.setInterval(() => {
      if (!this.enabled) {
        this.stopChristmasMusic();
        return;
      }
      const freq = melody[this.musicStep % melody.length];
      this.playTone(freq, 0.36, 'sine', 0.035, 0);
      this.musicStep += 1;
    }, 460);
  }

  public stopChristmasMusic(): void {
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public dispose(): void {
    this.stopChristmasMusic();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const soundEngine = new KawaiiSoundEngine();
