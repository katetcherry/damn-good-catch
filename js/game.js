class Game {
    constructor() {
this.startScreen = document.getElementById("game-intro");
this.gameScreen = document.getElementById("game-intro");
this.endScreenWon = document.getElementById("end-game-won")
this.endScreenLost = document.getElementById("end-game-lost")
this.height = 600;
this.width = 500;
this.obstacles = [];
this.score = 0;
this.lives = 3;
this.gameOver = false;
this.gameIntervalId;
this.gameLoopFrequency = 0
    }
}

start() {
    
}