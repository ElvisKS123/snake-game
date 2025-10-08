/**
 * AudioManager Class
 * Manages game audio and sound effects
 * @class AudioManager
 */

export class AudioManager {
  /**
   * @constructor
   */
  constructor() {
    this.enabled = true;
    this.volume = 0.5;
    this.sounds = {};
    this.audioContext = null;
    this.initialized = false;
    
    // Try to initialize Web Audio API
    this.initAudioContext();
  }

  /**
   * Initialize Web Audio API context
   * @private
   */
  initAudioContext() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioContext = new AudioContext();
        this.initialized = true;
      }
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
    }
  }

  /**
   * Generate a beep sound using Web Audio API
   * @param {number} frequency - Frequency in Hz
   * @param {number} duration - Duration in milliseconds
   * @param {string} type - Oscillator type ('sine', 'square', 'sawtooth', 'triangle')
   * @private
   */
  playTone(frequency, duration, type = 'sine') {
    if (!this.enabled || !this.initialized || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(this.volume * 0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration / 1000);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration / 1000);
    } catch (e) {
      console.warn('Error playing tone:', e);
    }
  }

  /**
   * Play eat sound effect
   */
  playEat() {
    this.playTone(800, 100, 'square');
    setTimeout(() => this.playTone(1000, 80, 'square'), 50);
  }

  /**
   * Play game over sound effect
   */
  playGameOver() {
    this.playTone(200, 150, 'sawtooth');
    setTimeout(() => this.playTone(150, 200, 'sawtooth'), 150);
    setTimeout(() => this.playTone(100, 300, 'sawtooth'), 300);
  }

  /**
   * Play move sound effect (subtle)
   */
  playMove() {
    if (Math.random() > 0.9) { // Only play occasionally
      this.playTone(300, 20, 'sine');
    }
  }

  /**
   * Play start sound effect
   */
  playStart() {
    this.playTone(400, 100, 'triangle');
    setTimeout(() => this.playTone(600, 100, 'triangle'), 100);
    setTimeout(() => this.playTone(800, 150, 'triangle'), 200);
  }

  /**
   * Play pause sound effect
   */
  playPause() {
    this.playTone(600, 150, 'sine');
  }

  /**
   * Play resume sound effect
   */
  playResume() {
    this.playTone(600, 100, 'sine');
    setTimeout(() => this.playTone(800, 100, 'sine'), 100);
  }

  /**
   * Toggle audio on/off
   * @returns {boolean} New enabled state
   */
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  /**
   * Set volume level
   * @param {number} level - Volume level (0-1)
   */
  setVolume(level) {
    this.volume = Math.max(0, Math.min(1, level));
  }

  /**
   * Check if audio is enabled
   * @returns {boolean}
   */
  isEnabled() {
    return this.enabled && this.initialized;
  }
}
