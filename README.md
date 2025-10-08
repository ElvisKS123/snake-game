# Professional Snake Game 🐍

A modern, professional implementation of the classic Snake game built with vanilla JavaScript, HTML5 Canvas, and CSS3. Features advanced game mechanics, particle effects, sound system, and mobile support.

## ✨ Features

### Core Gameplay
- **Clean Architecture**: Separation of concerns with distinct classes for game logic, rendering, and state management
- **Modern UI**: Beautiful gradient design with smooth animations and glassmorphism effects
- **Responsive Controls**: Arrow keys, WASD, and touch/swipe support for mobile devices
- **Score Tracking**: Real-time score display with localStorage high score persistence
- **Game States**: Proper state management (Ready, Playing, Paused, Game Over)
- **Collision Detection**: Robust collision system for walls and self-collision

### Advanced Features
- **🎆 Particle System**: Dynamic particle effects for food consumption, trails, and explosions
- **🔊 Audio Manager**: Web Audio API-based sound effects (eat, game over, pause, resume)
- **⚡ Difficulty Levels**: 4 difficulty modes (Easy, Normal, Hard, Insane) with progressive speed
- **📱 Touch Controls**: Full mobile support with swipe gestures and tap controls
- **📊 Statistics Dashboard**: Real-time stats tracking (food eaten, time played, moves)
- **🚀 Performance Monitor**: Optional FPS and frame time monitoring for debugging
- **🎨 Visual Effects**: Gradient snake body, pulsing food animation, smooth particle rendering
- **♿ Accessibility**: Keyboard navigation, reduced motion support, focus indicators

## Architecture

### Core Components

- **Game.js**: Main game controller and state manager with integrated systems
- **Snake.js**: Snake entity with movement and growth logic
- **Food.js**: Food spawning and collision detection
- **Renderer.js**: Canvas rendering with advanced visual effects
- **InputHandler.js**: Keyboard input management with multi-key support
- **Config.js**: Centralized game configuration with difficulty presets

### Advanced Systems

- **AudioManager.js**: Web Audio API sound generation and management
- **ParticleSystem.js**: Particle effects engine with physics simulation
- **TouchController.js**: Mobile touch and swipe gesture handling
- **PerformanceMonitor.js**: Real-time FPS and performance tracking

### Design Patterns Used

- **Module Pattern**: ES6 modules for clean separation
- **State Pattern**: Game state management (Ready, Playing, Paused, Game Over)
- **Strategy Pattern**: Difficulty level configurations
- **Observer Pattern**: Event-driven input handling
- **Singleton Pattern**: Centralized configuration management

## How to Play

1. Open `index.html` in a modern web browser
2. Press **SPACE** or click **Start Game** to begin
3. Use **Arrow Keys** or **WASD** to control the snake
4. Press **P** to pause/resume
5. Eat food to grow and increase your score
6. Avoid hitting walls or yourself

## 🎮 Controls

### Keyboard
- **Arrow Keys / WASD**: Move snake (Up, Down, Left, Right)
- **SPACE**: Start game
- **P**: Pause/Resume
- **R**: Restart after game over
- **M**: Toggle audio on/off

### Mobile/Touch
- **Swipe**: Change direction (swipe in desired direction)
- **Tap**: Start/Pause/Resume game

### Difficulty Levels
- **Easy**: Slower speed, gentle progression
- **Normal**: Balanced gameplay (default)
- **Hard**: Faster speed, quicker progression
- **Insane**: Maximum speed, rapid progression

## Project Structure

```
snake-game/
├── index.html              # Main HTML file with semantic markup
├── styles.css              # Modern CSS with animations and responsive design
├── js/
│   ├── main.js            # Entry point and initialization
│   ├── Game.js            # Game controller and state manager
│   ├── Snake.js           # Snake entity with collision detection
│   ├── Food.js            # Food spawning system
│   ├── Renderer.js        # Canvas rendering with visual effects
│   ├── InputHandler.js    # Keyboard input management
│   ├── TouchController.js # Mobile touch and swipe controls
│   ├── AudioManager.js    # Web Audio API sound system
│   ├── ParticleSystem.js  # Particle effects engine
│   ├── PerformanceMonitor.js # FPS and performance tracking
│   └── Config.js          # Centralized configuration
└── README.md              # Comprehensive documentation
```

## 🔧 Technical Details

### Technologies
- **Language**: JavaScript (ES6+ with modules)
- **Graphics**: HTML5 Canvas API with 2D context
- **Audio**: Web Audio API for procedural sound generation
- **Styling**: CSS3 with Flexbox, Grid, and animations
- **Storage**: localStorage for high score persistence
- **No Dependencies**: Pure vanilla JavaScript (zero npm packages)

### Performance
- **60 FPS**: Smooth gameplay using requestAnimationFrame
- **Optimized Rendering**: Efficient canvas drawing with minimal redraws
- **Particle System**: Physics-based particle simulation with lifecycle management
- **Memory Management**: Proper cleanup and garbage collection

### Code Quality
- **JSDoc Documentation**: Comprehensive type annotations and documentation
- **Modular Architecture**: ES6 modules with clear separation of concerns
- **Error Handling**: Try-catch blocks for localStorage and audio operations
- **Best Practices**: Clean code, SOLID principles, DRY methodology

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Future Enhancements

- [ ] Power-ups and special items (speed boost, invincibility, etc.)
- [ ] Leaderboard with backend integration
- [ ] Multiple themes and color schemes
- [ ] Multiplayer mode (local or online)
- [ ] Additional game modes (timed, survival, endless)
- [ ] Achievements and unlockables
- [ ] Custom background music tracks

## License

MIT License - Feel free to use and modify

## Author

Built with software engineering best practices
