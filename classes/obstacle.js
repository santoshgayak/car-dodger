class Obstacle{

    obstaceInterval = null;
    hasCollided = false;

     obstacleSpeed = {
    "1": 60,
    "2": 59,
    "3": 58,
    "4": 57,
    "5": 56,
    "6": 55,
    "7": 54,
    "8": 53,
    "9": 52,
    "10": 51,
    "11": 50,
    "12": 49,
    "13": 48,
    "14": 47,
    "15": 46,
    "16": 45,
    "17": 44,
    "18": 43,
    "19": 42,
    "20": 41,
    "21": 40,
    "22": 39,
    "23": 38,
    "24": 37,
    "25": 36,
    "26": 35,
    "27": 34,
    "28": 33,
    "29": 32,
    "30": 31,
    "31": 30,
    "32": 29,
    "33": 28,
    "34": 27,
    "35": 26,
    "36": 25,
    "37": 24,
    "38": 23,
    "39": 22,
    "40": 21,
    "41": 20,
    "42": 19,
    "43": 18,
    "44": 17,
    "45": 16,
    "46": 15,
    "47": 14,
    "48": 13,
    "49": 12,
    "50": 11
};
    constructor(xPosition, background){
        this.obstacle = document.createElement("div");
        this.obstacleHeight = 180;
        this.obstacleWidth = 90;
        this.velocity = 10;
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
   startMovingObstacle(level) {

    if (this.obstaceInterval !== null) return;

    this.obstaceInterval = setInterval(() => {

        this.yPosition += 100;

        this.obstacle.style.top = this.yPosition + "px";

        if (this.yPosition > 5000) {
            this.stopMovingObstacle();
            this.obstacle.remove();
        }

    }, this.obstacleSpeed[level]);
}
    stopMovingObstacle(){
        clearInterval(this.obstaceInterval);
    }

}

