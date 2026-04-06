let textLog
let slider;
let prevValue;
let current;
let textThink;
let textPrint;
let btn;
let isSliding;


function setup() {
  createCanvas(400, 400);
  slider = createSlider(0,100,0);
  slider.position(10,10);
  slider.size(80);
  
  btn = createButton("move on");

  slider.mousePressed(() => {
    isSliding = true;
  });

  slider.mouseReleased(() => {
    isSliding = false;
  });

  btn.mousePressed(() => {
    window.location.href = "index3.html";
  });
}

function draw() {
  background(255);
  

  let words = ['r','e','a','l','f','a','k','e','t','r','u','t','h','l','i','e'];

  let think = 
      ['cat', 'unicorn', 'me', 'life', 'soup', 'dinner', 'sad', 'US state tax', 'low balance']
  
  let current = slider.value();
  
  if (isSliding) {
    textLog = random(words) + random(words) + random(words) + random(words);
    textThink = random(think);
  } else {  
    
       if (current == 0) {
    textLog = "real";
  } else if (current == 100) {
    textLog = "lie";
  } else if (current % 2 == 1) {
    textLog = "truth";
  } else if (current %2 == 0) {
    textLog = "fake";
  }
  
  }
 

    text(textLog, 100, 23);
    prevValue = current;
  
  
if (textLog == "real"&& textThink == "cat") {
  textPrint = "yes"}
  else if (textLog == "lie" && textThink == "life") {
  textPrint = "aww"}
  else if (textLog == "truth"&& textThink == "low balance") {
  textPrint = "bad"}
  else if (textLog == "fake" && textThink == "sad") {
  textPrint = "bad"}
  else if (textLog == "real" ||
  textLog == "lie" ||
  textLog == "truth" ||
  textLog == "fake"){
    textPrint = "hello"
  }

  text(textPrint, 210, 205);
  text(textThink, 200, 200);
  
//    if (btn.mousePressed) {
//     window.location.href = "";}
    
}