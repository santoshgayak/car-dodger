
class Divider {

    dividerSpeed = 100;

    movingInterval = null;

    constructor(yPosition, xPosition) {

        this.divider = document.createElement("div");

        this.dividerHeight = 80;
        this.dividerWidth = 5;

        this.yPosition = yPosition;
        this.xPosition = xPosition;

        this.divider.style.height = this.dividerHeight + "px";
        this.divider.style.width = this.dividerWidth + "px";
        this.divider.style.position = "absolute";
        this.divider.style.top = this.yPosition + "px";
        this.divider.style.left = this.xPosition + "%";

        this.divider.classList.add("divider");
    }

    startMoving(level) {

        if (this.movingInterval !== null) return;

        this.movingInterval = setInterval(() => {

            this.yPosition += 100;

            this.divider.style.top = this.yPosition + "px";

            if (this.yPosition > 5000) {
                this.stopMovingDividers();
                this.divider.remove();
            }

        }, this.dividerSpeed - level);
    }

    stopMovingDividers() {
        clearInterval(this.movingInterval);
        this.movingInterval = null;
    }
}
