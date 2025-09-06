let img1, img2, img3, img4, img5, img6;
let imgs = [];
let yOff = []; // offsets acumulados por sección (ESCALADOS)
let totalW = 0;        // ancho natural máximo (no escalado)
let totalH = 0;        // alto natural total (no escalado)
let baseW = 0;         // ancho real del canvas (responsive)
let scaleF = 1;        // factor de escala = baseW / totalW
let cnv;               // referencia al canvas

let customFont; // tipo/LustScript-Regular.ttf

// --- Música ---
let music;
let musicStarted = false;

// Botones
let btn = { x: 0, y: 0, w: 0, h: 0 };            // pantalla 1
let btnAsistencia = { x: 0, y: 0, w: 0, h: 0 };  // pantalla 4
let btnRegalo = { x: 0, y: 0, w: 0, h: 0 };      // pantalla 5 (pill copiar)

const ALIAS_REGALO = "renata.martins.10";
let copyMsgUntil = 0;

// ---------- Fecha objetivo (21 nov 20:00) ----------
function buildTargetDate() {
  const now = new Date();
  const y = now.getFullYear();
  const t = new Date(y, 10, 21, 20, 0, 0);
  return t.getTime() <= now.getTime() ? new Date(y + 1, 10, 21, 20, 0, 0) : t;
}
let targetDate = buildTargetDate();

function preload() {
  img1 = loadImage("fotos/rena1.png");
  img2 = loadImage("fotos/rena2.png");
  img3 = loadImage("fotos/rena3.png");
  img4 = loadImage("fotos/rena4.png");
  img5 = loadImage("fotos/rena5.png");
  img6 = loadImage("fotos/rena6.png");
  customFont = loadFont("tipo/LustScript-Regular.ttf");
}

function setup() {
  imgs = [img1, img2, img3, img4, img5, img6];

  // Dimensiones NATURALES
  totalW = 0;
  totalH = 0;
  for (let i = 0; i < imgs.length; i++) {
    const im = imgs[i];
    if (!im || im.width === 0 || im.height === 0) continue;
    totalW = Math.max(totalW, im.width);
    totalH += im.height;
  }

  // Canvas inicial + estilos centrados
  cnv = createCanvas(10, 10);
  cnv.style('display', 'block');
  cnv.style('margin', '0 auto');
  // permite gestos táctiles para que el documento scrollee
  cnv.style('touch-action', 'auto');

  // Asegurar scroll en body
  document.body.style.overflowY = 'auto';

  frameRate(1);
  textAlign(CENTER);

  // Música
  music = new Audio("musica/musica.mp3");
  music.loop = true;
  music.volume = 0.6;

  layout(); // layout responsive inicial
}

function layout() {
  baseW = Math.min(windowWidth, totalW);
  if (baseW <= 0) baseW = totalW;
  scaleF = baseW / totalW;

  yOff = [];
  let totalScaledH = 0;
  for (let i = 0; i < imgs.length; i++) {
    yOff[i] = totalScaledH;
    const im = imgs[i];
    const hScaled = im.height * scaleF;
    totalScaledH += hScaled;
  }

  resizeCanvas(baseW, totalScaledH);

  calcularBoton();
  calcularBotonAsistencia();
  calcularBtnRegalo();
}

// ---------- Música ----------
function startMusic() {
  if (music && !musicStarted) {
    musicStarted = true;
    music.play().catch(() => {
      musicStarted = false;
    });
  }
}

function draw() {
  background(255);

  // Pantallas
  image(imgs[0], 0, yOff[0], imgs[0].width * scaleF, imgs[0].height * scaleF);
  drawPantalla1();

  image(imgs[1], 0, yOff[1], imgs[1].width * scaleF, imgs[1].height * scaleF);
  drawPantalla2(yOff[1], imgs[1].height * scaleF);

  image(imgs[2], 0, yOff[2], imgs[2].width * scaleF, imgs[2].height * scaleF);
  drawPantalla3(yOff[2], imgs[2].height * scaleF);

  image(imgs[3], 0, yOff[3], imgs[3].width * scaleF, imgs[3].height * scaleF);
  drawPantalla4(yOff[3], imgs[3].height * scaleF);

  image(imgs[4], 0, yOff[4], imgs[4].width * scaleF, imgs[4].height * scaleF);
  drawPantalla5(yOff[4], imgs[4].height * scaleF);

  image(imgs[5], 0, yOff[5], imgs[5].width * scaleF, imgs[5].height * scaleF);
  drawPantalla6(yOff[5], imgs[5].height * scaleF);
}

