/**
 * TouchController Class
 * Manages touch and swipe controls for mobile devices
 * @class TouchController
 */

import { Config } from './Config.js';

export class TouchController {
  /**
   * @constructor
   * @param {Game} game - Game instance
   * @param {HTMLCanvasElement} canvas - Canvas element
   */
  constructor(game, canvas) {
    this.game = game;
    this.canvas = canvas;
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.touchEndX = 0;
    this.touchEndY = 0;
    this.minSwipeDistance = 30;
    
    this.setupEventListeners();
  }

  /**
   * Setup touch event listeners
   * @private
   */
  setupEventListeners() {
    this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
    this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
    this.canvas.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: false });
  }

  /**
   * Handle touch start event
   * @param {TouchEvent} event
   * @private
   */
  handleTouchStart(event) {
    event.preventDefault();
    const touch = event.touches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  /**
   * Handle touch move event
   * @param {TouchEvent} event
   * @private
   */
  handleTouchMove(event) {
    event.preventDefault();
    const touch = event.touches[0];
    this.touchEndX = touch.clientX;
    this.touchEndY = touch.clientY;
  }

  /**
   * Handle touch end event
   * @param {TouchEvent} event
   * @private
   */
  handleTouchEnd(event) {
    event.preventDefault();
    this.handleSwipe();
  }

  /**
   * Process swipe gesture and determine direction
   * @private
   */
  handleSwipe() {
    const deltaX = this.touchEndX - this.touchStartX;
    const deltaY = this.touchEndY - this.touchStartY;
    
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);
    
    // Check if swipe is long enough
    if (absDeltaX < this.minSwipeDistance && absDeltaY < this.minSwipeDistance) {
      // Tap detected - could be used for pause/start
      this.handleTap();
      return;
    }
    
    // Determine swipe direction
    if (absDeltaX > absDeltaY) {
      // Horizontal swipe
      if (deltaX > 0) {
        this.game.changeDirection(Config.DIRECTIONS.RIGHT);
      } else {
        this.game.changeDirection(Config.DIRECTIONS.LEFT);
      }
    } else {
      // Vertical swipe
      if (deltaY > 0) {
        this.game.changeDirection(Config.DIRECTIONS.DOWN);
      } else {
        this.game.changeDirection(Config.DIRECTIONS.UP);
      }
    }
  }

  /**
   * Handle tap gesture
   * @private
   */
  handleTap() {
    if (this.game.state === Config.STATES.READY) {
      this.game.start();
    } else if (this.game.state === Config.STATES.PLAYING) {
      this.game.pause();
    } else if (this.game.state === Config.STATES.PAUSED) {
      this.game.resume();
    } else if (this.game.state === Config.STATES.GAME_OVER) {
      this.game.restart();
    }
  }

  /**
   * Cleanup event listeners
   */
  destroy() {
    this.canvas.removeEventListener('touchstart', this.handleTouchStart);
    this.canvas.removeEventListener('touchmove', this.handleTouchMove);
    this.canvas.removeEventListener('touchend', this.handleTouchEnd);
  }
}
