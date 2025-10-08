/**
 * Food Entity Class
 * Handles food spawning and positioning
 */

import { Config } from './Config.js';

export class Food {
  constructor() {
    this.position = null;
    this.spawn();
  }

  /**
   * Spawn food at a random position
   * @param {Snake} snake - Snake instance to avoid spawning on
   */
  spawn(snake = null) {
    let newPosition;
    let attempts = 0;
    const maxAttempts = 100;
    
    do {
      newPosition = {
        x: Math.floor(Math.random() * Config.GRID_COLS),
        y: Math.floor(Math.random() * Config.GRID_ROWS)
      };
      attempts++;
      
      // Prevent infinite loop if board is full
      if (attempts >= maxAttempts) {
        break;
      }
    } while (snake && snake.isPositionOnSnake(newPosition));
    
    this.position = newPosition;
  }

  /**
   * Get current food position
   */
  getPosition() {
    return this.position;
  }

  /**
   * Check if food is at a specific position
   */
  isAt(position) {
    return (
      this.position.x === position.x &&
      this.position.y === position.y
    );
  }

  /**
   * Reset food (respawn)
   */
  reset(snake = null) {
    this.spawn(snake);
  }
}
