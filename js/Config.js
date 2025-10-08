/**
 * Configuration file for the Snake Game
 * Centralized configuration following best practices
 */

export const Config = {
  // Canvas settings
  CANVAS_WIDTH: 600,
  CANVAS_HEIGHT: 600,
  GRID_SIZE: 20,
  
  // Game settings
  INITIAL_SPEED: 100, // milliseconds per frame
  SPEED_INCREMENT: 2, // speed increase per food eaten
  MIN_SPEED: 50, // maximum speed (lower = faster)
  
  // Snake settings
  INITIAL_SNAKE_LENGTH: 3,
  INITIAL_POSITION: { x: 10, y: 10 },
  INITIAL_DIRECTION: { x: 1, y: 0 },
  
  // Colors
  COLORS: {
    background: '#1a1a2e',
    grid: '#16213e',
    snake: {
      head: '#00ff88',
      body: '#00cc6a',
      gradient: true
    },
    food: '#ff0066',
    text: '#ffffff',
    textSecondary: '#a0a0a0',
    overlay: 'rgba(0, 0, 0, 0.7)'
  },
  
  // Scoring
  POINTS_PER_FOOD: 10,
  
  // Storage keys
  STORAGE_KEYS: {
    highScore: 'snakeGame_highScore'
  },
  
  // Game states
  STATES: {
    READY: 'ready',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'gameOver'
  },
  
  // Directions
  DIRECTIONS: {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
  },
  
  // Input keys
  KEYS: {
    ARROW_UP: 'ArrowUp',
    ARROW_DOWN: 'ArrowDown',
    ARROW_LEFT: 'ArrowLeft',
    ARROW_RIGHT: 'ArrowRight',
    W: 'w',
    A: 'a',
    S: 's',
    D: 'd',
    SPACE: ' ',
    P: 'p',
    R: 'r',
    M: 'm' // Toggle audio
  },
  
  // Difficulty levels
  DIFFICULTY: {
    EASY: {
      name: 'Easy',
      speed: 120,
      speedIncrement: 1,
      minSpeed: 70
    },
    NORMAL: {
      name: 'Normal',
      speed: 100,
      speedIncrement: 2,
      minSpeed: 50
    },
    HARD: {
      name: 'Hard',
      speed: 80,
      speedIncrement: 3,
      minSpeed: 30
    },
    INSANE: {
      name: 'Insane',
      speed: 60,
      speedIncrement: 4,
      minSpeed: 20
    }
  },
  
  // Feature flags
  FEATURES: {
    particles: true,
    audio: true,
    performanceMonitor: false,
    touchControls: true
  }
};

// Calculate grid dimensions
Config.GRID_COLS = Config.CANVAS_WIDTH / Config.GRID_SIZE;
Config.GRID_ROWS = Config.CANVAS_HEIGHT / Config.GRID_SIZE;
