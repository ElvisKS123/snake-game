/**
 * ParticleSystem Class
 * Manages particle effects for visual feedback
 * @class ParticleSystem
 */

import { Config } from './Config.js';

/**
 * @typedef {Object} Particle
 * @property {number} x - X position
 * @property {number} y - Y position
 * @property {number} vx - X velocity
 * @property {number} vy - Y velocity
 * @property {number} life - Remaining life (0-1)
 * @property {number} maxLife - Maximum life duration
 * @property {string} color - Particle color
 * @property {number} size - Particle size
 */

export class ParticleSystem {
  /**
   * @constructor
   */
  constructor() {
    /** @type {Particle[]} */
    this.particles = [];
  }

  /**
   * Create explosion effect at position
   * @param {number} x - X position in grid coordinates
   * @param {number} y - Y position in grid coordinates
   * @param {string} color - Particle color
   * @param {number} count - Number of particles
   */
  createExplosion(x, y, color = '#ff0066', count = 15) {
    const centerX = x * Config.GRID_SIZE + Config.GRID_SIZE / 2;
    const centerY = y * Config.GRID_SIZE + Config.GRID_SIZE / 2;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 3;
      
      this.particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: 0.5 + Math.random() * 0.5,
        color: color,
        size: 2 + Math.random() * 3
      });
    }
  }

  /**
   * Create trail effect
   * @param {number} x - X position in grid coordinates
   * @param {number} y - Y position in grid coordinates
   * @param {string} color - Particle color
   */
  createTrail(x, y, color = '#00ff88') {
    const centerX = x * Config.GRID_SIZE + Config.GRID_SIZE / 2;
    const centerY = y * Config.GRID_SIZE + Config.GRID_SIZE / 2;

    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: centerX + (Math.random() - 0.5) * Config.GRID_SIZE,
        y: centerY + (Math.random() - 0.5) * Config.GRID_SIZE,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1,
        maxLife: 0.3,
        color: color,
        size: 1 + Math.random() * 2
      });
    }
  }

  /**
   * Update all particles
   * @param {number} deltaTime - Time since last update in seconds
   */
  update(deltaTime) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];
      
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      // Apply gravity
      particle.vy += 0.1;
      
      // Update life
      particle.life -= deltaTime / particle.maxLife;
      
      // Remove dead particles
      if (particle.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  /**
   * Render all particles
   * @param {CanvasRenderingContext2D} ctx - Canvas context
   */
  render(ctx) {
    for (const particle of this.particles) {
      ctx.save();
      
      // Set alpha based on life
      ctx.globalAlpha = particle.life;
      
      // Draw particle
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    }
  }

  /**
   * Clear all particles
   */
  clear() {
    this.particles = [];
  }

  /**
   * Get particle count
   * @returns {number}
   */
  getCount() {
    return this.particles.length;
  }
}
