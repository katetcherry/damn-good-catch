window.onload = function () {
    const startButton = document.getElementById("start-button")
    const restartButtonWon = document.getElementById("restart-button-won")
    const restartButtonLost = document.getElementById("restart-button-lost")
    let game;

    startButton.addEventListener("click", function (event) {
        event.preventDefault();
        startGame();
    })

    restartButtonWon.addEventListener("click", function () {
        restartGame();
    })

    restartButtonLost.addEventListener("click", function () {
        restartGame();
    })

    function startGame() {
        console.log("start game")
        game = new Game

        game.start()
    }

    function restartGame() {
        location.reload()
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