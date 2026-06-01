import './style.css';

// ============================================
// 🌸 FALLING PETALS
// ============================================
function createPetals() {
  const container = document.getElementById('petals-container');
  const petals = ['🌸', '🩷', '💮', '🏵️', '✿'];

  function spawnPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.fontSize = (Math.random() * 14 + 10) + 'px';
    petal.style.animationDuration = (Math.random() * 6 + 6) + 's';
    petal.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(petal);

    setTimeout(() => petal.remove(), 14000);
  }

  // Initial burst
  for (let i = 0; i < 8; i++) {
    setTimeout(() => spawnPetal(), i * 300);
  }

  // Continuous spawn
  setInterval(spawnPetal, 1500);
}

// ============================================
// 💕 FLOATING HEARTS (Hero)
// ============================================
function createFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const hearts = ['💕', '💖', '💗', '💝', '💘', '🩷', '♥️'];

  function spawnHeart() {
    const heart = document.createElement('div');
    heart.classList.add('float-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 18 + 12) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }

  for (let i = 0; i < 12; i++) {
    setTimeout(() => spawnHeart(), i * 500);
  }

  setInterval(spawnHeart, 1200);
}

// ============================================
// ✨ STARS (Wishes Section)
// ============================================
function createStars() {
  const container = document.getElementById('wishes-stars');
  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    star.style.setProperty('--delay', Math.random() * 4 + 's');
    star.style.width = (Math.random() * 3 + 1) + 'px';
    star.style.height = star.style.width;
    container.appendChild(star);
  }
}

// ============================================
// 👀 SCROLL REVEAL (Intersection Observer)
// ============================================
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal-item').forEach((el) => {
    observer.observe(el);
  });
}

