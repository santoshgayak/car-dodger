class Game{

    //divider postion
    static DIVIDER = {
        yPostion:  -100,
        xPostion: [33,65]
    }
    static objectPositionX = [12, 43, 73];

    //intervals of all game world objects created
    intervals = {
        divider: null,
        obstacle: null,
        coin: null,
        player: null,
        level: null
    }

    //game world objects array
    gameObjects = {
        dividers: [],
        obstacles:[],
        coins: [],
        dents: [],
    }

    obstacleImages = {
        schoolBus: "assets/images/school_bus.png",
        teslaTruck: "assets/images/tesla_truck.png",
        blueCar: "assets/images/blueCar.png",
        redCar: "assets/images/pngtree-red-car-top-view-icon-png-image_6587097-removebg-preview.png",
    }

    coinsImage = {
        goldCoin:"assets/images/Shiny Gold Star Coin.png"
    }

    dentImage ={
        dentImg:"/assets/images/Realistic Cracked Asphalt Pothole Asset.png"
    }

    keysPressed = {
        space: false
    }

    gameStates = ["start","playing","end"];
    currentGameState = this.gameStates[0];

    static audios = {
        start: new GameAudio("start"),
        background: new GameAudio("background"),
        end: new GameAudio("end"),
        collision: new GameAudio("collision"),
        heartPop: new GameAudio("heartPop"),
        coinCollection: new GameAudio("coinCollection"),
        engine: new GameAudio("engine"),
        pothole:new GameAudio("pothole"),
        newLevel:new GameAudio("newLevel")
    };

    level = 1;
    distance = 0;

    constructor(player, gameUi, audios){
        this.player = player;
        this.gameUi = gameUi;
        this.track = gameUi.track;
    }

    startTimer(){
        this.stopInterval(this.intervals, "levelTimer");
        let counter = 0
        this.intervals.level = setInterval(()=>{
            counter++;
            if(counter === 10){
                counter = 0;
                newGame.levelUp();
            }
        },1600);
    }

    levelUp(){
        if(this.level < 10){
            this.level++;
            this.speakOutLoud(this.level);

            this.player.speed += 2;
            this.gameUi.showLevelUpMessage(this.level);
        }
    }

    //create divider line
    createDivider(){
        this.stopInterval(this.intervals, "divider");
        this.intervals.divider = setInterval(() => {
            Game.DIVIDER.xPostion.forEach(x =>{
                const newDivider = new Divider(Game.DIVIDER.yPostion, x);
                this.track.appendChild(newDivider.divider);
                this.gameObjects.dividers.push(newDivider);
                newDivider.startMoving(this.level);
                this.distance += 0.01;
                this.player.distanceTravelled = this.distance.toFixed(2);
            })
        },200);
    }

    //create obstacle cars
    createCarObstacles(){
        this.stopInterval(this.intervals, "obstacle");
        let obstacleCount = 0;
        this.intervals.obstacle = setInterval(() => {
            const xPosition = Game.objectPositionX[Math.floor(Math.random()* Game.objectPositionX.length)];
            let obstacleImage = obstacleCount % 3 === 0 ? this.obstacleImages.blueCar : this.obstacleImages.redCar;

            if(obstacleCount % 17 === 0) {
                obstacleImage = this.obstacleImages.teslaTruck;
            }else if(obstacleCount % 11 === 0){
                obstacleImage = this.obstacleImages.schoolBus;
            }

            const newObstacle = new Obstacle(xPosition, obstacleImage);
            this.track.appendChild(newObstacle.obstacle);
            this.gameObjects.obstacles.push(newObstacle);
            newObstacle.startMovingObstacle(this.level);
            obstacleCount++;
        }, 1000);
    }

    //create coins
    createCoins(){
        this.stopInterval(this.intervals,"coin");
        const coinsPosition = [12,43,73 ]
        let coinsCount = 0;

        this.intervals.coin = setInterval(() => {
            const xPosition = coinsPosition[Math.floor(Math.random()* coinsPosition.length)];
            const newCoin = new Coin(xPosition, this.coinsImage.goldCoin);
            this.track.appendChild(newCoin.coin);
            this.gameObjects.coins.push(newCoin);
            newCoin.startMovingCoin(this.level);
            this.checkCoinsCollisionWithObstacle();
            coinsCount++;
        }, 300);
    }

    //create dent

    // Create dents
    createDents() {
        this.stopInterval(this.intervals, "dent");
        const dentsPosition = [12, 43, 73];

        this.intervals.dent = setInterval(() => {
            const xPosition = dentsPosition[
                Math.floor(Math.random() * dentsPosition.length)
            ];

            const newDent = new Dent(xPosition, this.dentImage.dentImg);
            this.track.appendChild(newDent.dent);
            this.gameObjects.dents.push(newDent);
            newDent.startMovingDent(this.level);
            this.checkDentCollision();
        }, 1000);
    }

    //stop interval
    stopInterval(intervals, intervalType){
        clearInterval(intervals[intervalType]);
        intervals[intervalType] = null;
    }

    //stop all intervals and clear
    stopAllIntervals(){
        Object.keys(this.intervals).forEach(key =>{
            clearInterval(this.intervals[key]);
            this.intervals[key] = null;
        });
    }

    //reset game , clear game objects array to [] at reset
    resetGame(){
        this.stopAllIntervals();

        Object.keys(this.gameObjects).forEach(key =>{
            this.gameObjects[key] = [];
        });
    }

    //render nitial screen
    showStartScreen(){
        this.currentGameState = this.gameStates[0];
        Game.audios.end.stopPlayingAudio();
        Game.audios.start.playAudio();
        gameUi.renderStartScreen();
    }

    // render game screen
    showGameScreen(){
        Game.audios.start.stopPlayingAudio();
        Game.audios.engine.playAudio();
        gameUi.renderGameScreen();
        this.currentGameState = this.gameStates[1];
        console.log("Current game state :",this.currentGameState);
        //create game world
    }

    //end screen
    showEndScreen(){
        this.currentGameState = this.gameStates[2];
        console.log("End game state :",this.currentGameState);
        Game.audios.background.stopPlayingAudio();
        Game.audios.end.playAudio();
        gameUi.renderEndScreen();
    }

    handleKeyDown(e){
        if(e.key === " "){
            e.preventDefault();
            if (e.repeat) return;
            this.keysPressed.space = true;
            console.log(this.keysPressed.space);

            if(this.keysPressed.space && this.currentGameState == this.gameStates[1]){
                this.speakOutLoud(this.level);
                this.startTimer();
                this.createDivider();
                this.createCarObstacles();
                this.createCoins();
                this.createDents();

                const duration = 7 -  (this.level - 1) * 0.05;
                this.gameUi.moveBackground(duration);
                this.gameUi.showLevelUpMessage(this.level);
                Game.audios.background.playAudio();
                Game.audios.engine.stopLooping();
            }

            this.player.positionPlayer();
        }
    }

    handleStartButton(){
        this.showGameScreen();
        this.startGame();
    }

    handleReplayButton(){
        this.showStartScreen();
    }

    startGame(){
        if(this.currentGameState === this.gameStates[2]) {
            console.log("Returning now.......");
            return;
        }

        this.stopInterval(this.intervals, "player");
        this.intervals.player = setInterval(() =>{
            this.player.startMovingPlayer();
        },1);

        this.gameUi.updateScoreBoard(this.player);
        this.checkObstaclesCollision();
        this.checkCoinsCollision();

        requestAnimationFrame(()=> this.startGame());
    }

    checkCoinsCollision(){
        this.gameObjects.coins.forEach((coin, index) => {
            const grabbedCoin = this.dectectCollisionWithObstacle( this.player.player, coin.coin);

            if (grabbedCoin) {
                Game.audios.coinCollection.stopPlayingAudio();
                Game.audios.coinCollection.playAudio();
                Game.audios.coinCollection.stopLooping();

                coin.coin.remove();
                this.gameObjects.coins.splice(index,1);

                this.player.increaseCoinsCollected();
                this.player.increaseCoinsCollectionScore(coin.value);
                this.player.updateHighestScore();
                this.gameUi.animateCoin();
            }
        });
    }

    checkDentCollision(){
        this.gameObjects.dents.forEach((dent, index) => {
            const dentHit = this.dectectCollisionWithObstacle( this.player.player, dent.dent);

            if (dentHit) {
                console.log("Detect dents collision");

                Game.audios.pothole.stopPlayingAudio();
                Game.audios.pothole.playAudio();
                Game.audios.pothole.stopLooping();
                this.player.decreaseEngineCondition();
                this.gameUi.setEngineCondition();
                this.player.updateHighestScore();

                if(this.isGameOver()){
                    this.stopAllIntervals(this.intervals);
                    this.showEndScreen();
                    this.gameUi.updateEndScreenScoreBoard(this.player);
                    this.gameUi.stopBackground();
                    this.endGame();
                    this.gameUi.renderColor(this.player.getLives());
                };
            }
        });
    }

    checkCoinsCollisionWithObstacle(){
        this.gameObjects.coins.forEach((coin, indexCoin) => {
            this.gameObjects.obstacles.forEach((obstacle) =>{
                const isColliding = this.dectectCollisionWithObstacle( obstacle.obstacle, coin.coin);

                if (isColliding) {
                    coin.coin.remove();
                    this.gameObjects.coins.splice(indexCoin,1);
                }
            });
        });
    }

    checkObstaclesCollision(){
        this.gameObjects.obstacles.forEach( (obstacle, index) =>{
            const isColliding = this.dectectCollisionWithObstacle(this.player.player, obstacle.obstacle );

            if(isColliding){
                Game.audios.collision.playAudio();
                Game.audios.collision.stopLooping();
                obstacle.obstacle.remove();
                this.gameObjects.obstacles.splice(index,1);
                obstacle.hasCollided = true;

                this.player.decreaseLives();
                this.gameUi.renderColor(this.player.getLives());
                this.gameUi.removeHeart();

                if(this.isGameOver()){
                    this.stopAllIntervals(this.intervals);
                    this.showEndScreen();
                    this.gameUi.updateEndScreenScoreBoard(this.player);
                    this.gameUi.stopBackground();
                    this.endGame();
                };
            }
        });
    }

    endGame(){
        this.distance = 0;
        this.player.resetPlayer();
        this.gameUi.updateScoreBoard(this.player);
    }

    dectectCollisionWithObstacle(player, obstacle) {
        const playerRect = player.getBoundingClientRect();

        const playerCollisionArea = {
            left: playerRect.left + 5,
            right: playerRect.right - 5,
            top: playerRect.top + 5,
            bottom: playerRect.bottom
        };

        const obstacleRect = obstacle.getBoundingClientRect();

        return (
            playerCollisionArea.left < obstacleRect.right &&
            playerCollisionArea.right > obstacleRect.left &&
            playerCollisionArea.top < obstacleRect.bottom &&
            playerCollisionArea.bottom > obstacleRect.top
        );
    }

    isGameOver() {
        if(this.player.getEngineCondition() === 0 ||
            this.player.getLives() === 0){
            this.currentGameState = this.gameStates[2];
            this.level = 1;
            return true;
        }

        return false;
    }

    buyLives(e) {
        if (e.key === "Enter") {
            console.log("Enter pressed!");
            const currentScore = this.player.getTotalScore();
            const currentLives = this.player.getLives();

            if (currentLives >= 3) return;
            if (currentScore < 10000) return;

            this.player.increaseLives();
            this.player.increaseEngineCondition();
            this.player.pay();
            this.gameUi.renderColor(this.player.getLives());
            this.gameUi.addHeart();
            Game.audios.heartPop.playAudio();
            Game.audios.heartPop.stopLooping();
        }
    }

    volumeOn(){
        this.gameUi.showMuteButton();
        Game.audios.background.isMuted =  false;
        Game.audios.background.playAudio();
    }

    volumeOff(){
        this.gameUi.showVolumeButton();
        Game.audios.background.isMuted =  true;
        Game.audios.background.stopPlayingAudio();
    }

    voices = speechSynthesis.getVoices();

    speakOutLoud(level){
        const speechSynth = window.speechSynthesis;
        const enteredText = `Level  ${level}`

        if (!speechSynth.speaking &&
            !enteredText.trim().length) {
            return;
        }

        const googleVoice = speechSynthesis.getVoices().find(voice =>
            voice.name === "Google UK English Female"
        )

        if (!speechSynth.speaking && enteredText.trim().length) {
            const newUtter = new SpeechSynthesisUtterance(enteredText);
            newUtter.lang = "en-US";
            newUtter.voice = googleVoice;
            newUtter.rate = 0.9;
            newUtter.pitch = 1;
            newUtter.volume = 1;
            speechSynth.speak(newUtter);
            this.playNewLevelSound();
        }
    };

    playNewLevelSound(){
        Game.audios.newLevel.stopPlayingAudio();
        Game.audios.newLevel.playAudio();
        Game.audios.newLevel.stopLooping();
    }
}