/**
 * Game Class
 * Main game controller and state manager
 */

import { Config } from './Config.js';
import { Snake } from './Snake.js';
import { Food } from './Food.js';
import { Renderer } from './Renderer.js';
import { AudioManager } from './AudioManager.js';
import { ParticleSystem } from './ParticleSystem.js';
import { PerformanceMonitor } from './PerformanceMonitor.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new Renderer(canvas);
    this.snake = new Snake();
    this.food = new Food();
    
    // Advanced features
    this.audioManager = new AudioManager();
    this.particleSystem = new ParticleSystem();
    this.performanceMonitor = new PerformanceMonitor();
    
    // Game state
    this.state = Config.STATES.READY;
    this.score = 0;
    this.highScore = this.loadHighScore();
    this.difficulty = Config.DIFFICULTY.NORMAL;
    this.speed = this.difficulty.speed;
    this.speedIncrement = this.difficulty.speedIncrement;
    this.minSpeed = this.difficulty.minSpeed;
    
    // Statistics
    this.stats = {
      foodEaten: 0,
      moves: 0,
      timePlayed: 0,
      gamesPlayed: 0
    };
    
    // Timing
    this.lastUpdateTime = 0;
    this.lastFrameTime = 0;
    this.animationId = null;
    this.startTime = 0;
    
    // Initial render
    this.render();
  }

  /**
   * Start the game
   */
  start() {
    if (this.state !== Config.STATES.READY) return;
    
    this.state = Config.STATES.PLAYING;
    this.lastUpdateTime = performance.now();
    this.lastFrameTime = performance.now();
    this.startTime = performance.now();
    this.stats.gamesPlayed++;
    
    // Play start sound
    if (Config.FEATURES.audio) {
      this.audioManager.playStart();
    }
    
    this.gameLoop();
  }

  /**
   * Pause the game
   */
  pause() {
    if (this.state !== Config.STATES.PLAYING) return;
    
    this.state = Config.STATES.PAUSED;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    // Play pause sound
    if (Config.FEATURES.audio) {
      this.audioManager.playPause();
    }
    
    this.render();
  }

  /**
   * Resume the game
   */
  resume() {
    if (this.state !== Config.STATES.PAUSED) return;
    
    this.state = Config.STATES.PLAYING;
    this.lastUpdateTime = performance.now();
    this.lastFrameTime = performance.now();
    
    // Play resume sound
    if (Config.FEATURES.audio) {
      this.audioManager.playResume();
    }
    
    this.gameLoop();
  }

  /**
   * Restart the game
   */
  restart() {
    // Cancel current animation
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    // Reset game state
    this.snake.reset();
    this.food.reset(this.snake);
    this.particleSystem.clear();
    this.score = 0;
    this.speed = this.difficulty.speed;
    this.state = Config.STATES.READY;
    this.lastUpdateTime = 0;
    this.lastFrameTime = 0;
    this.startTime = 0;
    this.stats.foodEaten = 0;
    this.stats.moves = 0;
    this.stats.timePlayed = 0;
    
    // Render initial state
    this.render();
  }

  /**
   * Main game loop
   */
  gameLoop() {
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastUpdateTime;
    const frameDelta = (currentTime - this.lastFrameTime) / 1000; // Convert to seconds
    
    // Update performance monitor
    if (Config.FEATURES.performanceMonitor) {
      this.performanceMonitor.update(currentTime);
    }
    
    // Update game state at fixed intervals
    if (deltaTime >= this.speed) {
      this.update();
      this.lastUpdateTime = currentTime;
    }
    
    // Update particles every frame
    if (Config.FEATURES.particles) {
      this.particleSystem.update(frameDelta);
    }
    
    // Render every frame
    this.render(currentTime);
    
    this.lastFrameTime = currentTime;
    
    // Continue loop if playing
    if (this.state === Config.STATES.PLAYING) {
      this.animationId = requestAnimationFrame(() => this.gameLoop());
    }
  }

  /**
   * Update game state
   */
  update() {
    // Move snake
    this.snake.move();
    this.stats.moves++;
    
    // Create trail effect
    if (Config.FEATURES.particles && Math.random() > 0.7) {
      const head = this.snake.getHead();
      this.particleSystem.createTrail(head.x, head.y, Config.COLORS.snake.head);
    }
    
    // Check food collision
    if (this.snake.checkCollision(this.food.getPosition())) {
      this.eatFood();
    }
    
    // Check collisions
    if (this.snake.checkWallCollision() || this.snake.checkSelfCollision()) {
      this.gameOver();
    }
    
    // Update time played
    if (this.startTime > 0) {
      this.stats.timePlayed = Math.floor((performance.now() - this.startTime) / 1000);
    }
  }

  /**
   * Handle food consumption
   */
  eatFood() {
    const foodPos = this.food.getPosition();
    
    // Create particle explosion
    if (Config.FEATURES.particles) {
      this.particleSystem.createExplosion(foodPos.x, foodPos.y, Config.COLORS.food, 20);
    }
    
    // Play eat sound
    if (Config.FEATURES.audio) {
      this.audioManager.playEat();
    }
    
    // Grow snake
    this.snake.move(true);
    
    // Update score and stats
    this.score += Config.POINTS_PER_FOOD;
    this.stats.foodEaten++;
    
    // Update high score
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
    }
    
    // Increase speed based on difficulty
    if (this.speed > this.minSpeed) {
      this.speed = Math.max(
        this.minSpeed,
        this.speed - this.speedIncrement
      );
    }
    
    // Spawn new food
    this.food.spawn(this.snake);
  }

  /**
   * Handle game over
   */
  gameOver() {
    this.state = Config.STATES.GAME_OVER;
    
    // Play game over sound
    if (Config.FEATURES.audio) {
      this.audioManager.playGameOver();
    }
    
    // Create explosion at snake head
    if (Config.FEATURES.particles) {
      const head = this.snake.getHead();
      this.particleSystem.createExplosion(head.x, head.y, Config.COLORS.snake.head, 30);
    }
    
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    this.render();
  }

  /**
   * Change snake direction
   */
  changeDirection(direction) {
    if (this.state === Config.STATES.PLAYING) {
      this.snake.setDirection(direction);
    }
  }

  /**
   * Render the game
   */
  render(time = 0) {
    // Clear canvas
    this.renderer.clear();
    
    // Draw grid
    this.renderer.drawGrid();
    
    // Draw particles
    if (Config.FEATURES.particles) {
      this.particleSystem.render(this.renderer.ctx);
    }
    
    // Draw game entities
    this.renderer.drawSnake(this.snake);
    this.renderer.drawFood(this.food, time);
    
    // Draw score and stats
    this.renderer.drawScore(this.score, this.highScore);
    this.renderer.drawStats(this.stats, this.difficulty.name);
    
    // Draw performance monitor if enabled
    if (Config.FEATURES.performanceMonitor && this.performanceMonitor.isEnabled()) {
      this.renderer.drawPerformance(this.performanceMonitor.getStats());
    }
    
    // Draw overlays based on state
    switch (this.state) {
      case Config.STATES.READY:
        this.renderer.drawOverlay('SNAKE GAME', 'Press SPACE to start');
        break;
      case Config.STATES.PAUSED:
        this.renderer.drawOverlay('PAUSED', 'Press P to resume');
        break;
      case Config.STATES.GAME_OVER:
        this.renderer.drawOverlay(
          'GAME OVER',
          `Final Score: ${this.score} | Press R to restart`
        );
        break;
    }
  }

  /**
   * Load high score from localStorage
   */
  loadHighScore() {
    try {
      const saved = localStorage.getItem(Config.STORAGE_KEYS.highScore);
      return saved ? parseInt(saved, 10) : 0;
    } catch (e) {
      console.warn('Could not load high score:', e);
      return 0;
    }
  }

  /**
   * Save high score to localStorage
   */
  saveHighScore() {
    try {
      localStorage.setItem(Config.STORAGE_KEYS.highScore, this.highScore.toString());
    } catch (e) {
      console.warn('Could not save high score:', e);
    }
  }

  /**
   * Set difficulty level
   * @param {string} level - Difficulty level key
   */
  setDifficulty(level) {
    if (Config.DIFFICULTY[level]) {
      this.difficulty = Config.DIFFICULTY[level];
      this.speed = this.difficulty.speed;
      this.speedIncrement = this.difficulty.speedIncrement;
      this.minSpeed = this.difficulty.minSpeed;
    }
  }
  
  /**
   * Toggle audio
   * @returns {boolean} New audio state
   */
  toggleAudio() {
    return this.audioManager.toggle();
  }
  
  /**
   * Toggle performance monitor
   * @returns {boolean} New monitor state
   */
  togglePerformanceMonitor() {
    return this.performanceMonitor.toggle();
  }

  /**
   * Get current game state
   */
  getState() {
    return {
      state: this.state,
      score: this.score,
      highScore: this.highScore,
      snakeLength: this.snake.getLength(),
      speed: this.speed,
      difficulty: this.difficulty.name,
      stats: this.stats,
      audioEnabled: this.audioManager.isEnabled(),
      particleCount: this.particleSystem.getCount()
    };
  }
}
