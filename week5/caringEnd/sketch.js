let player = {};
let goal = {};
let speed = 3;

function setup() {
  createCanvas(400, 400);
  goal.x = random(width)
  goal.y = random(height)
  player.x = width / 2;
  player.y = height / 2;
  
}

function draw() {
  background(255);
  
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= speed;
  }
  
  if (keyIsDown(RIGHT_ARROW)) {
    player.x += speed;
  }

  if (keyIsDown(UP_ARROW)) {
    player.y -= speed;
  }
  
  if (keyIsDown(DOWN_ARROW)) {
    player.y += speed;
  }
  
  noStroke();
  fill(255);
  circle(goal.x, goal.y, 30);
  
  fill(0);
  circle(player.x, player.y, 25);
  
  let d = dist(player.x, player.y, goal.x, goal.y);
  
  let tempText = "";
  
  if (d > 200) {
    tempText = "ice cold";
  } else if (d > 150) {
    tempText = "cold";
  } else if (d > 100) {
    tempText = "warm";
  } else if (d > 50) {
    tempText = "hot";
  } else if (d > 50) {
    tempText = "hot";
  } else if (d > 10) {
    tempText = "burning";
  } else {
    window.location.href = "index2.html"
  }
  
  textAlign(CENTER);
  textSize(16);
  fill(0);
  
  text(tempText, player.x, player.y - 20)
  
  
}