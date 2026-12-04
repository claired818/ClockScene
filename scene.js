const width = 825;
const height = 825;
const bgColor = "#50b3d6"
const rainbowColors = ["#e62134", "#e68c21", "#eed755", "#20e862", "#1e1ebf", "#a21ebf"];
let x, y, hours;

function setup() {
  createCanvas(width, height);
  background(bgColor);
}

function draw() {
  noStroke();

  hours = (hour() - 1) % 6;

  // sun
  fill("#eee82a");
  circle(0, 0, 250);

  // rainbow
  for (let i = -1; i < hours; i++) {
    x = map(i, -1, hours, 150, 0);
    y = map(i, -1, hours, 150, 350);

    fill(rainbowColors[i + 1]);
    ellipse(width/2, height - x, width - y, 650);
  }

  fill(bgColor);
  ellipse(width/2, height, width - 350, 650);

  // grassy hill
  fill("#1d8f31");
  arc(width/2, height, width + 175, height/2, Math.PI, 0);
}
