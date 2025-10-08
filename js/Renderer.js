/**
 * Renderer Class
 * Handles all canvas rendering operations
 */

import { Config } from './Config.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    
    // Set canvas dimensions
    this.canvas.width = Config.CANVAS_WIDTH;
    this.canvas.height = Config.CANVAS_HEIGHT;
    
    // Enable image smoothing for better visuals
    this.context.imageSmoothingEnabled = true;
  }
  
  /**
   * Get canvas context for external rendering (particles)
   * @returns {CanvasRenderingContext2D}
   */
  get ctx() {
    return this.context;
  }

  /**
   * Clear the entire canvas
   */
  clear() {
    this.ctx.fillStyle = Config.COLORS.background;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /**
   * Draw grid lines
   */
  drawGrid() {
    this.ctx.strokeStyle = Config.COLORS.grid;
    this.ctx.lineWidth = 0.5;
    
    // Vertical lines
    for (let x = 0; x <= Config.CANVAS_WIDTH; x += Config.GRID_SIZE) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, Config.CANVAS_HEIGHT);
      this.ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= Config.CANVAS_HEIGHT; y += Config.GRID_SIZE) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(Config.CANVAS_WIDTH, y);
      this.ctx.stroke();
    }
  }

  /**
   * Draw the snake with gradient effect
   */
  drawSnake(snake) {
    const body = snake.getBody();
    
    body.forEach((segment, index) => {
      const x = segment.x * Config.GRID_SIZE;
      const y = segment.y * Config.GRID_SIZE;
      
      // Calculate color based on position (gradient effect)
      if (Config.COLORS.snake.gradient) {
        const ratio = index / body.length;
        this.ctx.fillStyle = this.interpolateColor(
          Config.COLORS.snake.head,
          Config.COLORS.snake.body,
          ratio
        );
      } else {
        this.ctx.fillStyle = index === 0 ? 
          Config.COLORS.snake.head : 
          Config.COLORS.snake.body;
      }
      
      // Draw rounded rectangle for snake segment
      this.drawRoundedRect(x + 1, y + 1, Config.GRID_SIZE - 2, Config.GRID_SIZE - 2, 4);
      
      // Add highlight to head
      if (index === 0) {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        this.drawRoundedRect(x + 3, y + 3, Config.GRID_SIZE - 6, Config.GRID_SIZE / 2 - 3, 2);
      }
    });
  }

  /**
   * Draw food with pulsing effect
   */
  drawFood(food, time = 0) {
    const position = food.getPosition();
    const x = position.x * Config.GRID_SIZE;
    const y = position.y * Config.GRID_SIZE;
    const centerX = x + Config.GRID_SIZE / 2;
    const centerY = y + Config.GRID_SIZE / 2;
    
    // Pulsing effect
    const pulse = Math.sin(time * 0.005) * 2 + Config.GRID_SIZE / 2 - 2;
    
    // Draw glow
    const gradient = this.ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, pulse + 4
    );
    gradient.addColorStop(0, Config.COLORS.food);
    gradient.addColorStop(0.5, Config.COLORS.food + '88');
    gradient.addColorStop(1, Config.COLORS.food + '00');
    
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, pulse + 4, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Draw food
    this.ctx.fillStyle = Config.COLORS.food;
    this.ctx.beginPath();
    this.ctx.arc(centerX, centerY, pulse, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Add highlight
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    this.ctx.beginPath();
    this.ctx.arc(centerX - 2, centerY - 2, pulse / 3, 0, Math.PI * 2);
    this.ctx.fill();
  }

  /**
   * Draw text overlay (for game states)
   */
  drawOverlay(text, subtext = '') {
    // Semi-transparent background
    this.ctx.fillStyle = Config.COLORS.overlay;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Main text
    this.ctx.fillStyle = Config.COLORS.text;
    this.ctx.font = 'bold 48px Arial, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(text, this.canvas.width / 2, this.canvas.height / 2 - 30);
    
    // Subtext
    if (subtext) {
      this.ctx.fillStyle = Config.COLORS.textSecondary;
      this.ctx.font = '20px Arial, sans-serif';
      this.ctx.fillText(subtext, this.canvas.width / 2, this.canvas.height / 2 + 30);
    }
  }

  /**
   * Draw score display
   */
  drawScore(score, highScore) {
    this.ctx.fillStyle = Config.COLORS.text;
    this.ctx.font = 'bold 20px Arial, sans-serif';
    this.ctx.textAlign = 'left';
    this.ctx.textBaseline = 'top';
    this.ctx.fillText(`Score: ${score}`, 10, 10);
    
    this.ctx.fillStyle = Config.COLORS.textSecondary;
    this.ctx.font = '16px Arial, sans-serif';
    this.ctx.fillText(`High Score: ${highScore}`, 10, 35);
  }

  /**
   * Draw game statistics
   * @param {Object} stats - Game statistics
   * @param {string} difficulty - Current difficulty level
   */
  drawStats(stats, difficulty) {
    this.ctx.fillStyle = Config.COLORS.textSecondary;
    this.ctx.font = '14px Arial, sans-serif';
    this.ctx.textAlign = 'right';
    this.ctx.textBaseline = 'top';
    
    const x = this.canvas.width - 10;
    let y = 10;
    const lineHeight = 20;
    
    this.ctx.fillText(`Difficulty: ${difficulty}`, x, y);
    y += lineHeight;
    this.ctx.fillText(`Food Eaten: ${stats.foodEaten}`, x, y);
    y += lineHeight;
    this.ctx.fillText(`Time: ${stats.timePlayed}s`, x, y);
  }

  /**
   * Draw performance metrics
   * @param {Object} perfStats - Performance statistics
   */
  drawPerformance(perfStats) {
    this.ctx.fillStyle = 'rgba(255, 255, 0, 0.8)';
    this.ctx.font = '12px monospace';
    this.ctx.textAlign = 'left';
    this.ctx.textBaseline = 'bottom';
    
    const x = 10;
    let y = this.canvas.height - 10;
    const lineHeight = 15;
    
    this.ctx.fillText(`FPS: ${perfStats.fps}`, x, y);
    y -= lineHeight;
    this.ctx.fillText(`Avg Frame: ${perfStats.avgFrameTime}ms`, x, y);
  }

  /**
   * Helper: Draw rounded rectangle
   */
  drawRoundedRect(x, y, width, height, radius) {
    this.ctx.beginPath();
    this.ctx.moveTo(x + radius, y);
    this.ctx.lineTo(x + width - radius, y);
    this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    this.ctx.lineTo(x + width, y + height - radius);
    this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    this.ctx.lineTo(x + radius, y + height);
    this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    this.ctx.lineTo(x, y + radius);
    this.ctx.quadraticCurveTo(x, y, x + radius, y);
    this.ctx.closePath();
    this.ctx.fill();
  }

  /**
   * Helper: Interpolate between two hex colors
   */
  interpolateColor(color1, color2, ratio) {
    const hex = (color) => {
      const c = color.replace('#', '');
      return {
        r: parseInt(c.substr(0, 2), 16),
        g: parseInt(c.substr(2, 2), 16),
        b: parseInt(c.substr(4, 2), 16)
      };
    };
    
    const c1 = hex(color1);
    const c2 = hex(color2);
    
    const r = Math.round(c1.r + (c2.r - c1.r) * ratio);
    const g = Math.round(c1.g + (c2.g - c1.g) * ratio);
    const b = Math.round(c1.b + (c2.b - c1.b) * ratio);
    
    return `rgb(${r}, ${g}, ${b})`;
  }

}
