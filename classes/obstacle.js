class Obstacle{

    obstaceInterval = null;
    hasCollided = false;

     obstacleSpeed ={
        "1": 60,
        "2": 59,
        "3": 58,
        "4": 57,
        "5": 56,
        "6": 55,
        "7": 54,
        "8": 53,
        "9": 52,
        "10":51
    }
    constructor(xPosition, background){
        this.obstacle = document.createElement("div");
        this.obstacleHeight = 180;
        this.obstacleWidth = 90;
        this.velocity = 30;
        this.xPosition = xPosition;
        this.yPosition = -400;

        this.obstacle.style.height = this.obstacleHeight + "px";
        this.obstacle.style.width = this.obstacleWidth + "px";
        this.obstacle.style.position = "absolute"
        this.obstacle.style.top = this.yPosition + "px";
        this.obstacle.style.left = this.xPosition + "%";
        this.obstacle.style.backgroundImage = `url("${background}")`;
        this.obstacle.classList.add("obstacle");
    }
    startMovingObstacle(level){
        if (this.obstaceInterval !== null) return;
        this.obstaceInterval = setInterval(()=>{
            this.velocity += 50;
        this.yPosition = this.velocity;
        this.obstacle.style.top = this.yPosition + "px";
           if (this.yPosition > 3000) {
            this.stopMovingObstacle();
            this.obstacle.remove();
        }

        } ,this.obstacleSpeed[level])
    }
    stopMovingObstacle(){
        clearInterval(this.obstaceInterval);
    }

}

