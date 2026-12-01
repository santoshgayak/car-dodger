
class Dent {

    hascollided = false;
    value = 500;
    dentInterval = null;
    dentSpeed = 100;

    constructor(xPosition, background) {
        this.dent = document.createElement("div");

        this.dentHeight = 200;
        this.dentWidth = 200;
        this.velocity = 30;

        this.xPosition = xPosition;
        this.yPosition = -200;

        this.dent.style.height = this.dentHeight + "px";
        this.dent.style.width = this.dentWidth + "px";
        this.dent.style.position = "absolute";
        this.dent.style.top = this.yPosition + "px";
        this.dent.style.left = this.xPosition + "%";

        this.dent.style.backgroundImage = `url("${background}")`;
        this.dent.style.backgroundSize = "contain";
        this.dent.style.backgroundRepeat = "no-repeat";
        this.dent.style.backgroundPosition = "center";

        this.dent.classList.add("dent");
    }

    startMovingDent(level) {
        if (this.dentInterval !== null) return;

        this.dentInterval = setInterval(() => {
            this.yPosition += 100;
            this.dent.style.top = this.yPosition + "px";
        }, this.dentSpeed - level);
    }

    stopMovingDent() {
        clearInterval(this.dentInterval);
        this.dentInterval = null;
    }
}
