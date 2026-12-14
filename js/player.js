class Player {
   constructor(gameScreen, left, top, width, height, imgSrc){
    this.gameScreen = gameScreen
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.speed = 5;
    this.element = document.createElement("img");

    this.element.src = imgSrc;
    this.element.style.position = "absolute";
    this.element.style.width = `${width}px`;
    this.element.style.height = `${height}px`;
    this.element.style.left = `${left}px`;
    this.element.style.top = `${top}px`;

    this.gameScreen.appendChild(this.element);
  }
   move() {
    console.log("move", this.directionX, this.left, this.gameScreen.offsetWidth);
    this.left += this.directionX * this.speed;

    // Ensure the player's car stays within the game screen
    if (this.left < 10) {
      this.left = 10;
    }
    if (this.left > this.gameScreen.offsetWidth - this.width - 10) {
      this.left = this.gameScreen.offsetWidth - this.width - 10;
    }
    this.updatePosition();
    console.log("move", this.directionX);
  }
   

   didCollide(obstacle) {
    const playerRect = this.element.getBoundingClientRect();
    const obstacleRect = obstacle.element.getBoundingClientRect();

   return (
      playerRect.left < obstacleRect.right &&
      playerRect.right > obstacleRect.left &&
      playerRect.top < obstacleRect.bottom &&
      playerRect.bottom > obstacleRect.top
     
    );
    if (collided) {
    console.log("Collision with", obstacle.type);
  }

  return collided;g 
    
  }

   

   updatePosition() {
   this.element.style.left = `${this.left}px`;
   }
   
}