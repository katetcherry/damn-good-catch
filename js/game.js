class Game {
    constructor() {
        this.startScreen = document.getElementById("game-intro");
        this.gameScreen = document.getElementById("game-screen");
        this.endScreenWon = document.getElementById("end-screen-won")
        this.endScreenLost = document.getElementById("end-screen-lost")
        this.score = document.getElementById("score")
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
        this.scoreText = document.getElementById("score-count");
        this.score = 0;
        this.endScoreText = document.getElementById("end-score-count")
        this.livesText = document.getElementById("lives-count");
        this.lives = 3;
        this.gameOver = false;
        this.gameIntervalId;
        this.timerIntervalId;
        this.gameLoopFrequency = Math.round(1000 / 60);
        this.frameCount = 0;   // counts frames since the last object
        this.spawnEvery = 40;
        this.timeLeft = 10; // seconds
        this.timerText = document.getElementById("timer-count")
        this.bgSound = new Audio("./sounds/jazz.mp3")
        this.coffeeSound = new Audio("./sounds/drink.mp3")
        this.pieSound = new Audio("./sounds/eat.mp3")
        this.fireSound = new Audio("./sounds/fire.wav")
    }

    start() {
        // this.gameScreen.style.height = `${this.height}px`;
        // this.gameScreen.style.width = `${this.width}px`;
        this.startScreen.style.display = "none";
        this.endScreenWon.style.display = "none";
        this.endScreenLost.style.display = "none";
        this.gameScreen.style.display = "block";
        this.score = 0
        this.lives = 
        this.timeLeft = 0
        this.bgSound.play()
        this.scoreText.textContent += (` ${this.score}`)
        this.livesText.textContent += (` ${this.lives}`)
        this.gameIntervalId = setInterval(() => {
            this.gameLoop()
        }, this.gameLoopFrequency)
        this.timeIntervalId = setInterval(() => {
            this.timeLeft--
        this.timerText.textContent = this.timeLeft
        }, 1000)
         
         
         

    }


    gameLoop() {

        this.update();

            if (this.timeLeft === 0) {
                this.endGame();
            }

        if (this.gameOver) {
            clearInterval(this.timeIntervalId)
            clearInterval(this.gameIntervalId)
        }
    

    }



    update() {
        this.player.move()

        for (let i = 0; i < this.obstacles.length; i++) {
            const obstacle = this.obstacles[i];
            obstacle.move();
            if (this.player.didCollide(obstacle)) {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;

                if (obstacle.type === "coffee") {
                    this.coffeeSound.play()
                    this.score += 2;
                    this.scoreText.textContent = (` ${this.score}`)
                }
                else if (obstacle.type === "pie") {
                    this.pieSound.play()
                    this.score += 1;
                    this.scoreText.textContent = (` ${this.score}`)
                }
                else if (obstacle.type === "fire") {
                    this.fireSound.play()
                    this.lives--;
                    this.livesText.textContent = (` ${this.lives}`)
                }
            }
            else if (obstacle.top > this.height) {
                obstacle.element.remove();
                this.obstacles.splice(i, 1);
                i--;
            }

        }

        if (this.lives === 0) {
            this.endGame();
        }
        this.frameCount++;

        if (this.frameCount >= this.spawnEvery && this.obstacles.length < 5) {
            this.obstacles.push(new Obstacle(this.gameScreen));
            this.frameCount = 0;
        }

    }

    endGame() {
        this.player.element.remove();
        this.obstacles.forEach(function (obstacle) {
            obstacle.element.remove();
        });
        this.bgSound.pause();
        this.gameOver = true;
        this.gameScreen.style.display = "none";
        this.endScoreText.textContent = (` ${this.score}`);

        if (this.lives <= 0) {
            this.endScreenLost.style.display = "block";
        } else {
            this.endScreenWon.style.display = "block";
        }
    }



}










