// Natalie Ng
// Kaylin gave me tips on the plaid pattern! Thanks Kaylin!
// Melanie and I worked tirelessly on the honeycomb pattern and discussed together for many hours on end. It does not look like it but we really did... Melanie gave me ideas for the nested for loop but we ran out of time in the end. Thanks Melanie!

// Set to `true` to share your images publicly.
// If so, specify what name to display with your images.
const shareImage = true;
const shareName = "Natalie's Book of Patterns!";

// You may change numRows/Cols
let numRows = 2;
let numCols = 4;

// Do not change these three constants
const cellSize = 100;
const canvasWidth = numCols * cellSize;
const canvasHeight = numRows * cellSize;


//////////////////////////////////////////////////
// Example swatch. You may edit if you'd like.

function stripes(p5) {

  // Define constants below.
  // Use const, rather than let, when the values don't change.

  const numLines = 5;
  const gap = cellSize / numLines;

  // Draw pattern below.
  // Use however many for loops you need.

  for (let i = 0; i < numLines; i++) {
    p5.stroke("DeepPink");
    p5.strokeWeight(10);
    const x = (i + 0.5) * gap;
    p5.line(x, 0, x, cellSize);
  }
}


//////////////////////////////////////////////////
// TODO: Implement your swatch functions below!
// Each function below draws an empty square,
// just to get something on the book pages.

function polkaDots(p5) {
  p5.fill("lightsalmon");
  p5.stroke("lightsalmon");
  p5.square(0, 0, cellSize);
  p5.fill("white");
  const diameter = cellSize / 4;

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 2; col++) {
      if (row % 2 === 0) {
        p5.circle(cellSize / 2 , row * diameter, diameter);
      }
      else if (row % 2 === 1) {
        p5.circle(col * cellSize, row * diameter, diameter);
      }
    }
  }
}

function checks(p5) {
  // p5.square(0, 0, cellSize);
  p5.noStroke();
  const rowCount = 2;
  const colCount = 2;
  
  for (let row = 0; row < rowCount; row++) {
    for (let col = 0; col < colCount; col++) {
      const squareSize = cellSize / 2;
      const x = col * squareSize;
      const y = row * squareSize;
      if ((row + col) % 2 === 0) {
        p5.fill("khaki");
      } else {
        p5.fill("lightyellow");
      }
      p5.square(x, y, squareSize);
    }
  }
}

function plaid(p5) {
  // p5.square(0, 0, cellSize);
  p5.noStroke();
  const thin = 8;

  for (let row = 0; row < 1; row++) {
    for (let col = 0; col < 1; col++) {
      p5.fill("rgba(53, 171, 209, 0.3)");
      p5.rect(cellSize / 2, 0, cellSize / 2, cellSize);
      p5.rect(0, cellSize/2, cellSize, cellSize / 2);

      p5.fill("rgba(34, 138, 189, 0.3)");
      p5.rect(0, cellSize / 4 - thin / 2, cellSize, thin);
      p5.rect(cellSize / 4 - thin / 2, 0, thin, cellSize);
    }
  }
}

function chevron(p5) {
  p5.fill("thistle");
  p5.noStroke();
  p5.square(0, 0, cellSize);
  const height = 20;
  
  p5.fill("#CAEDC0");
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      p5.beginShape();
      p5.vertex(0, cellSize / 2);
      p5.vertex(cellSize / 2, 0);
      p5.vertex(cellSize, cellSize / 2);
      p5.vertex(cellSize, cellSize);
      p5.vertex(cellSize / 2, cellSize / 2);
      p5.vertex(0, cellSize);
      p5.endShape();
    }
  }
}

function harlequin(p5) {
  // p5.square(0, 0, cellSize);
  p5.fill("mediumpurple");
  p5.noStroke();

  p5.triangle(0, 0, cellSize / 4, cellSize / 2, 0, cellSize);
  p5.triangle(cellSize, 0, cellSize * 3 / 4, cellSize / 2, cellSize, cellSize);
  p5.quad(cellSize / 2, 0, cellSize * 3 / 4, cellSize / 2, cellSize / 2, cellSize, cellSize / 4, cellSize / 2);
}

function argyle(p5) {
  // p5.square(0, 0, cellSize);
  p5.fill("hotpink");
  p5.noStroke();

  p5.triangle(0, 0, cellSize / 4, cellSize / 2, 0, cellSize);
  p5.triangle(cellSize, 0, cellSize * 3 / 4, cellSize / 2, cellSize, cellSize);
  p5.quad(cellSize / 2, 0, cellSize * 3 / 4, cellSize / 2, cellSize / 2, cellSize, cellSize / 4, cellSize / 2);

  p5.strokeWeight(3);
  p5.stroke("mediumvioletred");
  p5.line(cellSize / 4, 0, cellSize * 3 / 4, cellSize);
  p5.line(cellSize / 4 + cellSize / 2, 0, cellSize * 3 / 4 + cellSize / 2, cellSize);
  p5.line(cellSize / 4 - cellSize / 2, 0, cellSize * 3 / 4 - cellSize / 2, cellSize);
  // sorry for the mess and the not meeting requirements... I ran out of time.... I will do it in my own time and get the skills ..!

  p5.line(cellSize / 4, 0, 0, cellSize / 2);
  p5.line(cellSize * 3 / 4, 0, cellSize / 4, cellSize);
  p5.line(cellSize, cellSize / 2, cellSize * 3 / 4, cellSize);
}

function honeycomb(p5) {
  // p5.square(0, 0, cellSize);
  // I know it looks very wonky... I tried my best
  p5.strokeWeight(10);
  p5.stroke("gold");
  const c1 = [5, 5];
  const c2 = [cellSize * 1 / 3 + 5, 5];
  const c3 = [cellSize * 1.5 / 3 + 5, 30];
  const c4 = [cellSize - 10, 30];
  const c5 = [5, cellSize / 2 + 5];
  const c6 = [cellSize * 1 / 3 + 5, cellSize / 2 + 5];
  const c7 = [cellSize * 1.5 / 3 + 5, 77.5];
  const c8 = [cellSize - 10, 77.5];
  

  // line c1 - c2
  p5.line(c1[0], c1[1], c2[0], c2[1]);
  // line c2 - c3
  p5.line(c2[0], c2[1], c3[0], c3[1]);
  // line c3 - c4
  p5.line(c3[0], c3[1], c4[0], c4[1]);
  // c4 branch up
  p5.line(c4[0], c4[1], c1[0] + cellSize, c1[1]);
  // c4 branch down
  p5.line(c4[0], c4[1], c5[0] + cellSize, c5[1]);
  // line c3 - c6
  p5.line(c3[0], c3[1], c6[0], c6[1]);
  // line c5 - c6
  p5.line(c5[0], c5[1], c6[0], c6[1]);
  // line c6 - c7
  p5.line(c6[0], c6[1], c7[0], c7[1]);
  // line c7 - c8
  p5.line(c7[0], c7[1], c8[0], c8[1]);
  // c7 branch down
  p5.line(c7[0], c7[1], c2[0], c2[1] + cellSize);
  // c8 branch up
  p5.line(c8[0], c8[1], c5[0] + cellSize, c5[1]);
  // c8 branch down
  p5.line(c8[0], c8[1], c1[0] + cellSize, c1[1] + cellSize);
}


//////////////////////////////////////////////////
// These swatches are optional.
// (But don't remove them!)

function floral(p5) {
  p5.square(0, 0, cellSize);
}

function paisley(p5) {
  p5.square(0, 0, cellSize);
}
