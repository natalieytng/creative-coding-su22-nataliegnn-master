// Natalie Ng

const red = "#FE2712";
const redOrange = "#FC600A";
const orange = "#FB9902";
const yellowOrange = "#FCCC1A";
const yellow = "#FEFE33";
const yellowGreen = "#B2D732";
const green = "#66B032";
const blueGreen = "#347C98";
const blue = "#0247FE";
const bluePurple = "#4424D6";
const purple = "#8601AF";
const redPurple = "#C21460";

const size = 400;

function setup() {
  createCanvas(size, size);
}

function draw() {
  background("white");
  stroke("white");
  strokeWeight(0.5);

/*-------------------STEP 1: PIE SLICES-------------------*/
  angleMode(DEGREES);
  
  fill(redOrange);
  arc(200, 200, 210, 210, -15, 15, PIE);
  fill(red);
  arc(200, 200, 210, 210, 15, 45, PIE);
  fill(redPurple);
  arc(200, 200, 210, 210, 45, 75, PIE);
  fill(purple);
  arc(200, 200, 210, 210, 75, 105, PIE);
  fill(bluePurple);
  arc(200, 200, 210, 210, 105, 135, PIE);
  fill(blue);
  arc(200, 200, 210, 210, 135, 165, PIE);
  fill(blueGreen);
  arc(200, 200, 210, 210, 165, 195, PIE);
  fill(green);
  arc(200, 200, 210, 210, 195, 225, PIE);
  fill(yellowGreen);
  arc(200, 200, 210, 210, 225, 255, PIE);
  fill(yellow);
  arc(200, 200, 210, 210, 255, 285, PIE);
  fill(yellowOrange);
  arc(200, 200, 210, 210, 285, 315, PIE);
  fill(orange);
  arc(200, 200, 210, 210, 315, 345, PIE);

  
/*-------------------STEP 2: DONUT HOLE-------------------*/
  fill("white");
  let c = 200; // variable created for center coord
  let r = 65; // variable created for radius of inner circle
  circle(c, c, 2 * r);

  
/*-----------STEP 3: POINTS OF INTEREST/INNER GEM---------*/
  beginShape(TRIANGLES); // draws secondary colors
  fill(green);
  vertex(c, c - r);
  vertex(c + r * cos(150), c + r * sin(150));
  vertex(c + r * cos(210), c + r * sin(210));
  fill(orange);
  vertex(c, c - r);
  vertex(c + r * cos(330), c + r * sin(330));
  vertex(c + r * cos(30), c + r * sin(30));
  fill(purple);
  vertex(c, c + r);
  vertex(c + r * cos(150), c + r * sin(150));
  vertex(c + r * cos(30), c + r * sin(30));
  endShape();

  beginShape(QUADS); // draws primary colors
  fill(yellow);
  vertex(c, c);
  vertex(c + r/2 * cos(210), c + r/2 * sin(210));
  vertex(c, c - r);
  vertex(c + r/2 * cos(330), c + r/2 * sin(330));
  fill(blue);
  vertex(c, c);
  vertex(c + r/2 * cos(210), c + r/2 * sin(210));
  vertex(c + r * cos(150), c + r * sin(150));
  vertex(c, c + r/2);
  fill(red);
  vertex(c, c);
  vertex(c, c + r/2);
  vertex(c + r * cos(30), c + r * sin(30));
  vertex(c + r/2 * cos(330), c + r/2 * sin(330));
  endShape();
}