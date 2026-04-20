// ============================================================
// PARTICLE SYSTEM — Canvas Background
// ============================================================

const ParticleSystem = (function() {
  let canvas, ctx;
  let particles = [];
  let animationId;
  let isRunning = false;

  const CONFIG = {
    particleCount: 60,
    connectionDistance: 140,
    speed: 0.3,
    particleSize: 1.5,
    colorBase: [67, 97, 238],
    colorAlpha: 0.35,
    lineAlpha: 0.08
  };

  class Particle {
    constructor(w, h) {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * CONFIG.speed;
      this.vy = (Math.random() - 0.5) * CONFIG.speed;
      this.size = Math.random() * CONFIG.particleSize + 0.5;
    }

    update(w, h) {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > w) this.vx *= -1;
      if (this.y < 0 || this.y > h) this.vy *= -1;
    }
  }

  function init(canvasId) {
    canvas = document.getElementById(canvasId);
    if (!canvas) return;

    ctx = canvas.getContext('2d');
    resize();

    for (let i = 0; i < CONFIG.particleCount; i++) {
      particles.push(new Particle(canvas.width, canvas.height));
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    isRunning = true;
    animate();
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function handleVisibility() {
    if (document.hidden) {
      isRunning = false;
      cancelAnimationFrame(animationId);
    } else {
      isRunning = true;
      animate();
    }
  }

  function animate() {
    if (!isRunning || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(p => {
      p.update(canvas.width, canvas.height);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.colorBase.join(',')}, ${CONFIG.colorAlpha})`;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectionDistance) {
          const alpha = (1 - dist / CONFIG.connectionDistance) * CONFIG.lineAlpha;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${CONFIG.colorBase.join(',')}, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  function destroy() {
    isRunning = false;
    cancelAnimationFrame(animationId);
    particles = [];
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', handleVisibility);
  }

  return { init, destroy };
})();

window.ParticleSystem = ParticleSystem;
