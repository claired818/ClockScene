const width = 825;
const height = 825;
const bgColor = "#50b3d6"
const rainbowColors = ["#e62134", "#e68c21", "#eed755", "#20e862", "#1e1ebf", "#a21ebf"];
let grassWidth;

function setup() {
  createCanvas(width, height);
  background(bgColor);

  grassWidth = round(width / 59);
}

function draw() {
  background(bgColor);
  noStroke();

  let hours = (hour() - 1) % 6;
  let mins = minute();
  let secs = second();

  // sun
  fill("#eee82a");
  circle(0, 0, 250);

  // clouds
  let x = map(mins, 0, 59, 0, width - 335);

  fill("white");
	circle(x + 135, 150, 50);
	circle(x + 160, 125, 50);
	circle(x + 185, 150, 50);
	fill(bgColor);
	rect(0, 150, width, height);

  fill("white");
	circle(x + 35, 245, 50);
	circle(x + 60, 220, 50);
	circle(x + 85, 245, 50);
	fill(bgColor);
	rect(0, 245, width, height);
	
	fill("white");
	circle(x + 250, 300, 50);
	circle(x + 275, 275, 50);
	circle(x + 300, 300, 50);
	fill(bgColor);
	rect(0, 300, width, height);

  // rainbow
  for (let i = -1; i < hours; i++) {
    x = map(i, -1, hours, 150, 0);
    let y = map(i, -1, hours, 150, 350);

    fill(rainbowColors[i + 1]);
    ellipse(width/2, height - x, width - y, 650);
  }

  fill(bgColor);
  ellipse(width/2, height, width - 350, 650);

  // grassy hill
  fill("#1d8f31");
  arc(width/2, height, width + 175, height/2, Math.PI, 0);

  // blades of grass
  fill("#135b20");
  for (let i = 0; i < secs; i++) {
    x = i * grassWidth;
    let x2 = x + grassWidth;
    let x3 = x + (x2 - x) / 2;
    triangle(x, height, x2, height, x3, height - 65);
  }
}
