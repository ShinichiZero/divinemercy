export function playSoftBell(audioContext: AudioContext | null, volume: number = 0.5) {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  // A soft, bell-like wave
  oscillator.type = 'sine';
  // Note: D5 or specific frequency
  oscillator.frequency.setValueAtTime(587.33, audioContext.currentTime);

  // Envelope
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.05);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 2.5);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 3);
}
