# Car Dodger

Car Dodger is a simple 2D car-dodging game built using HTML, CSS, and JavaScript. The objective is to drive your car, avoid incoming traffic, collect coins, and survive as long as possible while the game becomes progressively faster and more challenging.

**Live Demo:** https://santoshgayak.github.io/car-dodger/


## About the Game

The game consists of three main screens:

1. **Start Screen:** Introduces the game, explains the instructions, and allows players to start playing.
2. **Game Screen:** Displays real-time game information, including score, coins collected, distance travelled, speed, level, engine condition, and remaining lives.
3. **End Screen:** Displays the final game statistics and provides an option to play again.


## Features

- Dodge incoming vehicles and avoid collisions.
- Collect coins to increase your score.
- Three lives to keep the game going.
- Engine condition system that decreases when collisions occur.
- Real-time score and highest score tracking.
- Progressive difficulty with increasing levels and speed.
- Option to purchase an extra life using collected score.
- Background music and game sound effects.
- Mute option for engine sound.
- Replay option to start a new game.


## Game Controls

| Key | Action |
|---|---|
| Left Arrow | Move the car left |
| Right Arrow | Move the car right |
| Enter | Purchase an extra life (when available) |
| Space | Start the game |


## Technologies Used

- **HTML5** – Structure of the game.
- **CSS3** – Styling, layouts, and animations.
- **JavaScript (ES6+)** – Game logic, interactions, and object-oriented programming.
- **Git & GitHub** – Version control and project hosting.
- **GitHub Pages** – Deployment.


## Project Architecture

One of the important decisions during development was separating the game logic into different classes instead of keeping everything inside a single JavaScript file.

The project uses the following classes:

- **Game:** Controls the overall game flow, levels, and game state.
- **Player:** Manages player properties, lives, score, speed, and engine condition.
- **Obstacle:** Handles incoming vehicles and collision detection.
- **Coin:** Manages coin generation and collection.
- **Divider:** Creates and animates the road dividers.
- **GameUi:** Handles screen updates and user interface elements.
- **GameAudio:** Manages background music and sound effects.

This separation makes the code easier to understand, maintain, debug, and extend.


## How to Run the Project Locally

1. Clone the repository:

   git clone https://github.com/santoshgayak/car-dodger.git

2. Navigate to the project directory:

   cd car-dodger

3. Open the project in your preferred code editor.

4. Run `index.html` using your browser or the VS Code Live Server extension.
   

## What I Learned

Building Car Dodger was a great learning experience.

During development, I improved my understanding of:

- Object-Oriented Programming (OOP) in JavaScript.
- Classes, objects, and encapsulation.
- DOM manipulation and event handling.
- JavaScript timers and intervals.
- CSS animations and positioning.
- Collision detection and game logic.
- Organizing code into reusable and maintainable modules.
- Debugging and deploying a project using GitHub Pages.

One of my biggest learning experiences was understanding the importance of planning the project architecture before starting development.

Initially, I placed almost all the game logic, DOM manipulation, player management, obstacle generation, and audio functionality in a single JavaScript file. As the project grew, maintaining and debugging the code became increasingly difficult.

I then refactored the project by separating responsibilities into individual classes and organizing the code more effectively.

This taught me that writing code is not just about making something work; it is also about making it readable, maintainable, and scalable.



## Author

**Santosh Gayak**

Junior Full Stack Developer

- **Portfolio:** https://gayak-portfolio.vercel.app/
- **GitHub:** https://github.com/santoshgayak
- **LinkedIn:** https://www.linkedin.com/in/santoshgayak
