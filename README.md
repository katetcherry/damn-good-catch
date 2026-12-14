# damn-good-coffee
pixel-art catcher arcade game with a vintage feel, built with vanilla JavaScript, HTML and CSS.

A charismatic detective arrives in a quiet little town. He adores black coffee and cherry pie, but something strange is going on. Help him catch every treat falling from the sky while dodging the fire sent by the dark forces lurking behind the red curtains.

Game screenshot

🎮 Play the game

How to play

Move the detective left and right along the floor and catch the falling objects.

Controls
Key	Action
←	Move left
→	Move right
Objects
Object	Effect
☕ Coffee	+2 points
🥧 Cherry pie	+1 point
🔥 Fire	−1 life
Winning and losing
🏆 You win when you catch all the good objects.
💀 You lose when the fire takes your last life.

The detective starts with X lives.

Features
Retro pixel-art style
Animated walking character (CSS sprite sheet animation)
Score and lives counter
Collision detection between the detective and falling objects
Win and game-over screens with a restart button
Built with
HTML5 for the game structure
CSS3 for layout, the patterned background and sprite animation
Vanilla JavaScript for the game loop, keyboard controls, collision detection and DOM manipulation

No frameworks, libraries or game engines.

Run locally
Clone the repository:
bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
Open index.html in your browser.

No installation or build step needed.

Project structure
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── detective-walk.png
│   ├── coffee.png
│   ├── pie.png
│   └── fire.png
└── README.md
What I learned
Manipulating the DOM: creating, moving and removing elements
Handling keyboard events
Building a game loop
Detecting collisions with getBoundingClientRect()
Animating sprite sheets with CSS steps()
Managing game state: score, lives, win and lose
Future improvements
Increasing difficulty as the game goes on
High score saved in localStorage
Sound effects and music
Mobile touch controls
Credits
Character: FREE Fully Modular 32x64 Male Character by Tiago Patrício (check the license on the asset page)
Coffee, pie and fire sprites: created for this project
Background: built with CSS