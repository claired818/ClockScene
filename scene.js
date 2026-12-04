const width = 825;
const height = 825;
const bgColor = "#50b3d6"
const rainbowColors = ["#e62134", "#e68c21", "#eed755", "#20e862", "#1e1ebf", "#a21ebf"];

function setup() {
  createCanvas(width, height);
  background(bgColor);
}

function draw() {
  noStroke();

  // sun
  fill("#eee82a");
  circle(0, 0, 250);

  // rainbow
  fill(rainbowColors[0]);
  ellipse(width/2, height - 150, width - 150, 650);

  fill(rainbowColors[1]);
  ellipse(width/2, height - 125, width - 200, 650);

  fill(rainbowColors[2]);
  ellipse(width/2, height - 100, width - 250, 650);

  fill(rainbowColors[3]);
  ellipse(width/2, height - 75, width - 300, 650);

  fill(rainbowColors[4]);
  ellipse(width/2, height - 50, width - 350, 650);

  fill(rainbowColors[5]);
  ellipse(width/2, height - 25, width - 400, 650);

  fill(bgColor);
  ellipse(width/2, height, width - 450, 650);

  // for (let i = 0; i < 6; i++) {
      
  // }

  // grassy hill
  fill("#1d8f31");
  arc(width/2, height, width + 175, height/2, Math.PI, 0);
}
