class Game {
    constructor() {
        this.startScreen = document.getElementById("game-intro");
        this.gameScreen = document.getElementById("game-screen");
        this.endScreenWon = document.getElementById("end-game-won")
        this.endScreenLost = document.getElementById("end-game-lost")
        this.player = new Player(
            this.gameScreen,
            200,
            500,
            100,
            150,
            "./images/cooper.png"
    );
        this.height = 600;
        this.width = 500;
        this.obstacles = [];
        this.score = 0;
        this.lives = 3;
        this.gameOver = false;
        this.gameIntervalId;
        this.gameLoopFrequency = Math.round(1000/60); 
    }

    start() {
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width = `${this.width}px`;
        this.startScreen.style.display = "none";
        this.gameScreen.style.display = "block";
        this.gameIntervalId = setInterval(() => {
        this.gameLoop()
        }, this.gameLoopFrequency)
    }

    gameLoop() {
        console.log("in the game loop");

        this.update();

        if (this.gameIsOver) {
            clearInterval(this.gameIntervalId)
        }
    }

    update() {
        this.player.move()

        for (let i = 0; i < this.obstacles.length; i++) {
            const obstacle = this.obstacles[i];
            obstacle.move();
            if (this.player.didCollide(obstacle) && obstacle === "fire") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                this.lives--;
                i--;
            }
            else if (this.player.didCollide(obstacle) && obstacle === "coffee") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
                this.score + 2;
            }
            else if (this.player.didCollide(obstacle) && obstacle === "pie") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
                this.score++;
            }
            else if (obstacle.top > this.height) {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
            }
            if (Math.random() > 0.98 && this.obstacles.length < 1) {
                this.obstacles.push(new Obstacle(this.gameScreen));
            }
        }

    if(this.lives === 0) {
    this.endScreenLost
}
if (Math.random() > 0.98 && this.obstacles.length < 1) {
      this.obstacles.push(new Obstacle(this.gameScreen));
    }
    
}

endGame() {
    this.player.element.remove();
    this.obstacles.forEach(function (obstacle) {
      obstacle.element.remove();
    });

    this.gameOver = true;
    // Hide game screen
    this.gameScreen.style.display = "none";
    // Show end game screen
    if (this.lives === 0) {
    this.gameEndScreenLost.style.display = "block";
    }
    else if (this.obstacles.lenght === 0) {
    this.gameEndScreenWon.style.display = "block";
 } 
 }
}



