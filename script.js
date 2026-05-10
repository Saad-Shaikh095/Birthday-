// ===== SELECT ELEMENTS =====
const surpriseBtn = document.getElementById("surpriseBtn");
const landingPage = document.getElementById("landing-page");
const gamePage = document.getElementById("game-page");
const balloonContainer = document.getElementById("balloon-container");
const finalMessage = document.getElementById("final-message");

const confettiCanvas = document.getElementById("confetti-canvas");
const ctx = confettiCanvas.getContext("2d");
const video = document.getElementById("finalVideo");

// 🎵 ADD YOUR SONG HERE
const bgMusic = document.getElementById("bgMusic"); // make sure this exists in HTML

// ===== DATA =====
const countdownNumbers = [5, 4, 3, 2, 1];
const balloonColors = ["color1", "color2", "color3", "color4", "color5"];

let currentBalloonIndex = 0;
let poppedCount = 0;

let confettiPieces = [];
let confettiAnimationId = null;

let flowerInterval;
let sparkleInterval;

// ===== START GAME =====
surpriseBtn.addEventListener("click", () => {

  // ✅ PLAY MUSIC (important fix)
  if (bgMusic) {
    bgMusic.play().catch(() => {
      console.log("Autoplay blocked, user interaction required");
    });
  }

  landingPage.classList.remove("active");
  gamePage.classList.add("active");

  setTimeout(showNextBalloon, 400);
});

// ===== BALLOON LOGIC =====
function showNextBalloon() {
  if (currentBalloonIndex >= countdownNumbers.length) return;

  const balloon = document.createElement("div");
  balloon.classList.add("balloon", balloonColors[currentBalloonIndex]);

  balloon.style.left = `${10 + Math.random() * 75}%`;

  const num = document.createElement("div");
  num.classList.add("balloon-number");
  num.textContent = countdownNumbers[currentBalloonIndex];

  const string = document.createElement("div");
  string.classList.add("balloon-string");

  balloon.appendChild(num);
  balloon.appendChild(string);
  balloonContainer.appendChild(balloon);

  let popped = false;

  balloon.addEventListener("click", () => {
    if (popped) return;
    popped = true;

    balloon.classList.add("pop");
    poppedCount++;

    setTimeout(() => {
      balloon.remove();

      if (poppedCount === countdownNumbers.length) {
        showFinalMessage();
      } else {
        showNextBalloon();
      }
    }, 380);
  });

  currentBalloonIndex++;
}

// ===== FINAL MESSAGE =====
function showFinalMessage() {
  finalMessage.classList.remove("hidden");
  startConfetti();
}

// ===== CONFETTI =====
function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfettiPiece() {
  const colors = ["#ff4fa3", "#ffd166", "#7cf7ff", "#7dff7d", "#ffffff", "#c792ff"];
  return {
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * -confettiCanvas.height,
    size: 6 + Math.random() * 8,
    speedY: 2 + Math.random() * 4,
    speedX: -2 + Math.random() * 4,
    rotation: Math.random() * 360,
    rotationSpeed: -8 + Math.random() * 16,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 0.7 + Math.random() * 0.3
  };
}

