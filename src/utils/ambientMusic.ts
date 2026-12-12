// Calm, refreshing Middle Eastern-inspired ambient instrumental soundscape.
// Uses warm low-pass filtered atmospheric pads and soft breathy ney-like modal phrases.
// Zero bells, chimes, percussion, or vocals. Starts only after user interaction.

class AmbientMusicController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private timerId: number | null = null;
  private playing = false;
  private phraseStep = 0;

  // Gentle D Hijaz / Bayati-inspired meditative melodic intervals (Hz)
  // Warm, emotionally uplifting, unhurried, and softly spaced
  private readonly modalNotes = [
    293.66, // D4
    329.63, // E4 (soft passing)
    349.23, // F4
    440.0, // A4
    466.16, // Bb4
    440.0, // A4
    349.23, // F4
    311.13, // Eb4 (gentle Middle Eastern color)
    293.66, // D4
    349.23, // F4
    392.0, // G4
    440.0, // A4
    349.23, // F4
    293.66, // D4
  ];

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(920, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(0.7, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  private startAtmosphericDrone() {
    if (!this.ctx || !this.filterNode) return;
    this.stopDrone();

    const now = this.ctx.currentTime;
    // Warm D2 + A2 + D3 silk-soft drone bed with gentle detune for organic warmth
    const droneSpecs = [
      { freq: 146.83, detune: -3, vol: 0.09 },
      { freq: 146.83, detune: 3, vol: 0.08 },
      { freq: 220.0, detune: 2, vol: 0.055 },
      { freq: 293.66, detune: -2, vol: 0.035 },
    ];

    droneSpecs.forEach(({ freq, detune, vol }) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(detune, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 2.2);

      osc.connect(gain).connect(this.filterNode);
      osc.start(now);
      this.droneOscs.push(osc);
    });
  }

  private stopDrone() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop(now + 0.55);
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.droneOscs = [];
  }

  // Soft breathy ney-flute / warm atmospheric swell (no sharp bell attack)
  private playWarmPhraseNote(freq: number, volume = 0.085, duration = 4.4, delay = 0) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime + delay;

    const mainOsc = this.ctx.createOscillator();
    mainOsc.type = 'triangle';
    mainOsc.frequency.setValueAtTime(freq * 0.996, now);
    mainOsc.frequency.exponentialRampToValueAtTime(freq, now + 0.55);

    // Subtle warm fifth/octave breath layer
    const softOsc = this.ctx.createOscillator();
    softOsc.type = 'sine';
    softOsc.frequency.setValueAtTime(freq, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 1.15);
    env.gain.linearRampToValueAtTime(volume * 0.65, now + duration * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0004, now + duration);

    const triGain = this.ctx.createGain();
    triGain.gain.setValueAtTime(0.35, now);

    mainOsc.connect(triGain).connect(env);
    softOsc.connect(env);
    env.connect(this.filterNode);

    mainOsc.start(now);
    softOsc.start(now);
    mainOsc.stop(now + duration + 0.1);
    softOsc.stop(now + duration + 0.1);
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
    this.masterGain.gain.linearRampToValueAtTime(0.42, now + 1.8);

    this.startAtmosphericDrone();

    // Gentle welcoming atmospheric swell on curtain open
    this.playWarmPhraseNote(293.66, 0.075, 4.6, 0.2);
    this.playWarmPhraseNote(440.0, 0.065, 4.8, 1.3);

    const tick = () => {
      if (!this.playing) return;
      const note = this.modalNotes[this.phraseStep % this.modalNotes.length];
      this.playWarmPhraseNote(note, 0.075, 4.4);
      this.phraseStep += 1;
    };

    this.timerId = window.setInterval(tick, 3100);
    return true;
  }

  // Soft warm harmonic swell when releasing a Dua Lantern (no bell sound)
  public playLanternChime(): void {
    if (!this.playing || !this.ctx || !this.filterNode) return;
    this.playWarmPhraseNote(349.23, 0.07, 3.6, 0);
    this.playWarmPhraseNote(440.0, 0.065, 4.2, 0.65);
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
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
    this.stopDrone();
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
