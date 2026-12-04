const width = 825;
const height = 825;

function setup() {
  createCanvas(width, height);
  background("#50b3d6");
}

function draw() {
  noStroke();

  // sun
  fill("#eee82a");
  circle(0, 0, 250);

  // grassy hill
  fill("#1d8f31");
  arc(width/2, height, width + 175, height/2, Math.PI, 0);
}