// ---------- Helpers ----------
function ts(rel) { return constrain(baseW * rel, 12, 180); }
function pad(n) { return n < 10 ? "0" + n : "" + n; }

// ---------- Pantallas ----------
function drawPantalla1() {
  const baseY = yOff[0];
  const h = imgs[0].height * scaleF;

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(ts(0.16));
  text("Renata", baseW / 2, baseY + h * 0.20);

  textFont("Georgia");
  textSize(ts(0.065));
  text("Mis quince", baseW / 2, baseY + h * 0.29);

  dibujarBoton(btn, "Click para empezar");
}

function drawPantalla2(yBase, h) {
  const centerX = baseW / 2;

  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  const secTotal = Math.max(0, Math.floor(diff / 1000));
  const d = Math.floor(secTotal / 86400);
  const hhs = Math.floor((secTotal % 86400) / 3600);
  const m = Math.floor((secTotal % 3600) / 60);
  const s = secTotal % 60;

  textFont("Georgia");
  fill("#7a5d67");
  textSize(ts(0.06));
  text("FALTAN", centerX, yBase + h * 0.13);

  textSize(ts(0.09));
  text(`${pad(d)} : ${pad(hhs)} : ${pad(m)} : ${pad(s)}`, centerX, yBase + h * 0.20);

  textSize(ts(0.035));
  fill("#a38593");
  text("DÍAS     HORAS     MINS     SEGS", centerX, yBase + h * 0.24);

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(ts(0.35));
  text("21", centerX, yBase + h * 0.52);

  textFont("Georgia");
  textSize(ts(0.07));
  text("Noviembre", centerX, yBase + h * 0.67);

  textSize(ts(0.06));
  text("20:00 HS", centerX, yBase + h * 0.88);
}

function drawPantalla3(yBase, h) {
  const cx = baseW / 2;
  textAlign(CENTER);

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(ts(0.13));
  text("La soñada", cx, yBase + h * 0.25);

  textSize(ts(0.11));
  text("eventos", cx, yBase + h * 0.31);

  textFont("Georgia");
  fill("#a38593");
  textSize(constrain(ts(0.01), 12, 18));
  text("JOSÉ HERNÁNDEZ 615", cx, yBase + h * 0.36);

  textFont("Georgia");
  fill("#a38593");
  textSize(constrain(ts(0.038), 11, 16));
  text("Dress code", cx, yBase + h * 0.59);

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(ts(0.12));
  text("Elegante", cx, yBase + h * 0.62);
}

function drawPantalla4(yBase, h) {
  const cx = baseW / 2;
  textAlign(CENTER);

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(ts(0.12));
  text("¡Te espero!", cx, yBase + h * 0.22);

  dibujarBoton(btnAsistencia, "Confirmar asistencia", cx, yBase + h * 0.52);
}

function drawPantalla5(yBase, h) {
  const cx = baseW / 2;

  textAlign(CENTER);

  textFont("Georgia");
  fill("#7a5d67");
  textSize(constrain(ts(0.09), 28, 40));
  text("¡Tu presencia es el\nregalo más importante!", cx, yBase + h * 0.18);

  textFont("Georgia");
  fill("#a38593");
  textSize(constrain(ts(0.04), 14, 20));
  const p =
    "Pero si querés hacerme un regalo, en el salón vas a encontrar un buzón donde podés dejar tu sobre, o podés depositar a la siguiente cuenta:";
  textWrap(WORD);
  const wText = Math.min(baseW * 0.7, 480);
  text(p, cx - wText / 2, yBase + h * 0.30, wText);

  dibujarPill(btnRegalo, ALIAS_REGALO, cx, yBase + h * 0.48);

  if (millis() < copyMsgUntil) {
    noStroke();
    fill("#7a5d67");
    textSize(constrain(ts(0.045), 14, 20));
    text("¡Copiado!", cx, yBase + h * 0.58);
  }
}

function drawPantalla6(yBase, h) {
  const cx = baseW / 2;
  textAlign(CENTER);

  textFont("Georgia");
  fill("#7a5d67");
  textSize(constrain(ts(0.06), 18, 28));
  text("¡Nos vemos!", cx, yBase + h * 0.28);

  textFont(customFont || "Georgia");
  fill("#7a5d67");
  textSize(constrain(ts(0.19), 36, 90));
  text("Renata", cx, yBase + h * 0.38);
}

