// Web Audio API synthesized sound engine — zero external audio files required.
// Handles lazy AudioContext creation and AudioContext.resume() smoothly on Chrome, Edge, iOS, and Android.

const MUTE_STORAGE_KEY = 'sukhothai_audio_muted_v1';

let audioCtx: AudioContext | null = null;
let mutedState = false;

try {
  const saved = localStorage.getItem(MUTE_STORAGE_KEY);
  if (saved === 'true') mutedState = true;
} catch {
  // Ignore storage access errors
}

function getAudioContext(): AudioContext | null {
  try {
    if (typeof window === 'undefined') return null;
    const AudioCtxCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtxCtor) return null;

    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new AudioCtxCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {
        // Silently ignore autoplay rejections until next user gesture
      });
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function unlockAudio(): void {
  getAudioContext();
}

export function isSoundMuted(): boolean {
  return mutedState;
}

export function setSoundMuted(muted: boolean): void {
  mutedState = muted;
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
  } catch {
    // Ignore storage access errors
  }
}

export function toggleSoundMuted(): boolean {
  setSoundMuted(!mutedState);
  if (!mutedState) {
    playSoftTap();
  }
  return mutedState;
}

/**
 * Bright, airy sparkle/chime ascending arpeggio (~0.48s) for correct answers.
 */
export function playCorrectSound(): void {
  if (mutedState) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [
      { freq: 1046.5, start: 0.0, dur: 0.24, gain: 0.14 }, // C6
      { freq: 1318.51, start: 0.08, dur: 0.26, gain: 0.15 }, // E6
      { freq: 1567.98, start: 0.16, dur: 0.30, gain: 0.16 }, // G6
      { freq: 2093.0, start: 0.25, dur: 0.34, gain: 0.13 }, // C7 sparkle tail
    ];

    notes.forEach(({ freq, start, dur, gain }) => {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const env = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now + start);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, now + start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(4800, now + start);

      env.gain.setValueAtTime(0.0001, now + start);
      env.gain.linearRampToValueAtTime(gain, now + start + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

      osc.connect(filter);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(filter);
      filter.connect(env);
      env.connect(ctx.destination);

      osc.start(now + start);
      harmonic.start(now + start);
      osc.stop(now + start + dur + 0.02);
      harmonic.stop(now + start + dur + 0.02);
    });
  } catch {
    // Never let audio errors interrupt quiz flow
  }
}

/**
 * Soft, warm low tone (~0.25s) for wrong answers — gentle and non-stressful.
 */
export function playWrongSound(): void {
  if (mutedState) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(265, now);
    osc.frequency.exponentialRampToValueAtTime(205, now + 0.22);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.27);
  } catch {
    // Never let audio errors interrupt quiz flow
  }
}

/**
 * Subtle tactile tap sound for UI selections.
 */
export function playSoftTap(): void {
  if (mutedState) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.05);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.045, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(env);
    env.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  } catch {
    // Never let audio errors interrupt interactions
  }
}

/**
 * Warm celebratory chord chime when finishing a lesson practice or quiz.
 */
export function playCompleteChime(): void {
  if (mutedState) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chord.forEach((freq, idx) => {
      const start = idx * 0.065;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);

      env.gain.setValueAtTime(0.0001, now + start);
      env.gain.linearRampToValueAtTime(0.11, now + start + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + start + 0.55);

      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + 0.58);
    });
  } catch {
    // Never let audio errors interrupt quiz completion
  }
}
