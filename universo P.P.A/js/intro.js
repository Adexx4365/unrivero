// --- Partículas de fondo tipo nebulosa ---
const canvas = document.getElementById('canvasParticulas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particulas = [];
const cantidad = 150;

for (let i = 0; i < cantidad; i++) {
  particulas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radio: Math.random() * 2,
    velocidadX: (Math.random() - 0.5) * 0.3,
    velocidadY: (Math.random() - 0.5) * 0.3,
    color: Math.random() > 0.5 ? '#8855ff' : '#ffffff',
  });
}

function animarParticulas() {
  requestAnimationFrame(animarParticulas);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particulas.forEach((p) => {
    p.x += p.velocidadX;
    p.y += p.velocidadY;

    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
}
animarParticulas();
// --- Secuencia de aparición del texto ---
setTimeout(() => {
  document.getElementById('tituloIntro').classList.add('mostrar');
}, 500);

setTimeout(() => {
  document.getElementById('mensajeIntro').classList.add('mostrar');
}, 2500);

setTimeout(() => {
  document.getElementById('btnEntrar').classList.add('mostrar');
}, 4500);

// --- Botón para entrar al universo ---
document.getElementById('btnEntrar').addEventListener('click', () => {
  document.getElementById('intro').classList.add('oculto');
});