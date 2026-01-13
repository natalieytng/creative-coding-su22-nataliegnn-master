// Natalie Ng
// Aurelia gave me tips on the collision check for the head of the snake against its own body. Thanks Aurelia!
// This may not seem relevant but actually it is extremely relevant to me. Kaylin gave me Cup O Noodles and a piece of chocolate for consolation that time I was 67% done with my code and then my computer crashed and the entire file was gone... Thank you Kaylin! I make sure to save all my code now.

// WRITE OVERVIEW DOCUMENTATION HERE
// I chose to implement levels, which is indicated in the bottom left. There are 5 levels in total and the colors of the elements as well as the level and score display change every level. I don't know if it's possible to reach level 5, so if anyone is able to do it let me know!

// DECLARE GAME PARAMETERS /////////////////////////////////
const cellSize = 40;
const rows = 15;
const cols = 15;

// DECLARE OTHER CONSTANTS /////////////////////////////////
const LEFT = new p5.Vector(-1, 0);
const RIGHT = new p5.Vector(+1, 0);
const UP = new p5.Vector(0, -1);
const DOWN = new p5.Vector(0, +1);
const speed = 9;


// DECLARE GAME STATE VARIABLES ////////////////////////////
let snake;
let dir;
let apple;
let eaten;
let level;

const INIT = 1;
const PLAYING = 2;
const PAUSED = 3;
const GAME_OVER = 4;

let phase;

let colors = [
  // the colors change depending on level
  ["darkgreen", "green", "gold", "orangered"],
  ["lightpink", "pink", "palevioletred", "lightcoral"],
  ["deepskyblue", "lightskyblue", "lightyellow", "greenyellow"],
  ["wheat", "cornsilk", "sienna", "goldenrod"],
  ["lavender", "thistle", "olive", "palevioletred"]
];


// MAIN SETUP //////////////////////////////////////////////

let myFont;
function preload() {
  myFont = loadFont('retrogaming.ttf');
}
function setup() {
  frameRate(speed);
  const canvasWidth = cols * cellSize;
  const canvasHeight = rows * cellSize;
  createCanvas(canvasWidth, canvasHeight + 50);
  initGameState();
}


// HELPER SETUP FUNCTIONS //////////////////////////////////

function initGameState() {
  snake = [
    new p5.Vector(5, 7),
    new p5.Vector(4, 7),
    new p5.Vector(3, 7),
  ];
  dir = RIGHT;
  phase = 1;
  apple = new p5.Vector(9, 7);
  eaten = 0;
  level = 0;
} 

function randomApplePosition() {
  newPos = new p5.Vector(round(random(0, 14)), round(random(0, 14)));
  // checks that position is not already taken up by snake
  for(let i = 0; i < snake.length; i++) {
    if (newPos.equals(snake[i])) {
      randomApplePosition();
    }
  }
  return newPos;
}


// MAIN DRAW LOOP //////////////////////////////////////////

function draw() {
  background("white");
  textFont(myFont);
  textSize(32);

  if (eaten < 10) {
    level = 1;
    colorsUsed = colors[0];
    fill("black");
  } else if (eaten < 20) {
    level = 2;
    colorsUsed = colors[1];
    fill(colorsUsed[2]);
  } else if (eaten < 35) {
    level = 3;
    colorsUsed = colors[2];
    fill(colorsUsed[0]);
  } else if (eaten < 50) {
    level = 4;
    colorsUsed = colors[3];
    fill(colorsUsed[2]);
  } else {
    level = 5;
    colorsUsed = colors[4];
    fill(colorsUsed[3]);
  }
  text("LEVEL: " + level, 30, 640);
  text("SCORE: " + eaten, 400, 640);
  drawGrid();

  drawApple();
  if(checkCollisions()) {
    phase = 4;
    drawSnake();
    fill("rgba(0, 0, 0, 0.4)");
    rect(0, 0, width, height - 50);
    textSize(50);
    fill("white");
    text("GAME OVER", 142, 298);
    textSize(20);
    text("(click to play again!)", 182, 326);
  }
  if (checkApple()) {
    apple = randomApplePosition();
    snake.push(snake[snake.length - 1]);
    eaten++;
  }
  if (phase === 1) {
    drawSnake();
    fill("white");
    textFont(myFont);
    textSize(35);
    text("(click to start!)", 130, 360);
  }
  if (phase === 2) {
    moveSnake();
    drawSnake();
  } else if (phase === 3) {
    drawSnake();
    fill("rgba(210, 210, 219, 0.55)");
    rect(0, 0, width, height - 50);
    textSize(50);
    fill("black");
    textFont(myFont);
    text("GAME PAUSED", 97, 318);
  }
}


// HELPER DRAW FUNCTIONS ///////////////////////////////////
// These should draw but not update game state

function drawGrid() {
  noStroke();
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if ((row + col) % 2 === 0) {
        fill(colorsUsed[0]);
      }
      else {
        fill(colorsUsed[1]);
      }
      square(col * cellSize, row * cellSize, cellSize);
    }
  }
}
function drawSnake() {
  fill(colorsUsed[2]);
  for (let i = 0; i < snake.length; i++) {
    square(cellSize * snake[i].x, cellSize * snake[i].y, cellSize);
  }
}
function drawApple() {
  fill(colorsUsed[3]);
  circle(apple.x * cellSize + cellSize / 2, apple.y * cellSize + cellSize / 2, cellSize);
}


// EVENTS //////////////////////////////////////////////////
// These should update game state but not draw

function keyPressed() {
  if (keyCode === DOWN_ARROW && dir !== UP) {
    dir = DOWN;
  } else if (keyCode === UP_ARROW && dir !== DOWN) {
    dir = UP;
  } else if (keyCode === LEFT_ARROW && dir !== RIGHT) {
    dir = LEFT;
  } else if (keyCode === RIGHT_ARROW && dir !== LEFT) {
    dir = RIGHT;
  }

  if (key === " ") {
    if (phase === 2) {
      phase = 3;
    } else if (phase === 3) {
      phase = 2;
    }
  }
}
function mousePressed() {
  if (phase === 1)  {
    phase = 2;
  }
  if (phase === 4)  {
    initGameState();
  }
}


// HELPER CHECKS AND UPDATES ///////////////////////////////
// These should update game state but not draw

function moveSnake() {
  snake.pop();
  snake.unshift(snake[0].copy().add(dir));
}

function checkCollisions() {
  let topLX = snake[0].x;
  let topLY = snake[0].y;
  let botRX = snake[0].x * cellSize + cellSize;
  let botRY = snake[0].y * cellSize + cellSize;

  for(let i = 1; i < snake.length; i++) {
    if(snake[0].equals(snake[i])) {
      return true;
    }
  }
  if (topLX < 0 || 
      topLY < 0 ||
      botRX > width ||
      botRY > height - 50) {
    return true;
  }
  return false;
}
function checkApple() {
  if(snake[0].equals(apple)) {
    return true;
  }
}
