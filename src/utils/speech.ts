// Thai Text-to-Speech narration manager using Web Speech API (browser native).
// Tracks active utterance ID so any SpeakButton updates cleanly without overlap.

type Listener = (activeId: string | null) => void;

let activeSpeechId: string | null = null;
const listeners = new Set<Listener>();

function notify(): void {
  listeners.forEach((fn) => fn(activeSpeechId));
}

export function subscribeSpeech(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isSpeechSupported(): boolean {
  try {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      Boolean(window.speechSynthesis) &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  } catch {
    return false;
  }
}

export function stopSpeech(): void {
  try {
    if (isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore SpeechSynthesis errors in restricted WebViews/iframes
  }
  if (activeSpeechId !== null) {
    activeSpeechId = null;
    notify();
  }
}

export function getActiveSpeechId(): string | null {
  return activeSpeechId;
}

function pickThaiVoice(): SpeechSynthesisVoice | null {
  try {
    if (!isSpeechSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    const exact = voices.find((v) => v.lang.toLowerCase() === 'th-th');
    if (exact) return exact;
    const partial = voices.find((v) => v.lang.toLowerCase().startsWith('th'));
    return partial ?? null;
  } catch {
    return null;
  }
}

export function toggleSpeak(id: string, text: string): void {
  if (!isSpeechSupported()) return;

  if (activeSpeechId === id) {
    stopSpeech();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'th-TH';
    utterance.rate = 0.94;
    utterance.pitch = 1.0;

    const thaiVoice = pickThaiVoice();
    if (thaiVoice) {
      utterance.voice = thaiVoice;
    }

    activeSpeechId = id;
    notify();

    utterance.onend = () => {
      if (activeSpeechId === id) {
        activeSpeechId = null;
        notify();
      }
    };
    utterance.onerror = () => {
      if (activeSpeechId === id) {
        activeSpeechId = null;
        notify();
      }
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    activeSpeechId = null;
    notify();
  }
}
