// Natalie Ng
// Note: for the bezier curves and straight lines I used arrays and for loops the way that I did because I thought it would be easier during the process to look for points without transforming the canvas, and then put my points in where they're meant to be on the transformed canvas after. Sorry if that makes it more convuluted post-creation process!

// Set to `true` to share your tree image publicly.
// If so, specify what name to display with your image.
const shareImage = true;
const shareName = "Natalie's Tree :)";
const size = 500;

function setup() {
  createCanvas(size, size);
  background("white");
}

function draw() {
  translate(size / 2, 0);
  let dir = 1;
  drawTree(dir);
  dir = -1;
  drawTree(dir);
}

function drawTree(dir) {
  stroke("black");

  // tree trunk
  let beziers = [
    [[289,292], [291,471], [349,408], [396,441]], 
    [[386, 175], [296,201], [289,201], [289,297]], 
  ];
  let xCoord = [];
  let yCoord = [];
  for(let j = 0; j < beziers.length; j++) {
    for(let i = 0; i < 4; i++) {
    xCoord[i] = dir * (beziers[j][i][0] - size / 2);
    yCoord[i] = beziers[j][i][1];
    }
    bezier(
      xCoord[0], yCoord[0], 
      xCoord[1], yCoord[1],
      xCoord[2], yCoord[2],
      xCoord[3], yCoord[3],
    );
  }
  
  let lines = [
    // branches
    [[386, 175], [307,183]], 
    [[307,183], [357,148]], 
    [[357,148], [281,172]], 
    [[281,172], [287,151]], 
    [[287,151], [250,172]],
    // roots
    [[396,441], [324,437]],
    [[324,437], [378,461]],
    [[378,461], [297,449]],
    [[297,449], [307,475]],
    [[307,475], [250, 455]],
    // ground 
    [[292,346], [size,346]]
  ];
  xCoord = [];
  yCoord = [];
  for(let j = 0; j < lines.length; j++) {
    for(let i = 0; i < 2; i++) {
    xCoord[i] = dir * (lines[j][i][0] - size / 2);
    yCoord[i] = lines[j][i][1];
    }
    line(
      xCoord[0], yCoord[0], 
      xCoord[1], yCoord[1],
    );
  }

  // leaves
  angleMode(DEGREES);
  noFill();
  if (dir === 1) {
    arc(dir * (338 - size / 2), 177, 84, 84, 35, 120);
    arc(dir * (460 - size / 2), 142, 127, 110, 40, 134);
    arc(dir * (389 - size / 2), 167, 70, 70, 35, 110);
  }
  else {
    arc(dir * (338 - size / 2), 177, 84, 84, 180 - 120, 180 - 35);
    arc(dir * (460 - size / 2), 142, 127, 110, 180 - 134, 180 - 40);
    arc(dir * (389 - size / 2), 167, 70, 70, 180 - 110, 180 - 35);
  }
}

function mouseClicked() {
  console.log("mouseX = " + mouseX, "mouseY = " + mouseY);
}