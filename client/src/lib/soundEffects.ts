/**
 * Sound Effects Manager for Monopoly Game
 * Uses Web Audio API to generate simple sound effects
 */

class SoundEffectManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioContextClass();
    } catch (e) {
      console.warn("Web Audio API not supported");
      this.enabled = false;
    }
  }

  private playTone(frequency: number, duration: number, volume: number = 0.3) {
    if (!this.enabled || !this.audioContext) return;

    const now = this.audioContext.currentTime;
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(volume, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  /**
   * Play dice roll sound - ascending tones
   */
  diceRoll() {
    if (!this.enabled) return;
    this.playTone(400, 0.1, 0.2);
    setTimeout(() => this.playTone(600, 0.1, 0.2), 100);
    setTimeout(() => this.playTone(800, 0.15, 0.2), 200);
  }

  /**
   * Play coin sound - metallic ding
   */
  coin() {
    if (!this.enabled) return;
    this.playTone(800, 0.1, 0.15);
    setTimeout(() => this.playTone(600, 0.08, 0.1), 50);
  }

  /**
   * Play money collection sound
   */
  moneyCollection() {
    if (!this.enabled) return;
    this.playTone(523, 0.1, 0.2);
    setTimeout(() => this.playTone(659, 0.1, 0.2), 100);
    setTimeout(() => this.playTone(784, 0.15, 0.2), 200);
  }

  /**
   * Play property purchase sound
   */
  propertyPurchase() {
    if (!this.enabled) return;
    this.playTone(440, 0.1, 0.2);
    setTimeout(() => this.playTone(554, 0.1, 0.2), 100);
    setTimeout(() => this.playTone(659, 0.2, 0.2), 200);
  }

  /**
   * Play rent payment sound - descending
   */
  rentPayment() {
    if (!this.enabled) return;
    this.playTone(800, 0.1, 0.2);
    setTimeout(() => this.playTone(600, 0.1, 0.2), 100);
    setTimeout(() => this.playTone(400, 0.15, 0.2), 200);
  }

  /**
   * Play card draw sound
   */
  cardDraw() {
    if (!this.enabled) return;
    this.playTone(523, 0.08, 0.15);
    setTimeout(() => this.playTone(659, 0.12, 0.15), 80);
  }

  /**
   * Play jail sound - alarm
   */
  jailAlarm() {
    if (!this.enabled) return;
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playTone(800, 0.1, 0.25), i * 150);
      setTimeout(() => this.playTone(600, 0.1, 0.25), i * 150 + 75);
    }
  }

  /**
   * Play victory sound - triumphant
   */
  victory() {
    if (!this.enabled) return;
    const frequencies = [523, 659, 784, 1047]; // C, E, G, C (higher)
    frequencies.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, 0.3, 0.25), idx * 200);
    });
  }

  /**
   * Play error/negative sound
   */
  error() {
    if (!this.enabled) return;
    this.playTone(200, 0.1, 0.2);
    setTimeout(() => this.playTone(150, 0.15, 0.2), 100);
  }

  /**
   * Toggle sound effects on/off
   */
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  /**
   * Check if sounds are enabled
   */
  isEnabled() {
    return this.enabled;
  }
}

export const soundEffects = new SoundEffectManager();
