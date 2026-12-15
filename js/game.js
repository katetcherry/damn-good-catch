class Game {
    constructor() {
        this.startScreen = document.getElementById("game-intro");
        this.gameScreen = document.getElementById("game-screen");
        this.endScreenWon = document.getElementById("end-screen-won")
        this.endScreenLost = document.getElementById("end-screen-lost")
        this.height = 560;
        this.width = 600;
        this.player = new Player(
            this.gameScreen,
            200,
            370,
            96,
            192,
            "./images/cooper.png"
        );
        this.obstacles = [];
        this.score = 0;
        this.scoreText;
        this.lives = 3;
        this.gameOver = false;
        this.gameIntervalId;
        this.gameLoopFrequency = Math.round(1000 / 60);
    }

    start() {
        // this.gameScreen.style.height = `${this.height}px`;
        // this.gameScreen.style.width = `${this.width}px`;
        this.startScreen.style.display = "none";
        this.gameScreen.style.display = "block";
        this.gameIntervalId = setInterval(() => {
            this.gameLoop()
        }, this.gameLoopFrequency)
    }

    gameLoop() {
        console.log("in the game loop");

        this.update();

        if (this.gameOver) {
            clearInterval(this.gameIntervalId)
        }
    }

    update() {
        //this.player.move()

        for (let i = 0; i < this.obstacles.length; i++) {
            const obstacle = this.obstacles[i];
            obstacle.move();
            if (this.player.didCollide(obstacle) && obstacle.type === "fire") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                this.lives--;
                i--;
                console.log(this.lives)
            }
            else if (this.player.didCollide(obstacle) && obstacle.type === "coffee") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
                this.score + 2;
                // this.scoreText.setText(`Points: ${this.score}`)
            }
            else if (this.player.didCollide(obstacle) && obstacle.type === "pie") {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
                this.score++;
                // this.scoreText.setText(`Points: ${this.score}`)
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

        if (this.lives === 0) {
            this.endScreenLost
        }
        if (Math.random() > 0.98 && this.obstacles.length < 1) {
            this.obstacles.push(new Obstacle(this.gameScreen));
        }
        if (this.lives <= 0) {
            this.endGame();
        }
    }

    endGame() {
        this.player.element.remove();
        this.obstacles.forEach(function (obstacle) {
            obstacle.element.remove();
        });

        this.gameOver = true;
        this.gameScreen.style.display = "none";

        if (this.lives <= 0) {
            this.endScreenLost.style.display = "block";
        } else {
            this.endScreenWon.style.display = "block";
        }
    }



}










