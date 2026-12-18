class Obstacle {
  constructor(gameScreen) {
    this.gameScreen = gameScreen;
    this.width = 48;
    this.height = 48;
    this.top = 0;
    this.left = Math.floor(Math.random() * (this.gameScreen.offsetWidth - this.width));
    const typesArr = ["coffee", "coffee", "coffee", "coffee", "pie", "pie", "pie", "pie", "pie", "pie", "pie", "pie", "fire", "fire", "fire", "fire", "fire", "fire", "fire", "fire", "fire", "fire"];
    const randomIndex = Math.floor(Math.random() * typesArr.length);
    this.type = typesArr[randomIndex];
    this.element = document.createElement("img");
    this.element.src = `./images/${this.type}.png`;
    this.element.style.position = "absolute";
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;

    this.gameScreen.appendChild(this.element);
  }

  updatePosition() {
    // Update the obstacle's position based on the properties left and top
    this.element.style.left = `${this.left}px`;
    this.element.style.top = `${this.top}px`;
  }

  move() {
    if (this.type === "coffee" ) {
    this.top += 6;
    }
    else if (this.type === "pie" ) {
    this.top += 5;
    }
    else  {
    this.top += 7;
    }
    
    // Update the obstacle's position on the screen
    this.updatePosition();
  }
}



