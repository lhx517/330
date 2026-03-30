let gameState = 'start';
let lives = 3;
let path = [];
let startButton;
let hitCooldown = 0;
let shake = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('sans-serif'); // 設置字體
  generatePath(); // 生成隨機軌跡

  startButton = createButton('開始遊戲');
  startButton.position(width / 2 - 50, height / 2 + 50);
  startButton.mousePressed(startGame);
}

function generatePath() {
  path = [];
  let centerX = width / 2;
  let centerY = height / 2;
  let currentX = centerX;
  let currentY = centerY;
  path.push({x: currentX, y: currentY});

  // 生成曲折軌跡，填滿畫面
  for (let i = 0; i < 20; i++) { // 20個段落
    let angle = random(TWO_PI); // 隨機方向
    let distance = random(50, 150); // 隨機距離
    currentX += cos(angle) * distance;
    currentY += sin(angle) * distance;
    // 限制在畫面內
    currentX = constrain(currentX, 50, width - 50);
    currentY = constrain(currentY, 50, height - 50);
    path.push({x: currentX, y: currentY});
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  generatePath(); // 重新生成軌跡
  startButton.position(width / 2 - 50, height / 2 + 50);
}

function draw() {
  if (shake > 0) {
    translate(random(-5, 5), random(-5, 5));
    shake--;
  }
  background(220);

  if (gameState === 'start') {
    fill(0);
    noStroke();
    textAlign(CENTER);
    textSize(32);
    text('電流急急棒遊戲', width / 2, height / 2 - 50);
    textSize(16);
    text('點擊開始遊戲，沿著軌跡走到終點！', width / 2, height / 2);
  } else if (gameState === 'playing') {
    // 畫軌跡
    stroke(0);
    strokeWeight(15);
    noFill();
    beginShape();
    for (let p of path) {
      vertex(p.x, p.y);
    }
    endShape();

    // 畫終點
    fill(0, 255, 0);
    ellipse(path[path.length - 1].x, path[path.length - 1].y, 20);

    // 顯示生命
    fill(0);
    noStroke();
    textAlign(LEFT);
    textSize(20);
    text('生命: ' + lives, 20, 40);

    // 檢查鼠標
    if (hitCooldown <= 0 && !isOnPath(mouseX, mouseY)) {
      lives--;
      shake = 10; // 震動10幀
      hitCooldown = 30; // 30幀延遲
      if (lives <= 0) {
        gameState = 'end';
      }
    }
    if (hitCooldown > 0) hitCooldown--;

    // 檢查終點
    if (dist(mouseX, mouseY, path[path.length - 1].x, path[path.length - 1].y) < 10) {
      gameState = 'end';
    }
  } else if (gameState === 'end') {
    fill(0);
    noStroke();
    textAlign(CENTER);
    textSize(32);
    if (lives > 0) {
      text('恭喜過關！', width / 2, height / 2);
    } else {
      text('遊戲結束', width / 2, height / 2);
    }
  }
}

function isOnPath(x, y) {
  for (let i = 0; i < path.length - 1; i++) {
    let p1 = path[i];
    let p2 = path[i + 1];
    if (pointOnLine(x, y, p1.x, p1.y, p2.x, p2.y, 20)) {
      return true;
    }
  }
  return false;
}

function pointOnLine(px, py, x1, y1, x2, y2, threshold) {
  let d = dist(px, py, x1, y1) + dist(px, py, x2, y2);
  let lineLen = dist(x1, y1, x2, y2);
  return d >= lineLen - threshold && d <= lineLen + threshold;
}

function startGame() {
  gameState = 'playing';
  lives = 3;
  startButton.hide();
}