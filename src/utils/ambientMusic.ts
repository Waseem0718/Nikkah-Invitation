// Calm, refreshing Web Audio API crystal bell & wind-chime ambience.
// Never autoplays before user interaction and respects mute/unmute at all times.

class AmbientMusicController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private playing = false;
  private step = 0;

  // Uplifting, serene pentatonic + major-9th crystal bell notes (Hz)
  private readonly bellNotes = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    987.77, // B5
    880.0, // A5
    659.25, // E5
    587.33, // D5
    783.99, // G5
    1046.5, // C6
    880.0, // A5
    783.99, // G5
    587.33, // D5
  ];

  // Warm supporting low bell-pad roots (Hz)
  private readonly padRoots = [261.63, 293.66, 220.0, 196.0];

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  private playBellTone(freq: number, volume = 0.14, duration = 3.8, startDelay = 0) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + startDelay;

    const fundamental = this.ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);

    const octave = this.ctx.createOscillator();
    octave.type = 'sine';
    octave.frequency.setValueAtTime(freq * 2, now);

    // Delicate metallic bell overtone (~2.76x harmonic, decays quickly for calm clarity)
    const chime = this.ctx.createOscillator();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(freq * 2.756, now);

    const fundGain = this.ctx.createGain();
    fundGain.gain.setValueAtTime(0.0001, now);
    fundGain.gain.linearRampToValueAtTime(volume, now + 0.025);
    fundGain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

    const octGain = this.ctx.createGain();
    octGain.gain.setValueAtTime(0.0001, now);
    octGain.gain.linearRampToValueAtTime(volume * 0.28, now + 0.02);
    octGain.gain.exponentialRampToValueAtTime(0.0004, now + duration * 0.6);

    const chimeGain = this.ctx.createGain();
    chimeGain.gain.setValueAtTime(0.0001, now);
    chimeGain.gain.linearRampToValueAtTime(volume * 0.1, now + 0.012);
    chimeGain.gain.exponentialRampToValueAtTime(0.0003, now + 0.75);

    fundamental.connect(fundGain).connect(this.masterGain);
    octave.connect(octGain).connect(this.masterGain);
    chime.connect(chimeGain).connect(this.masterGain);

    fundamental.start(now);
    octave.start(now);
    chime.start(now);

    fundamental.stop(now + duration + 0.1);
    octave.stop(now + duration * 0.65 + 0.1);
    chime.stop(now + 0.85);
  }

  private playWarmPad(freq: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 1.4);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 5.2);

    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 5.4);
  }

  public start(): boolean {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (this.playing) return true;
    this.playing = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 0.8);

    // Gentle welcoming chime on open
    this.playBellTone(523.25, 0.13, 3.6, 0);
    this.playBellTone(659.25, 0.11, 3.6, 0.22);
    this.playBellTone(783.99, 0.1, 4.0, 0.44);

    const tick = () => {
      if (!this.playing) return;
      const note = this.bellNotes[this.step % this.bellNotes.length];
      if (this.step % 3 === 0) {
        const pad = this.padRoots[Math.floor(this.step / 3) % this.padRoots.length];
        this.playWarmPad(pad);
      }
      this.playBellTone(note, 0.12, 3.8);
      this.step += 1;
    };

    this.timerId = window.setInterval(tick, 2050);
    return true;
  }

  // Delicate ascending bell shimmer when releasing a Dua Lantern (only if audio is active)
  public playLanternChime(): void {
    if (!this.playing || !this.ctx || !this.masterGain) return;
    this.playBellTone(587.33, 0.12, 3.0, 0);
    this.playBellTone(783.99, 0.11, 3.2, 0.18);
    this.playBellTone(1046.5, 0.1, 3.8, 0.36);
  }

  public stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    }
  }

  public toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const ambientMusic = new AmbientMusicController();
