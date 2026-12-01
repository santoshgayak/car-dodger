class Coin {

    hascollided = false;
    value = 500;
    coinsInterval = null;
    coinSpeed = 50;

    constructor(xPosition, background) {
        this.coin = document.createElement("div");
        this.coinHeight = 100;
        this.coinWidth = 100;
        this.velocity = 30;
        this.xPosition = xPosition;
        this.yPosition = -400;

        this.coin.style.height = this.coinHeight + "px";
        this.coin.style.width = this.coinWidth + "px";
        this.coin.style.position = "absolute";
        this.coin.style.top = this.yPosition + "px";
        this.coin.style.left = this.xPosition + "%";
        this.coin.style.backgroundImage = `url("${background}")`;
        this.coin.style.backgroundSize = "contain";
        this.coin.style.backgroundRepeat = "no-repeat";
        this.coin.style.backgroundPosition = "center";
        this.coin.classList.add("coin");
    }

    startMovingCoin(level) {
        if(this.coinsInterval !== null ) return;
        const coinsInterval = setInterval(() => {
            this.yPosition += 100;
            this.coin.style.top = this.yPosition + "px";
        }, this.coinSpeed - level);
    }
     stopMovingCoins(){
        clearInterval(this.coinsInterval);
    }
}