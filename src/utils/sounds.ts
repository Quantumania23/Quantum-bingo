let ctx: AudioContext | null = null;

function getContext(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
  }
  return ctx;
}

function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', gain = 0.12): void {
  try {
    const ac = getContext();
    if (ac.state === 'suspended') {
      void ac.resume();
    }
    const osc = ac.createOscillator();
    const vol = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ac.currentTime);
    vol.gain.setValueAtTime(gain, ac.currentTime);
    vol.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    osc.connect(vol);
    vol.connect(ac.destination);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + duration);
  } catch {
    // Audio not available — silently ignore
  }
}

export function playTapSound(): void {
  const freq = 600 + Math.random() * 200; // slight variation
  playTone(freq, 0.06, 'sine', 0.1);
}

export function playUntapSound(): void {
  playTone(400, 0.08, 'sine', 0.06);
}

export function playBingoSound(): void {
  const ac = getContext();
  const notes = [523, 659, 784, 1047]; // C5 E5 G5 C6
  notes.forEach((freq, i) => {
    const delay = i * 0.12;
    try {
      const osc = ac.createOscillator();
      const vol = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ac.currentTime + delay);
      vol.gain.setValueAtTime(0.15, ac.currentTime + delay);
      vol.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + 0.3);
      osc.connect(vol);
      vol.connect(ac.destination);
      osc.start(ac.currentTime + delay);
      osc.stop(ac.currentTime + delay + 0.3);
    } catch {
      // silently ignore
    }
  });
}
