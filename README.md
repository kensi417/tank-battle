# Tank Battle Game

A classic arcade-style tank battle game built with HTML5 Canvas, CSS3, and JavaScript.

![Tank Battle Screenshot](https://via.placeholder.com/800x400/0c2461/ffffff?text=Tank+Battle+Game)

## Features

- **Smooth Tank Controls**: Move your tank with WASD or arrow keys
- **Real-time Combat**: Shoot enemy tanks with spacebar
- **Multiple Difficulty Levels**: Easy, Medium, and Hard modes
- **Power-up System**: Collect health, ammo, and shield bonuses
- **Progressive Levels**: Enemy count and difficulty increase each level
- **Interactive UI**: Real-time stats and minimap display
- **Responsive Design**: Play on desktop or tablet
- **Sound Controls**: Toggle sound effects on/off

## How to Play

1. **Start the Game**: Click the "Start Game" button
2. **Move Your Tank**: Use WASD or arrow keys to navigate
3. **Shoot Enemies**: Press spacebar to fire your cannon
4. **Avoid Enemy Fire**: Dodge bullets from enemy tanks
5. **Collect Power-ups**: Grab health, ammo, and shield bonuses
6. **Destroy All Enemies**: Clear each level to advance
7. **Survive**: Don't let your health reach zero!

## Controls

| Key | Action |
|-----|--------|
| **W / ↑** | Move Up |
| **A / ←** | Move Left |
| **S / ↓** | Move Down |
| **D / →** | Move Right |
| **Spacebar** | Fire Cannon |
| **P** | Pause/Resume Game |
| **R** | Restart Game |

## Game Elements

### Player Tank
- **Color**: Blue with yellow turret
- **Health**: 100 (displayed in stats panel)
- **Ammo**: 30 shots (replenished with power-ups)
- **Special**: Temporary invulnerability after being hit

### Enemy Tanks
- **Color**: Red with pink turret
- **Behavior**: Patrol randomly and shoot at player
- **Difficulty**: Speed and health increase with difficulty level

### Power-ups
- **Health** (♥): Restores 30 health points
- **Ammo** (⚡): Adds 20 bullets to your ammo count
- **Shield** (🛡️): Grants 3 seconds of invulnerability

### Obstacles
- Gray brick walls that block bullets and tank movement
- Use them for cover against enemy fire

## Difficulty Levels

### Easy
- 3 enemy tanks per level
- Slow enemy movement and firing rate
- High power-up spawn chance

### Medium (Default)
- 5 enemy tanks per level
- Moderate enemy movement and firing rate
- Medium power-up spawn chance

### Hard
- 7 enemy tanks per level
- Fast enemy movement and rapid firing
- Low power-up spawn chance

## Scoring System

- **Destroy Enemy Tank**: +100 points × current level
- **Level Completion**: Bonus points based on remaining health
- **Higher Difficulty**: Score multiplier applied

## Installation

No installation required! This is a web-based game that runs directly in your browser.

1. Download or clone this repository:
   ```bash
   git clone https://github.com/yourusername/tank-battle.git
   ```

2. Open `index.html` in your web browser

3. Start playing!

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Opera 50+

## Technical Details

### Built With
- **HTML5 Canvas**: For game rendering and graphics
- **CSS3**: For styling and animations
- **Vanilla JavaScript**: For game logic and interactivity
- **Font Awesome**: For icons
- **Google Fonts**: For typography

### Game Architecture
- Object-oriented design with separate entities for tanks, bullets, and power-ups
- Game loop using `requestAnimationFrame` for smooth animations
- Collision detection using bounding box and circle collision algorithms
- Event-driven input handling for keyboard and mouse controls

### File Structure
```
tank-battle/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── game.js             # Game logic and JavaScript
├── README.md           # This file
└── assets/             # (Optional) For images and sounds
```

## Future Enhancements

Planned features for future versions:

1. **Multiplayer Mode**: Play against friends online
2. **More Tank Types**: Different tanks with unique abilities
3. **Campaign Mode**: Story-driven missions with objectives
4. **Sound Effects**: Immersive audio for shooting, explosions, etc.
5. **Leaderboard**: Track high scores across players
6. **Mobile Touch Controls**: Optimized for touchscreen devices
7. **More Power-ups**: Additional bonuses like rapid fire, homing missiles, etc.

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Setup
1. Clone the repository
2. Open `index.html` in your browser
3. Edit files in your preferred code editor
4. Refresh browser to see changes

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by classic tank battle games like Battle City and Tank 1990
- Thanks to the developers of HTML5 Canvas for making browser gaming possible
- Icons provided by [Font Awesome](https://fontawesome.com)
- Fonts provided by [Google Fonts](https://fonts.google.com)

## Support

If you encounter any issues or have suggestions:

1. Check the [Issues](https://github.com/yourusername/tank-battle/issues) page
2. Create a new issue if your problem isn't already listed
3. Provide detailed information about the problem

Enjoy the game! 🎮

---

*Created with ❤️ by [Your Name] using HTML, CSS, and JavaScript*