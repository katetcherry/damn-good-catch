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
            this.height - 128 - 20,
            80,
            160,
            "./images/cooper.png"
        );
        this.obstacles = [];
        this.scoreText = document.getElementById("score-count");
        this.score = 0;
        this.endScoreText = document.getElementById("end-score-count")
        this.highScoreWonText = document.getElementById("high-score-won");
        this.livesText = document.getElementById("lives-count");
        this.lives = 3;
        this.gameOver = false;
        this.gameIntervalId;
        this.timerIntervalId;
        this.gameLoopFrequency = Math.round(1000 / 60);
        this.frameCount = 0;   // counts frames since the last object
        this.spawnEvery = 40;
        this.timeLeft = 120; // seconds
        this.timerText = document.getElementById("timer-count")
        this.introSound = new Audio("./sounds/theme1.m4a")
        this.introSound.loop = true;
        this.gameSound = new Audio("./sounds/theme2.m4a")
        this.gameSound.loop = true;
        this.coffeeSound = new Audio("./sounds/drink.mp3")
        this.pieSound = new Audio("./sounds/eat.mp3")
        this.fireSound = new Audio("./sounds/fire.wav")


    }

    start() {
        console.log(this.score, this.lives, this.timeLeft)
        this.startScreen.style.display = "none";
        this.endScreenWon.style.display = "none";
        this.endScreenLost.style.display = "none";
        this.gameScreen.style.display = "block";
        console.log(this.score, this.lives, this.timeLeft)
        this.gameSound.play()
        this.scoreText.textContent = (`${this.score}`)
        this.livesText.textContent = (`${this.lives}`)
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
                    this.coffeeSound.currentTime = 0
                    this.coffeeSound.cloneNode().play()
                    this.score += 2;
                    this.scoreText.textContent = (` ${this.score}`)
                }
                else if (obstacle.type === "pie") {
                    this.pieSound.currentTime = 0
                    this.pieSound.cloneNode().play()
                    this.score += 1;
                    this.scoreText.textContent = (` ${this.score}`)
                }
                else if (obstacle.type === "fire") {
                    this.fireSound.currentTime = 0
                    this.fireSound.cloneNode().play()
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
            this.obstacles.push(new Obstacle(this.gameScreen));
            this.obstacles.push(new Obstacle(this.gameScreen));
            this.frameCount = 0;
        }

    }

    endGame() {
        this.player.element.remove();
        this.obstacles.forEach(function (obstacle) {
            obstacle.element.remove();
        });
        this.gameOver = true;
        this.gameSound.pause()
        //this.gameSound.currentTime = 0;
        this.introSound.play()

        this.gameScreen.style.display = "none";

        this.endScoreText.textContent = (`${this.score}`);

        let best = Number(localStorage.getItem("highScore")) || 0;

        if (this.score > best) {
            best = this.score;
            localStorage.setItem("highScore", best);
        }

        this.highScoreWonText.textContent = best;

        if (this.lives <= 0) {
            this.endScreenLost.style.display = "flex";
        } else {
            this.endScreenWon.style.display = "flex";
        }
    }



}










