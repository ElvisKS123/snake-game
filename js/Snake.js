/**
 * Snake Entity Class
 * Handles snake movement, growth, and collision detection
 */

import { Config } from './Config.js';

export class Snake {
  constructor() {
    this.reset();
  }

  /**
   * Reset snake to initial state
   */
  reset() {
    this.body = [];
    this.direction = { ...Config.INITIAL_DIRECTION };
    this.nextDirection = { ...Config.INITIAL_DIRECTION };
    
    // Initialize snake body
    for (let i = 0; i < Config.INITIAL_SNAKE_LENGTH; i++) {
      this.body.push({
        x: Config.INITIAL_POSITION.x - i,
        y: Config.INITIAL_POSITION.y
      });
    }
  }

  /**
   * Get the head position of the snake
   */
  getHead() {
    return this.body[0];
  }

  /**
   * Set the direction for next move
   * Prevents 180-degree turns
   */
  setDirection(newDirection) {
    // Prevent moving in opposite direction
    if (newDirection.x === -this.direction.x && newDirection.y === -this.direction.y) {
      return false;
    }
    
    this.nextDirection = newDirection;
    return true;
  }

  /**
   * Move the snake in current direction
   * @param {boolean} grow - Whether to grow the snake
   */
  move(grow = false) {
    // Update direction
    this.direction = { ...this.nextDirection };
    
    // Calculate new head position
    const head = this.getHead();
    const newHead = {
      x: head.x + this.direction.x,
      y: head.y + this.direction.y
    };
    
    // Add new head
    this.body.unshift(newHead);
    
    // Remove tail if not growing
    if (!grow) {
      this.body.pop();
    }
  }

  /**
   * Check if snake collides with itself
   */
  checkSelfCollision() {
    const head = this.getHead();
    
    // Check collision with body (skip head)
    for (let i = 1; i < this.body.length; i++) {
      if (head.x === this.body[i].x && head.y === this.body[i].y) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Check if snake collides with walls
   */
  checkWallCollision() {
    const head = this.getHead();
    
    return (
      head.x < 0 ||
      head.x >= Config.GRID_COLS ||
      head.y < 0 ||
      head.y >= Config.GRID_ROWS
    );
  }

  /**
   * Check if snake head collides with a position
   */
  checkCollision(position) {
    const head = this.getHead();
    return head.x === position.x && head.y === position.y;
  }

  /**
   * Check if a position overlaps with snake body
   */
  isPositionOnSnake(position) {
    return this.body.some(segment => 
      segment.x === position.x && segment.y === position.y
    );
  }

  /**
   * Get snake length
   */
  getLength() {
    return this.body.length;
  }

  /**
   * Get all body segments
   */
  getBody() {
    return this.body;
  }
}
