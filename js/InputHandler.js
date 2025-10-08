/**
 * InputHandler Class
 * Manages keyboard input and event handling
 */

import { Config } from './Config.js';

export class InputHandler {
  constructor(game) {
    this.game = game;
    this.setupEventListeners();
  }

  /**
   * Setup keyboard event listeners
   */
  setupEventListeners() {
    document.addEventListener('keydown', (e) => this.handleKeyDown(e));
  }

  /**
   * Handle keydown events
   */
  handleKeyDown(event) {
    const key = event.key;
    
    // Prevent default behavior for game keys
    if (this.isGameKey(key)) {
      event.preventDefault();
    }
    
    // Handle direction keys
    if (this.game.state === Config.STATES.PLAYING) {
      this.handleDirectionInput(key);
    }
    
    // Handle game control keys
    this.handleControlInput(key);
  }

  /**
   * Handle direction input
   */
  handleDirectionInput(key) {
    let direction = null;
    
    switch (key) {
      case Config.KEYS.ARROW_UP:
      case Config.KEYS.W:
        direction = Config.DIRECTIONS.UP;
        break;
      case Config.KEYS.ARROW_DOWN:
      case Config.KEYS.S:
        direction = Config.DIRECTIONS.DOWN;
        break;
      case Config.KEYS.ARROW_LEFT:
      case Config.KEYS.A:
        direction = Config.DIRECTIONS.LEFT;
        break;
      case Config.KEYS.ARROW_RIGHT:
      case Config.KEYS.D:
        direction = Config.DIRECTIONS.RIGHT;
        break;
    }
    
    if (direction) {
      this.game.changeDirection(direction);
    }
  }

  /**
   * Handle control input (start, pause, restart)
   */
  handleControlInput(key) {
    switch (key) {
      case Config.KEYS.SPACE:
        if (this.game.state === Config.STATES.READY) {
          this.game.start();
        }
        break;
      case Config.KEYS.P:
        if (this.game.state === Config.STATES.PLAYING) {
          this.game.pause();
        } else if (this.game.state === Config.STATES.PAUSED) {
          this.game.resume();
        }
        break;
      case Config.KEYS.R:
        if (this.game.state === Config.STATES.GAME_OVER) {
          this.game.restart();
        }
        break;
      case Config.KEYS.M:
        // Toggle audio
        const audioEnabled = this.game.toggleAudio();
        console.log(`Audio ${audioEnabled ? 'enabled' : 'disabled'}`);
        break;
    }
  }

  /**
   * Check if key is a game control key
   */
  isGameKey(key) {
    const gameKeys = [
      Config.KEYS.ARROW_UP,
      Config.KEYS.ARROW_DOWN,
      Config.KEYS.ARROW_LEFT,
      Config.KEYS.ARROW_RIGHT,
      Config.KEYS.W,
      Config.KEYS.A,
      Config.KEYS.S,
      Config.KEYS.D,
      Config.KEYS.SPACE,
      Config.KEYS.P,
      Config.KEYS.R,
      Config.KEYS.M
    ];
    
    return gameKeys.includes(key);
  }

  /**
   * Cleanup event listeners
   */
  destroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
  }
}
