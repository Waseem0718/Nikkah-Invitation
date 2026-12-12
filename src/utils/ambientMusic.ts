// Calm, light, and uplifting warm string-based wedding soundscape.
// Uses a joyful G-Major pentatonic/major-9th palette with soft traditional plucked strings
// (qanun/oud-inspired) over airy, warm bowed-string chord swells. Zero bells or sad minor tones.

class AmbientMusicController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private playing = false;
  private step = 0;

  // Radiant, light G-Major / Major-9th melodic phrases (Hz) — joyful & peaceful
  private readonly stringMelody = [
    392.0, // G4
    440.0, // A4
    493.88, // B4
    587.33, // D5
    659.25, // E5
    587.33, // D5
    493.88, // B4
    440.0, // A4
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    493.88, // B4
    392.0, // G4
  ];

  // Warm, uplifting major chord progressions for the light bowed-string bed (G -> Cmaj7 -> Em7 -> Dadd9)
  private readonly stringChords = [
    [196.0, 246.94, 293.66], // G major (G3, B3, D4)
    [261.63, 329.63, 392.0], // C major (C4, E4, G4)
    [164.81, 246.94, 293.66], // Em7 light lift (E3, B3, D4)
    [146.83, 220.0, 293.66], // D5/add9 warm resolution (D3, A3, D4)
  ];

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.setValueAtTime(1650, this.ctx.currentTime);
      this.warmthFilter.Q.setValueAtTime(0.5, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      this.warmthFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  // Soft, woody traditional plucked string (qanun / oud / acoustic harp character)
  private playPluckedString(freq: number, volume = 0.09, duration = 2.4, delay = 0) {
    if (!this.ctx || !this.warmthFilter) return;
    const now = this.ctx.currentTime + delay;

    const stringFilter = this.ctx.createBiquadFilter();
    stringFilter.type = 'lowpass';
    stringFilter.frequency.setValueAtTime(freq * 4.2, now);
    stringFilter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 320), now + duration * 0.85);

    const oscBody = this.ctx.createOscillator();
    oscBody.type = 'triangle';
    oscBody.frequency.setValueAtTime(freq, now);

    const oscPluck = this.ctx.createOscillator();
    oscPluck.type = 'sawtooth';
    oscPluck.frequency.setValueAtTime(freq, now);
    oscPluck.detune.setValueAtTime(2.5, now);

    const pluckMix = this.ctx.createGain();
    pluckMix.gain.setValueAtTime(0.22, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.018);
    env.gain.exponentialRampToValueAtTime(volume * 0.35, now + 0.45);
    env.gain.exponentialRampToValueAtTime(0.0004, now + duration);

    oscBody.connect(stringFilter);
    oscPluck.connect(pluckMix).connect(stringFilter);
    stringFilter.connect(env).connect(this.warmthFilter);

    oscBody.start(now);
    oscPluck.start(now);
    oscBody.stop(now + duration + 0.08);
    oscPluck.stop(now + duration + 0.08);
  }

  // Light, airy bowed-string chord swell (warm, celebratory background cushion)
  private playWarmStringChord(freqs: number[]) {
    if (!this.ctx || !this.warmthFilter) return;
    const now = this.ctx.currentTime;
    const duration = 5.4;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.warmthFilter) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -3 : 3, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 1.5);
      gain.gain.linearRampToValueAtTime(0.025, now + 3.6);
      gain.gain.exponentialRampToValueAtTime(0.0004, now + duration);

      osc.connect(gain).connect(this.warmthFilter);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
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
    this.masterGain.gain.linearRampToValueAtTime(0.45, now + 1.1);

    // Light, joyful ascending string strum on opening
    this.playWarmStringChord(this.stringChords[0]);
    this.playPluckedString(392.0, 0.08, 2.6, 0.05);
    this.playPluckedString(493.88, 0.08, 2.6, 0.24);
    this.playPluckedString(587.33, 0.085, 2.8, 0.44);
    this.playPluckedString(783.99, 0.075, 3.0, 0.68);

    const tick = () => {
      if (!this.playing) return;
      const note = this.stringMelody[this.step % this.stringMelody.length];
      if (this.step % 4 === 0) {
        const chord = this.stringChords[Math.floor(this.step / 4) % this.stringChords.length];
        this.playWarmStringChord(chord);
      }
      this.playPluckedString(note, 0.085, 2.4);
      this.step += 1;
    };

    this.timerId = window.setInterval(tick, 1250);
    return true;
  }

  // Warm joyful string flourish when releasing a Dua Lantern
  public playLanternChime(): void {
    if (!this.playing || !this.ctx || !this.warmthFilter) return;
    this.playPluckedString(493.88, 0.085, 2.5, 0);
    this.playPluckedString(587.33, 0.085, 2.6, 0.16);
    this.playPluckedString(783.99, 0.09, 3.0, 0.34);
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
