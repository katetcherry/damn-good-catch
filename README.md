# ☕ Damn Good Catch

A pixel-art catcher arcade game with a vintage feel, built with vanilla JavaScript, HTML and CSS.

A charismatic detective arrives in a quiet little town. He adores black coffee and cherry pie, but something strange is going on. Help him catch every treat while dodging the fire sent by the dark forces lurking behind the red curtains.


🎮 **[Play the game](https://katetcherry.github.io/damn-good-catch/)**

## How to play

Move the detective left and right along the floor and catch the falling objects.

### Controls

| Key | Action |
|-----|--------|
| ← | Move left |
| → | Move right |

### Objects

| Object | Effect |
|--------|--------|
| ☕ Coffee | +2 points |
| 🥧 Cherry pie | +1 point |
| 🔥 Fire | −1 life |

### Winning and losing

- 🏆 **You win** when you survive 60 seconds.
- 💀 **You lose** when the fire takes your last life.

The detective starts with **3 lives**.

## Features

- Retro pixel-art style
- Animated walking character (CSS sprite sheet animation)
- Score, lives and timer display
- Collision detection between the detective and falling objects
- High score saved in `localStorage`
- Win and game-over screens with a restart button

## Built with

- **HTML5** for the game structure
- **CSS3** for layout, the background and sprite animation
- **Vanilla JavaScript** for the game loop, keyboard controls, collision detection and DOM manipulation

No frameworks, libraries or game engines.

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/damn-good-catch.git
   ```
2. Open `index.html` in your browser.

No installation or build step needed.

## Future improvements

- Increasing difficulty as the game goes on
- Mobile touch controls

## Credits

- **Character:** [FREE Fully Modular 32x64 Male Character](https://thiff.itch.io/2d-character) by Tiago Patrício (check the license on the asset page)
- **Background, coffee, pie and fire sprites:** created for this project
