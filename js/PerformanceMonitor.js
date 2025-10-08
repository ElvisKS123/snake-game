/**
 * PerformanceMonitor Class
 * Monitors and tracks game performance metrics
 * @class PerformanceMonitor
 */

export class PerformanceMonitor {
  /**
   * @constructor
   */
  constructor() {
    this.fps = 0;
    this.frameCount = 0;
    this.lastTime = performance.now();
    this.fpsUpdateInterval = 1000; // Update FPS every second
    this.lastFpsUpdate = performance.now();
    this.frameTimes = [];
    this.maxFrameTimeSamples = 60;
    this.enabled = false;
  }

  /**
   * Update performance metrics
   * @param {number} currentTime - Current timestamp
   */
  update(currentTime) {
    if (!this.enabled) return;

    this.frameCount++;
    
    // Calculate frame time
    const frameTime = currentTime - this.lastTime;
    this.frameTimes.push(frameTime);
    
    // Keep only recent samples
    if (this.frameTimes.length > this.maxFrameTimeSamples) {
      this.frameTimes.shift();
    }
    
    // Update FPS
    const timeSinceLastUpdate = currentTime - this.lastFpsUpdate;
    if (timeSinceLastUpdate >= this.fpsUpdateInterval) {
      this.fps = Math.round((this.frameCount * 1000) / timeSinceLastUpdate);
      this.frameCount = 0;
      this.lastFpsUpdate = currentTime;
    }
    
    this.lastTime = currentTime;
  }

  /**
   * Get current FPS
   * @returns {number}
   */
  getFPS() {
    return this.fps;
  }

  /**
   * Get average frame time
   * @returns {number}
   */
  getAverageFrameTime() {
    if (this.frameTimes.length === 0) return 0;
    const sum = this.frameTimes.reduce((a, b) => a + b, 0);
    return sum / this.frameTimes.length;
  }

  /**
   * Get performance stats
   * @returns {Object}
   */
  getStats() {
    return {
      fps: this.fps,
      avgFrameTime: this.getAverageFrameTime().toFixed(2),
      minFrameTime: Math.min(...this.frameTimes).toFixed(2),
      maxFrameTime: Math.max(...this.frameTimes).toFixed(2)
    };
  }

  /**
   * Toggle performance monitoring
   * @returns {boolean}
   */
  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  /**
   * Reset metrics
   */
  reset() {
    this.fps = 0;
    this.frameCount = 0;
    this.frameTimes = [];
    this.lastTime = performance.now();
    this.lastFpsUpdate = performance.now();
  }

  /**
   * Check if monitoring is enabled
   * @returns {boolean}
   */
  isEnabled() {
    return this.enabled;
  }
}
