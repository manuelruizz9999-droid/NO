const scenes = document.querySelectorAll(".scene");
let current = 0;

function showScene(i) {
  scenes.forEach(s => s.classList.remove("active"));
  scenes[i].classList.add("active");
}

/* TYPING */
const typingText = "Desde que llegaste a mi vida, todo cambió para bien…";
let index = 0;
const typingEl = document.getElementById("typing");

function type() {
  if (index < typingText.length) {
    typingEl.textContent += typingText.charAt(index);
    index++;
    setTimeout(type, 60);
  }
}
type();

/* NAVEGACIÓN */
document.getElementById("toCards").onclick = () => showScene(1);
document.getElementById("toQuestion").onclick = () => showScene(2);

/* BOTÓN NO */
const noBtn = document.getElementById("no");
noBtn.addEventListener("mouseover", () => {
  noBtn.textContent = "¿Segura? 😳";
  noBtn.style.transform = "scale(0.9)";
});

/* BOTÓN SÍ */
document.getElementById("yes").onclick = () => {
  showScene(3);
  startConfetti();
};

/* CONFETTI */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

function startConfetti() {
  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      dy: Math.random() * 4 + 2
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => {
    p.y += p.dy;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
