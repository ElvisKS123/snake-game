/**
 * Professional Snake Game - Main Entry Point
 * 
 * This is the main initialization module for the Snake Game.
 * It handles DOM setup, game initialization, and event binding.
 * 
 * Features:
 * - Modular ES6 architecture
 * - Touch and keyboard controls
 * - Audio system with Web Audio API
 * - Particle effects engine
 * - Performance monitoring
 * - Error handling and graceful degradation
 * 
 * @module main
 * @author KB
 * @version 2.0.0
 */

import { Game } from './Game.js';
import { InputHandler } from './InputHandler.js';
import { TouchController } from './TouchController.js';
import { Config } from './Config.js';

/**
 * Initialize the game when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    // Get canvas element
    const canvas = document.getElementById('gameCanvas');
    
    if (!canvas) {
      throw new Error('Canvas element not found! Please ensure index.html contains a canvas with id="gameCanvas"');
    }
    
    // Initialize game with error handling
    const game = new Game(canvas);
    
    // Initialize input handler
    const inputHandler = new InputHandler(game);
    
    // Initialize touch controls for mobile
    let touchController = null;
    if (Config.FEATURES.touchControls) {
      touchController = new TouchController(game, canvas);
    }
    
    // Setup UI button handlers
    setupUIHandlers(game);
    
    // Setup difficulty selector
    setupDifficultySelector(game);
    
    // Setup stats update loop
    setupStatsUpdater(game);
    
    // Store game instance globally for debugging
    window.game = game;
    
    // Log game initialization
    console.log('%c🐍 Snake Game initialized successfully!', 'color: #00ff88; font-size: 16px; font-weight: bold;');
    console.log('%cControls:', 'color: #00ffff; font-weight: bold;');
    console.log('  • Arrow Keys or WASD: Move');
    console.log('  • SPACE: Start game');
    console.log('  • P: Pause/Resume');
    console.log('  • R: Restart');
    console.log('  • M: Toggle audio');
    console.log('%cAdvanced Features:', 'color: #00ffff; font-weight: bold;');
    console.log('  • Particle Effects: ' + (Config.FEATURES.particles ? '✅' : '❌'));
    console.log('  • Audio System: ' + (game.audioManager.isEnabled() ? '✅' : '❌'));
    console.log('  • Touch Controls: ' + (Config.FEATURES.touchControls ? '✅' : '❌'));
    console.log('  • Performance Monitor: ' + (Config.FEATURES.performanceMonitor ? '✅' : '❌'));
    
  } catch (error) {
    console.error('Failed to initialize game:', error);
    displayErrorMessage(error.message);
  }
});

/**
 * Setup UI button event handlers
 */
function setupUIHandlers(game) {
  // Start button
  const startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (game.state === 'ready') {
        game.start();
      }
    });
  }
  
  // Pause button
  const pauseBtn = document.getElementById('pauseBtn');
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      if (game.state === 'playing') {
        game.pause();
      } else if (game.state === 'paused') {
        game.resume();
      }
    });
  }
  
  // Restart button
  const restartBtn = document.getElementById('restartBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      game.restart();
    });
  }
}

/**
 * Setup difficulty selector
 */
function setupDifficultySelector(game) {
  // Create difficulty buttons dynamically if they don't exist
  const difficultyContainer = document.getElementById('difficultyContainer');
  if (difficultyContainer) {
    const difficulties = ['EASY', 'NORMAL', 'HARD', 'INSANE'];
    difficulties.forEach(level => {
      const btn = document.createElement('button');
      btn.textContent = level;
      btn.className = 'difficulty-btn';
      if (level === 'NORMAL') btn.classList.add('active');
      btn.addEventListener('click', () => {
        game.setDifficulty(level);
        // Update active state
        difficultyContainer.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Update difficulty display
        updateStatsDisplay(game);
      });
      difficultyContainer.appendChild(btn);
    });
  }
}

/**
 * Setup stats updater - updates external stat displays
 */
function setupStatsUpdater(game) {
  // Update stats display initially
  updateStatsDisplay(game);
  
  // Update stats display every 100ms
  setInterval(() => {
    updateStatsDisplay(game);
  }, 100);
}

/**
 * Update the external stats display
 */
function updateStatsDisplay(game) {
  const state = game.getState();
  
  // Update score
  const scoreDisplay = document.getElementById('scoreDisplay');
  if (scoreDisplay) {
    scoreDisplay.textContent = state.score;
  }
  
  // Update high score
  const highScoreDisplay = document.getElementById('highScoreDisplay');
  if (highScoreDisplay) {
    highScoreDisplay.textContent = state.highScore;
  }
  
  // Update difficulty
  const difficultyDisplay = document.getElementById('difficultyDisplay');
  if (difficultyDisplay) {
    difficultyDisplay.textContent = state.difficulty;
  }
  
  // Update time
  const timeDisplay = document.getElementById('timeDisplay');
  if (timeDisplay) {
    timeDisplay.textContent = state.stats.timePlayed + 's';
  }
}

// Handle window visibility changes (pause when tab is hidden)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Optionally pause game when tab is hidden
    // Uncomment if desired:
    // if (game && game.state === 'playing') {
    //   game.pause();
    // }
  }
});

// Prevent context menu on canvas
document.getElementById('gameCanvas')?.addEventListener('contextmenu', (e) => {
  e.preventDefault();
});

/**
 * Display error message to user
 * @param {string} message - Error message to display
 */
function displayErrorMessage(message) {
  const container = document.querySelector('.container');
  if (container) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      background: rgba(255, 0, 102, 0.2);
      border: 2px solid #ff0066;
      border-radius: 8px;
      padding: 20px;
      margin: 20px;
      color: #ffffff;
      text-align: center;
    `;
    errorDiv.innerHTML = `
      <h2 style="color: #ff0066; margin-bottom: 10px;">⚠️ Error</h2>
      <p>${message}</p>
      <p style="margin-top: 10px; font-size: 0.9em; opacity: 0.8;">
        Please refresh the page or check the console for more details.
      </p>
    `;
    container.insertBefore(errorDiv, container.firstChild);
  }
}

// Export for debugging and external access
if (typeof window !== 'undefined') {
  window.snakeGame = {
    version: '2.0.0',
    getState: () => window.game ? window.game.getState() : null,
    toggleAudio: () => window.game ? window.game.toggleAudio() : false,
    togglePerformance: () => window.game ? window.game.togglePerformanceMonitor() : false,
    setDifficulty: (level) => window.game ? window.game.setDifficulty(level) : null
  };
  
  console.log('%cDebug API available:', 'color: #ffd700; font-weight: bold;');
  console.log('  window.snakeGame.getState() - Get current game state');
  console.log('  window.snakeGame.toggleAudio() - Toggle audio');
  console.log('  window.snakeGame.togglePerformance() - Toggle performance monitor');
  console.log('  window.snakeGame.setDifficulty(level) - Set difficulty (EASY, NORMAL, HARD, INSANE)');
}
