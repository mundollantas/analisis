// Hero mesh animation inspired by data waveforms
const canvas = document.getElementById('heroMesh');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const points = 32;
  const amplitude = 40;
  let time = 0;

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = () => {
    const { width, height } = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, 'rgba(44, 125, 240, 0.7)');
    gradient.addColorStop(1, 'rgba(58, 232, 175, 0.6)');

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 1.4;

    const stepX = width / (points - 1);

    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      for (let x = 0; x < points; x += 1) {
        const px = x * stepX;
        const phase = (i / 6) * Math.PI * 2;
        const py = height / 2 + Math.sin(x * 0.35 + time + phase) * amplitude * Math.cos(time / 2 + i);
        if (x === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    time += 0.015;
    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize);
}

// Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal effect for cards
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.service-card, .case-card, .about__grid article').forEach((card) => {
  card.classList.add('pre-view');
  observer.observe(card);
});
