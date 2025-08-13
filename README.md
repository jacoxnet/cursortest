# Kaboom.js Platformer Game

A simple 2D platformer game built with [Kaboom.js](https://kaboomjs.com/), featuring a player that can move left/right and jump on platforms using simple square shapes.

## 🎮 Game Features

- **Simple Controls**: Easy-to-use keyboard controls for movement and jumping
- **Physics-Based Gameplay**: Realistic gravity and collision detection
- **Multiple Platforms**: Various platforms at different heights to explore
- **Smooth Camera**: Camera follows the player for better gameplay experience
- **Boundary System**: Player stays within game bounds with automatic reset if they fall

## 🚀 How to Run

1. **Clone or download** this project to your local machine
2. **Open** `index.html` in your web browser
3. **Start playing** immediately - no build process required!

### Requirements
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies needed - Kaboom.js is loaded from CDN

## 🎯 Controls

| Action | Primary Key | Alternative Key |
|--------|-------------|-----------------|
| Move Left | A | Left Arrow |
| Move Right | D | Right Arrow |
| Jump | W | Spacebar |

## 🏗️ Project Structure

```
cursortest/
├── index.html          # Main HTML file
├── game.js            # Game logic and Kaboom.js code
├── prompt.txt         # Original project requirements
└── README.md          # This file
```

## 🎨 Game Elements

### Player
- **Shape**: Green square (32x32 pixels)
- **Physics**: Full physics body with gravity
- **Movement**: Smooth left/right movement
- **Jumping**: Single jump when grounded

### Platforms
- **Ground Platform**: Main platform at the bottom of the screen
- **Floating Platforms**: 4 platforms at various heights
- **Material**: Brown rectangular shapes
- **Physics**: Static bodies for solid collision

### Environment
- **Game Area**: 800x600 pixels
- **Background**: Black background
- **Camera**: Smooth following camera
- **Boundaries**: Invisible walls to keep player in bounds

## 🔧 Technical Details

### Built With
- **Kaboom.js**: Game development framework
- **HTML5 Canvas**: Rendering engine
- **JavaScript**: Game logic and controls

### Physics System
- Gravity affects the player
- Collision detection between player and platforms
- Ground detection for jumping mechanics
- Boundary collision handling

### Performance
- Optimized for smooth 60 FPS gameplay
- Efficient collision detection
- Minimal resource usage

## 🎮 Gameplay

1. **Start**: The player begins at position (100, 100)
2. **Movement**: Use A/D or arrow keys to move horizontally
3. **Jumping**: Press W or Spacebar to jump when on a platform
4. **Exploration**: Jump between platforms to explore the level
5. **Safety**: If you fall off the bottom, you'll respawn at the starting position

## 🛠️ Customization

You can easily modify the game by editing `game.js`:

- **Player Speed**: Change the `SPEED` constant (default: 200)
- **Jump Force**: Modify the `JUMP_FORCE` constant (default: 400)
- **Platforms**: Add or modify platform positions and sizes
- **Colors**: Change the color values for player and platforms
- **Game Size**: Adjust the canvas dimensions in the kaboom initialization

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and add your own features:
- New platform types
- Collectibles
- Enemies
- Multiple levels
- Sound effects
- Visual effects

## 📚 Resources

- [Kaboom.js Documentation](https://kaboomjs.com/doc/intro)
- [Kaboom.js Examples](https://kaboomjs.com/examples)
- [HTML5 Game Development](https://developer.mozilla.org/en-US/docs/Games)

---

**Enjoy playing!** 🎉
