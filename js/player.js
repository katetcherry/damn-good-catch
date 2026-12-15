class Player {
   constructor(gameScreen, left, top, width, height, imgSrc){
    this.gameScreen = gameScreen
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.speed = 5;

    this.element = document.createElement("div");
    this.element.classList.add("player");
    this.element.style.backgroundImage = `url(${imgSrc})`;
    this.element.style.position = "absolute";
    this.element.style.width = `${width}px`;
    this.element.style.height = `${height}px`;
    this.element.style.left = `${left}px`;
    this.element.style.top = `${top}px`;

    this.gameScreen.appendChild(this.element);
  }
   move() {
    this.left += this.directionX * this.speed;

    // Ensure the player's car stays within the game screen
    if (this.left < 10) {
      this.left = 10;
    }
    if (this.left > this.gameScreen.offsetWidth - this.width - 10) {
      this.left = this.gameScreen.offsetWidth - this.width - 10;
    }

    // Walking animation only while moving
    if (this.directionX !== 0) {
      this.element.classList.add("walking");
    } else {
      this.element.classList.remove("walking");
    }

    // Face left or right
    if (this.directionX === -1) {
      this.element.classList.add("facing-left");
    } else if (this.directionX === 1) {
      this.element.classList.remove("facing-left");
    }
    this.updatePosition();
  }
   

   didCollide(obstacle) {
    const playerRect = this.element.getBoundingClientRect();
    const obstacleRect = obstacle.element.getBoundingClientRect();

   if (
      playerRect.left < obstacleRect.right &&
      playerRect.right > obstacleRect.left &&
      playerRect.top < obstacleRect.bottom &&
      playerRect.bottom > obstacleRect.top
     
    ){
      console.log("Crash!");

      return true;
    } else {
      return false; 
  }

}

   updatePosition() {
   this.element.style.left = `${this.left}px`;
   }
   
}