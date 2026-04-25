type HapticType = 'light' | 'medium' | 'success';

const patterns: Record<HapticType, number | number[]> = {
  light: 10,
  medium: 25,
  success: [15, 50, 30],
};

export function triggerHaptic(type: HapticType): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(patterns[type]);
  }
}
