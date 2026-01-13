// Natalie Ng
// drawMyFreezeFrame function starts at line 69!

// The timestamp of your freeze frame
// TODO: Replace these zero values
let minutes = 5;
let seconds = 1;

// Screenshot of your freeze frame
let img;

// Canvas size; canvasHeight will be set during setup()
let canvasWidth = 400;
let canvasHeight;

// Adjust transparency level (between 0.0 and 1.0)
// while you work; then set to 1.0 for submission
let transparency = 1.0;

function preload() {
  // "Upload file" from the left sidebar, then load it here
  // TODO: Uncomment the next line, using appropriate filename
  // img = loadImage("YOUR-SCREENSHOT.{png|jpg|...}");
  img = loadImage("screenshot.png");
}

function setup() {
  if (img === undefined) {
    createCanvas(canvasWidth, 100);
    textSize(32);
    text("Upload file. Edit preload().", 10, 30);
  } else {
    // Rescale the image to 400px wide; canvasHeight will
    // be scaled proportionally. Set canvas size to that
    // of rescaled image. (don't modify next three lines)
    img.resize(canvasWidth, 0);
    canvasHeight = img.height;
    createCanvas(canvasWidth, canvasHeight);

    // TODO: If you need more setup(), do so here
  }
}

function draw() {
  drawOriginalImage();
  drawTransparentLayer();
  drawMyFreezeFrame();
}

function drawOriginalImage() {
  if (img !== undefined) {
    image(img, 0, 0);
  }
}

function drawTransparentLayer() {
  if (img !== undefined) {
    fill(255, 255, 255, transparency * 255);
    noStroke();
    rect(0, 0, canvasWidth, canvasHeight);
  }
}

function mouseClicked() {
  console.log("mouseX = " + mouseX, "mouseY = " + mouseY);
}

function drawMyFreezeFrame() {
  background(240, 196, 48);

  /*--------------------CREATING LETTERS 'SQUARES'-------------------*/
  
  const squareSize = 13;
  let squareX = 30;
  let squareY = 80;
  const gap = 2.5;
  let offset = [49, 48, 49, 48, 48, 47]; // offset between each letter

  // set all colors as variables and placed in array for easier access
  const darkBlue = color(39, 149, 203);
  const lightBlue = color(72, 178, 223);
  const green = color(87, 170, 62);
  const orange = color(233, 98, 15);
  const pink = color(220, 90, 141);
  const purple = color(152, 87, 160);
  let colors = [
    darkBlue, 
    lightBlue, 
    green, 
    orange, 
    "white", 
    pink, 
    purple
  ];

  // determines whether or not square should be filled.
  // 1 = fill, 0 = no fill
  let emptySquare = [
    [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1], // 'S'
    [1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1], // 'Q
    [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1], // 'U'
    [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1], // 'A'
    [1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1], // 'R'
    [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1], // 'E'
    [1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1], // 'S'
  ];

  for (let letterCount = 0; letterCount < 7; letterCount++) {
    let sqCount = 0;
    for (let rowCount = 0; rowCount < 5; rowCount++) {
      for (let colCount = 0; colCount < 3; colCount++) {
        if (emptySquare[letterCount][sqCount] === 1) {
          fill(colors[letterCount]);
          square(
            squareX + colCount * (squareSize + gap),
            squareY + rowCount * (squareSize + gap),
            squareSize
          );
        }
        sqCount++;
      }
    }
    squareX += offset[letterCount];
  }
  
  // extra bottom square for 'Q'
  fill(lightBlue);
  square(94, 157, squareSize);

  
  /*------------------ CREATING THE LITTLE GUYS :) -----------------*/
  // littler little guy
  fill(169, 89, 160);
  quad(189, 65, 202, 61, 205, 69, 192, 73);
  circle(195.5, 63, 13);
  fill("white");
  circle(192, 61, 5);
  circle(197, 59, 5);
  stroke("black");
  line(195, 82, 196, 72); // leg 1
  line(215, 71, 204, 69); // leg 2
  line(212, 58, 204, 65); // arm 1
  line(191, 68, 201, 68); // arm 2
  line(196, 54, 200, 55); // eyebrows
  line(189, 59, 193, 55);
  
  // less little little guy
  fill(223, 108, 30);
  strokeWeight(0);
  quad(218, 58, 233, 55, 238, 65, 224, 71);
  circle(226, 56, 15.5);
  fill("white");
  circle(223, 54, 6);
  circle(229, 52, 6);
  stroke("black");
  strokeWeight(1);
  bezier(234, 56, 234, 56, 241, 54, 246, 47); // arm 1
  line(223, 61, 240, 57); // arm 2
  line(230, 80, 229, 70); // leg 1
  line(249, 72, 236, 67); // leg 2
}