// ---------- Componentes ----------
function dibujarBoton(b, label, cx, cy) {
  if (cx !== undefined && cy !== undefined) {
    b.w = Math.min(baseW * 0.8, 360);
    b.h = 56;
    b.x = cx - b.w / 2;
    b.y = cy - b.h / 2;
  }

  push();
  drawingContext.shadowColor = "rgba(0,0,0,0.15)";
  drawingContext.shadowBlur = 12;
  drawingContext.shadowOffsetY = 2;
  stroke("#d8c2b8");
  strokeWeight(2);
  fill("#f6ede9");
  rect(b.x, b.y, b.w, b.h, b.h / 2);
  pop();

  noStroke();
  fill("#7a5d67");
  textFont("Georgia");
  textSize(constrain(ts(0.055), 18, 26));
  textAlign(CENTER, CENTER);
  text(label, b.x + b.w / 2, b.y + b.h / 2);
}

function dibujarPill(b, label, cx, cy) {
  b.w = Math.min(baseW * 0.8, 380);
  b.h = 56;
  b.x = cx - b.w / 2;
  b.y = cy - b.h / 2;

  push();
  drawingContext.shadowColor = "rgba(0,0,0,0.12)";
  drawingContext.shadowBlur = 12;
  drawingContext.shadowOffsetY = 2;
  stroke("#e1cfc7");
  strokeWeight(2);
  fill("#f6ede9");
  rect(b.x, b.y, b.w, b.h, b.h);
  pop();

  noStroke();
  fill("#7a5d67");
  textFont("Georgia");
  textSize(constrain(ts(0.06), 18, 26));
  textAlign(CENTER, CENTER);
  text(label, b.x + b.w / 2, b.y + b.h / 2);
}

// ---------- Interacción (unificada para mouse y touch) ----------
function handlePress(px, py) {
  // botón 1 → scroll a pantalla 2
  if (hit(btn, px, py)) {
    window.scrollTo({ top: yOff[1], behavior: "smooth" });
    return;
  }

  // botón asistencia → abrir form (iOS en misma pestaña)
  if (hit(btnAsistencia, px, py)) {
    const url = "https://docs.google.com/forms/d/e/1FAIpQLScCiOUPBfx_Er-e83lCCo0AmpFXj3rC_RMJYD-0LmAvgnXX_w/viewform?usp=sharing&ouid=105255143145773871085";
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (isIOS) {
      window.location.href = url; // evita bloqueo de popups en iOS
    } else {
      window.open(url, "_blank", "noopener");
    }
    return;
  }

  // botón regalo → copiar alias
  if (hit(btnRegalo, px, py)) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(ALIAS_REGALO).then(() => {
        copyMsgUntil = millis() + 2000;
      }).catch(() => {
        // fallback
        prompt("Copiá el alias:", ALIAS_REGALO);
      });
    } else {
      // fallback
      prompt("Copiá el alias:", ALIAS_REGALO);
    }
    return;
  }
}

function mousePressed() {
  startMusic();
  handlePress(mouseX, mouseY);
}

// En varios móviles, los taps no disparan mousePressed: duplicamos en touchEnded.
function touchStarted() {
  startMusic();
  // no devolvemos false para no bloquear el scroll
}

function touchEnded() {
  // mouseX/mouseY están actualizados en p5 también para touch
  handlePress(mouseX, mouseY);
  // Devolvemos false SOLO aquí para indicar que ya manejamos el tap (evita "ghost click").
  return false;
}

function mouseMoved() {
  if (hit(btn, mouseX, mouseY) || hit(btnAsistencia, mouseX, mouseY) || hit(btnRegalo, mouseX, mouseY)) {
    cursor("pointer");
  } else {
    cursor("default");
  }
}

// ---------- Helpers ----------
function hit(b, x, y) {
  return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;
}

function calcularBoton() {
  const h = imgs[0].height * scaleF;
  btn.w = Math.min(baseW * 0.8, 360);
  btn.h = 56;
  btn.x = (baseW - btn.w) / 2;
  btn.y = yOff[0] + h * 0.72;
}

function calcularBotonAsistencia() {
  const h = imgs[3].height * scaleF;
  btnAsistencia.w = Math.min(baseW * 0.8, 360);
  btnAsistencia.h = 56;
  btnAsistencia.x = (baseW - btnAsistencia.w) / 2;
  btnAsistencia.y = yOff[3] + h * 0.52 - btnAsistencia.h / 2;
}

function calcularBtnRegalo() {
  const h = imgs[4].height * scaleF;
  btnRegalo.w = Math.min(baseW * 0.8, 380);
  btnRegalo.h = 56;
  btnRegalo.x = (baseW - btnRegalo.w) / 2;
  btnRegalo.y = yOff[4] + h * 0.48 - btnRegalo.h / 2;
}

function windowResized() { layout(); }