// ============================================
// 🎆 CONFETTI
// ============================================
class Confetti {
  constructor() {
    this.canvas = document.getElementById('confetti-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  launch() {
    this.running = true;
    const colors = ['#ec4899', '#c084fc', '#f472b6', '#d8b4fe', '#fbbf24', '#f9a8d4', '#a78bfa', '#fb923c'];

    for (let i = 0; i < 150; i++) {
      this.particles.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 400,
        y: window.innerHeight / 2,
        vx: (Math.random() - 0.5) * 15,
        vy: Math.random() * -18 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.25,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }

    this.animate();
  }

  animate() {
    if (!this.running) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles = this.particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.006;
      p.vx *= 0.99;

      if (p.opacity <= 0) return false;

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;

      if (p.shape === 'rect') {
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }

      this.ctx.restore();
      return true;
    });

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

// ============================================
// 💝 LOVE BUTTON - Hearts explosion
// ============================================
function createHeartExplosion() {
  const hearts = ['💖', '💕', '💗', '💝', '💘', '🩷', '❤️', '💞'];
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.cssText = `
      position: fixed;
      font-size: ${Math.random() * 28 + 16}px;
      left: ${Math.random() * 100}%;
      bottom: -20px;
      z-index: 10001;
      pointer-events: none;
      animation: heartRise ${Math.random() * 3 + 2}s ease-out forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
}

// Add dynamic keyframes for heart rise
function addHeartRiseKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes heartRise {
      0% {
        transform: translateY(0) scale(0.5) rotate(0deg);
        opacity: 1;
      }
      50% {
        opacity: 1;
      }
      100% {
        transform: translateY(-120vh) scale(1.2) rotate(${Math.random() > 0.5 ? '' : '-'}360deg);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// ============================================
// 💖 HEART PARTICLES - Scattered to Heart Shape
// ============================================
class HeartParticles {
  constructor() {
    this.canvas = document.getElementById('heart-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animating = false;
    this.formed = false;
    this.progress = 0; // 0 = scattered, 1 = heart formed
    this.particleCount = 300;
    this.resize();
    window.addEventListener('resize', () => {
      this.resize();
      this.generateTargets();
      if (!this.animating) this.draw();
    });
    this.init();
    this.setupObserver();
  }

  resize() {
    this.canvas.width = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;
    this.cx = this.canvas.width / 2;
    this.cy = this.canvas.height / 2;
  }

  // Parametric heart shape: x=16sin³(t), y=-(13cos(t)-5cos(2t)-2cos(3t)-cos(4t))
  heartPoint(t, scale) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return {
      x: this.cx + x * scale,
      y: this.cy + y * scale - 20,
    };
  }

  generateTargets() {
    const scale = Math.min(this.canvas.width, this.canvas.height) / 55;
    this.particles.forEach((p, i) => {
      // Distribute particles along heart curve with some randomness
      const t = (i / this.particleCount) * Math.PI * 2 + Math.random() * 0.1;
      const target = this.heartPoint(t, scale);
      // Add small random offset for a filled look
      const fillOffset = Math.random() * scale * 6;
      const fillAngle = Math.random() * Math.PI * 2;
      p.tx = target.x + Math.cos(fillAngle) * fillOffset * 0.3;
      p.ty = target.y + Math.sin(fillAngle) * fillOffset * 0.3;
    });
  }

  init() {
    const colors = [
      '#ff6b9d', '#c44569', '#f78fb3', '#e84393',
      '#fd79a8', '#e17055', '#ff9ff3', '#f368e0',
      '#ff6b81', '#ee5a24', '#ff4757', '#ff6348',
    ];

    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        // Scattered positions (random across canvas)
        sx: Math.random() * (this.canvas.width + 400) - 200,
        sy: Math.random() * (this.canvas.height + 400) - 200,
        // Target positions (heart shape) - will be set by generateTargets
        tx: 0,
        ty: 0,
        // Current position
        x: 0,
        y: 0,
        // Appearance
        size: Math.random() * 3 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.5,
        // Movement wobble
        wobbleX: Math.random() * 4 - 2,
        wobbleY: Math.random() * 4 - 2,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        wobbleOffset: Math.random() * Math.PI * 2,
      });
    }

    this.generateTargets();

    // Start at scattered state
    this.particles.forEach((p) => {
      p.x = p.sx;
      p.y = p.sy;
    });

    // Initial draw
    this.draw();
    // Start idle floating animation
    this.startIdleAnimation();
  }

  startIdleAnimation() {
    const animate = () => {
      this.idleRAF = requestAnimationFrame(animate);
      this.draw();
    };
    animate();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const time = Date.now() * 0.001;

    this.particles.forEach((p) => {
      // Wobble effect
      const wobX = Math.sin(time * p.wobbleSpeed * 60 + p.wobbleOffset) * p.wobbleX * (1 - this.progress * 0.7);
      const wobY = Math.cos(time * p.wobbleSpeed * 60 + p.wobbleOffset) * p.wobbleY * (1 - this.progress * 0.7);

      const drawX = p.x + wobX;
      const drawY = p.y + wobY;

      // Glow effect when forming
      if (this.progress > 0.5) {
        const glowIntensity = (this.progress - 0.5) * 2;
        this.ctx.shadowBlur = 8 * glowIntensity;
        this.ctx.shadowColor = p.color;
      } else {
        this.ctx.shadowBlur = 0;
      }

      this.ctx.beginPath();
      this.ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.fill();
    });

    this.ctx.shadowBlur = 0;
    this.ctx.globalAlpha = 1;
  }

  formHeart() {
    if (this.formed) return;
    this.formed = true;

    const duration = 2500; // ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      // Ease-out cubic
      let t = Math.min(elapsed / duration, 1);
      t = 1 - Math.pow(1 - t, 3);
      this.progress = t;

      this.particles.forEach((p) => {
        p.x = p.sx + (p.tx - p.sx) * t;
        p.y = p.sy + (p.ty - p.sy) * t;
      });

      this.draw();

      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        // Show text after heart is formed
        document.querySelector('.heart-section-text').classList.add('visible');
        // Start gentle pulsing
        this.startPulse();
      }
    };

    requestAnimationFrame(animate);
  }

  startPulse() {
    let pulsePhase = 0;
    const pulse = () => {
      pulsePhase += 0.02;
      const scale = 1 + Math.sin(pulsePhase) * 0.03;

      this.particles.forEach((p) => {
        const dx = p.tx - this.cx;
        const dy = p.ty - this.cy;
        p.x = this.cx + dx * scale;
        p.y = this.cy + dy * scale;
      });

      this.draw();
      requestAnimationFrame(pulse);
    };
    pulse();
  }

  setupObserver() {
    const section = document.getElementById('heart-particles');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.formed) {
            // Small delay for dramatic effect
            setTimeout(() => this.formHeart(), 400);
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(section);
  }
}

// ============================================
// 🚀 INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all effects
  createPetals();
  createFloatingHearts();
  createStars();
  setupScrollReveal();
  addHeartRiseKeyframes();

  // Heart particles
  new HeartParticles();

  const confetti = new Confetti();

  // Love button click
  const loveBtn = document.getElementById('love-btn');
  loveBtn.addEventListener('click', () => {
    confetti.launch();
    createHeartExplosion();

    // Button animation feedback
    loveBtn.style.transform = 'scale(1.15)';
    setTimeout(() => {
      loveBtn.style.transform = '';
    }, 300);
  });

  // Hide scroll indicator on scroll
  const scrollIndicator = document.getElementById('scroll-indicator');
  let scrollHidden = false;
  window.addEventListener('scroll', () => {
    if (!scrollHidden && window.scrollY > 100) {
      scrollIndicator.style.opacity = '0';
      scrollIndicator.style.transition = 'opacity 0.5s ease';
      scrollHidden = true;
    }
  });
});
