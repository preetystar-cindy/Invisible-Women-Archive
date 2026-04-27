// 英文词库设定
// 主流话语：大写，体现压迫感、权威与宏大叙事
const mainstreamWords = [
  "MAINSTREAM", "AUTHORITY", "CENTER", "FOCUS", "NORM", 
  "GRAND NARRATIVE", "DOMINANT", "STANDARD", "POWER", 
  "BIG PICTURE", "MAJORITY", "NORMALCY", "VOCAL", "VISIBLE"
];

// 边缘话语：小写，体现微小、脆弱与交叉性困境
const minorityWords = [
  "aphasia", "double marginalization", "corners", "obscured pain", 
  "minority women", "invisible", "objectification", "stereotypes", 
  "voiceless", "margins", "intersectionality", "micro-struggles", 
  "absent under the gaze", "the other", "transparent"
];

// 存储生成的文字对象
let mWords = [];
let minWords = [];

// 交互变量
let currentX = 0;
let currentY = 0;
let currentRadius = 0;
let targetRadius = 0;
let lastMoveTime = 0;
let showHint = true;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  
  // 初始生成文字
  generateWords();
  
  currentX = width / 2;
  currentY = height / 2;
}

// 【新增】将生成文字的逻辑独立为一个函数，方便重复调用
function generateWords() {
  // 清空旧的数组
  mWords = [];
  minWords = [];
  
  // 重新生成主流层文字，铺满当前的 width 和 height
  for (let i = 0; i < 60; i++) {
    mWords.push({
      txt: random(mainstreamWords),
      x: random(width),
      y: random(height),
      size: random(40, 120)
    });
  }
  
  // 重新生成少数群体层文字，铺满当前的 width 和 height
  for (let i = 0; i < 150; i++) {
    minWords.push({
      txt: random(minorityWords),
      x: random(width),
      y: random(height),
      size: random(12, 18),
      angle: random(-0.3, 0.3)
    });
  }
}

function draw() {
  if (millis() - lastMoveTime > 800) {
    targetRadius = 0;
  }
  
  currentX += (mouseX - currentX) * 0.1;
  currentY += (mouseY - currentY) * 0.1;
  currentRadius += (targetRadius - currentRadius) * 0.05;
  
  // 第一层：主流话语层
  background(255);
  noStroke();
  fill(0, 40); 
  textStyle(BOLD);
  
  for (let w of mWords) {
    textSize(w.size);
    text(w.txt, w.x, w.y);
  }
  
  // 初始提示文字
  if (showHint) {
    let hintAlpha = map(currentRadius, 0, 100, 255, 0, true);
    fill(255, 0, 0, hintAlpha);
    textSize(20);
    textStyle(BOLD);
    text("Move your mouse to see the invisible\nClick to toggle FULLSCREEN", width / 2, height / 2);
  }

  // 第二层：少数群体层
  push(); 
  drawingContext.beginPath();
  drawingContext.arc(currentX, currentY, currentRadius, 0, TWO_PI);
  drawingContext.clip();
  
  background(10);
  
  fill(255, 200); 
  textStyle(NORMAL);
  
  for (let w of minWords) {
    push();
    translate(w.x, w.y);
    rotate(w.angle);
    textSize(w.size);
    text(w.txt, 0, 0);
    pop();
  }
  
  pop(); 
}

function mouseMoved() {
  lastMoveTime = millis();
  targetRadius = 200; 
  showHint = false;
}

function touchMoved() {
  lastMoveTime = millis();
  targetRadius = 160;
  showHint = false;
  return false; 
}

function mousePressed() {
  let fs = fullscreen();
  fullscreen(!fs);
}

// 【关键修改】在窗口大小改变时，重新调整画布大小，并重新铺满文字
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  generateWords(); // 重新生成文字坐标，填满新的全屏空间
}