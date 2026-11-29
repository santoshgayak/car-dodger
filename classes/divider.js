class Divider{


    dividerSpeed = 100;
    movingInterval = null;
    constructor(yPosition, xPostion){
        this.divider = document.createElement("div");
        this.dividerHeight = 80;
        this.dividerWidth = 5;
        this.velocity = 100;
        this.yPosition = yPosition;
        this.xPostion = xPostion;

        this.divider.style.height = this.dividerHeight + "px";
        this.divider.style.width = this.dividerWidth + "px";
        this.divider.style.position = "absolute"
        this.divider.style.top = this.yPosition + "px";
        this.divider.style.left = this.xPostion + "%";
        this.divider.classList.add("divider");
    }

    startMoving(level){
        this.dividerSpeed -= level;
        this.deleteInterval(this.movingInterval);
        this.movingInterval= setInterval(()=>{
        this.yPosition = this.yPosition + this.velocity;
        this.divider.style.top = this.yPosition + "px";
        } ,this.dividerSpeed);
    }
      deleteInterval(){
        clearInterval(this.obstaceInterval);
        this.clearInterval = null;
    }
}