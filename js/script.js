window.onload = function () {
    const startButton = document.getElementById("start-button")
    const restartButtonWon = document.getElementById("restart-button-won")
    const restartButtonLost = document.getElementById("restart-button-lost")
    const soundButton = document.getElementById("sound-button");
    const soundIcon = document.querySelector(".sound-img");
    let game;
    const introSound = new Audio("./sounds/theme1.m4a")
    const gameSound = new Audio("./sounds/theme2.m4a")
    introSound.loop = true

    startButton.addEventListener("click", function (event) {
        event.preventDefault();
        introSound.pause()
        startGame();
    })


    soundButton.addEventListener("click", function () {
    if (introSound.paused) {
        introSound.play();
        soundIcon.src = "./images/sound-on.png";
    } else {
        introSound.pause();
        soundIcon.src = "./images/sound-off.png";
    }
});

    restartButtonWon.addEventListener("click", function (event) {
        event.preventDefault();
        game.introSound.pause()
        startGame();
    })

    restartButtonLost.addEventListener("click", function (event) {
        event.preventDefault();
        game.introSound.pause()
        startGame();
    })

    function startGame() {
        game = new Game
        game.start()
    }

    function handleKeydown(event) {
        const key = event.key;
        const possibleKeystrokes = [
            "ArrowLeft",
            "ArrowRight",
        ]

        if (possibleKeystrokes.includes(key)) {
            event.preventDefault();

            switch (key) {
                case "ArrowLeft":
                    game.player.directionX = -1;
                    game.player.move()
                    break;
                case "ArrowRight":
                    game.player.directionX = 1;
                    game.player.move()
                    break;

            }
        }
    }

    function handleKeyup(event) {
        const key = event.key;
        const possibleKeystrokes = [
            "ArrowLeft",
            "ArrowRight",
        ]

        if (possibleKeystrokes.includes(key)) {
            event.preventDefault();

            switch (key) {
                case "ArrowLeft":
                    game.player.directionX = 0;
                    break;
                case "ArrowRight":
                    game.player.directionX = 0;
                    break;

            }
        }
    }

    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("keyup", handleKeyup);

}