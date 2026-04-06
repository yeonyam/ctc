let btn1;
let btn2;
let p1, p2, s1, s2, mov;
let mode = 0;
let w,h,x,y;
let startTime = null;

function preload() {
  p1 = loadImage("pgn.png")
  s2 = loadImage("blobs.png")
}


function setup() {
  createCanvas(400, 400);
  
  btn1 = createButton("give it a piece of bread")
  btn2 = createButton("smash it")
  
  mov = createVideo("pgnexplode.mp4")

  mov.hide();
  mov.volume(0);
  
  btn1.mousePressed(() => {
    mode = 1;
    mov.time(0);
    mov.play();
    mov.onended(() => {
      mode = 3;
    })
  });
  
  btn2.mousePressed(() => {
    mode = 2;
    mov.stop()
    startTime = millis();
  })

}

function draw() {
  background(255);

  text("pigeon", 10,10);
  
  if (mode == 0) {
    image(p1,0,0,width,height);
  }
  
  if (mode == 1) {
    if (mov.width > 0 && mov.height > 0) {
      if (mov.width / mov.height > width / height) {
        h = height;
        w = h * (mov.width / mov.height);
      } else {
        w = width;
        h = w / (mov.width / mov.height);
      }

      x = (width - w) / 2;
      y = (height - h) / 2;

      image(mov, x, y, w, h);
  }
  
  }

  if (mode == 2 && startTime !== null) {
    if (millis() - startTime < 3000) {
    image(s2,0,0,height, width)
  } else {window.location.href = "index.html";}
  }

  if (mode == 3) {
    window.location.href = "index.html"
  }

}