function initConfetti() {
  confettiPieces = [];
  for (let i = 0; i < 180; i++) {
    confettiPieces.push(createConfettiPiece());
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach(piece => {
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.globalAlpha = piece.opacity;
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
    ctx.restore();
  });
}

function updateConfetti() {
  confettiPieces.forEach(piece => {
    piece.y += piece.speedY;
    piece.x += piece.speedX;
    piece.rotation += piece.rotationSpeed;

    if (piece.y > confettiCanvas.height + 20) {
      piece.y = -20;
      piece.x = Math.random() * confettiCanvas.width;
    }
  });
}

function animateConfetti() {
  updateConfetti();
  drawConfetti();
  confettiAnimationId = requestAnimationFrame(animateConfetti);
}

function startConfetti() {
  initConfetti();
  if (!confettiAnimationId) animateConfetti();
}

// ===== CONTINUE BUTTON =====
document.getElementById("continueBtn").addEventListener("click", () => {
  gamePage.classList.remove("active");
  document.getElementById("cake-page").classList.add("active");
});

// ===== 🌸 PETAL RAIN =====
function startFlowerRain() {
  if (flowerInterval) return; // prevent multiple intervals

  flowerInterval = setInterval(() => {
    const flower = document.createElement("div");
    flower.classList.add("flower");

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = (6 + Math.random() * 5) + "s";

    document.body.appendChild(flower);

    setTimeout(() => flower.remove(), 8000);
  }, 150);
}

// ===== ✨ SPARKLES =====
function startSparkles() {
  if (sparkleInterval) return;

  sparkleInterval = setInterval(() => {
    const s = document.createElement("div");
    s.classList.add("sparkle");

    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = (6 + Math.random() * 6) + "s";

    document.body.appendChild(s);

    setTimeout(() => s.remove(), 10000);
  }, 200);
}

// ===== CAKE LOGIC =====
const cake = document.getElementById("cake");
const candles = document.querySelectorAll(".candle");
const nextBtn = document.getElementById("nextSurpriseBtn");

let step = 0;

cake.addEventListener("click", () => {

  if (step === 0) {
    candles.forEach(c => c.classList.add("blown"));
    step++;
    return;
  }

  if (step === 1) {
    cake.classList.add("cut");
    step++;

    setTimeout(() => {
      startFlowerRain();

      cake.style.opacity = "0";
      cake.style.transform = "scale(0.5)";

      setTimeout(() => {
        nextBtn.classList.remove("hidden");
      }, 600);

    }, 800);
  }
});

// ===== FINAL PAGE =====
nextBtn.addEventListener("click", () => {

  const cakePage = document.getElementById("cake-page");
  const messagePage = document.getElementById("message-page");
  const videoPage = document.getElementById("video-page");

  // safety checks (prevents full crash)
  if (cakePage) cakePage.classList.remove("active");
  if (messagePage) messagePage.classList.add("active");

  showMessage();
  startSparkles();
  startFlowerRain();

  setTimeout(() => {

    if (messagePage) messagePage.classList.remove("active");
    if (videoPage) videoPage.classList.add("active");

    const video = document.getElementById("finalVideo");

    // SAFE VIDEO PLAY (no crash possible)
    if (video) {
      try {
        video.currentTime = 0;
        video.muted = true;
        video.load();

        const playPromise = video.play();

        if (playPromise !== undefined) {
          playPromise.catch(err => {
            console.log("Video autoplay blocked:", err);
          });
        }

      } catch (e) {
        console.log("Video error:", e);
      }
    }

  }, 17000);

});
// ===== MESSAGE =====
function showMessage() {
  const target = document.getElementById("typedMessage");

  target.innerText = `Happy Birthday Saad 💖
Saad, Thankyou for coming in my life, you are the biggest blessing for me.
Your smile, your care, your presence means a lot to me 🫶
Stay happy always and keep shining 🌟
May all your dreams come true..
You are very special ❤️`;
}

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("finalVideo");

  if (!video) {
    console.log("Video not found yet");
    return;
  }

  // when video page becomes active
  const videoPage = document.getElementById("video-page");

  const observer = new MutationObserver(() => {
    if (videoPage.classList.contains("active")) {
      
      video.currentTime = 0;

      video.load();

      // autoplay attempt
      video.play().then(() => {
        console.log("Video started");

        // enable sound AFTER start
        setTimeout(() => {
          video.muted = false;
          video.volume = 1;
        }, 1000);

      }).catch(err => {
        console.log("Autoplay blocked:", err);
      });
    }
  });

  observer.observe(videoPage, { attributes: true });
});

const videoPage = document.getElementById("video-page");

if (videoPage) {
  const observer = new MutationObserver(() => {

    if (videoPage.classList.contains("active")) {

      const bgMusic = document.getElementById("bgMusic");

      if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
      }

      observer.disconnect();
    }
  });

  observer.observe(videoPage, { attributes: true });
}