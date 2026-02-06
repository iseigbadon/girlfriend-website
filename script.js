// ============================================
// GLOBAL SCRIPT - ALL PAGES
// ============================================

// Optimized Cursor Glow with Throttle
let cursorX = 0, cursorY = 0;
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  
  if (cursorGlow) {
    requestAnimationFrame(() => {
      cursorGlow.style.left = (cursorX - 30) + 'px';
      cursorGlow.style.top = (cursorY - 30) + 'px';
    });
  }
});

// ============================================
// PARTICLE SYSTEM - Optimized
// ============================================
function createParticles(x, y, count = 20, colors = ["#ff1493", "#ff69b4", "#ff6b9d", "#c71585"]) {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.style.position = "fixed";
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.width = "6px";
    particle.style.height = "6px";
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.borderRadius = "50%";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "1000";
    particle.style.boxShadow = `0 0 10px currentColor`;
    
    document.body.appendChild(particle);
    
    const angle = (Math.PI * 2 * i) / count;
    const velocity = 4 + Math.random() * 6;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    let posX = x, posY = y, life = 1, vxCurrent = vx, vyCurrent = vy;
    
    function animate() {
      life -= 0.015;
      if (life < 0) {
        particle.remove();
        return;
      }
      
      vyCurrent += 0.1;
      posX += vxCurrent;
      posY += vyCurrent;
      
      particle.style.left = posX + "px";
      particle.style.top = posY + "px";
      particle.style.opacity = life;
      requestAnimationFrame(animate);
    }
    animate();
  }
}

// ============================================
// PARALLAX - Optimized with RAF
// ============================================
let ticking = false;
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  lastScrollY = window.scrollY;
  if (!ticking) {
    requestAnimationFrame(() => {
      const page = document.querySelector('.page');
      if (page) {
        page.style.transform = `translateY(${lastScrollY * 0.5}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

// ============================================
// MOUSE PARALLAX - Hero Content
// ============================================
document.addEventListener("mousemove", (e) => {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const speed = 25;
    const x = (window.innerWidth / 2 - e.clientX) / speed;
    const y = (window.innerHeight / 2 - e.clientY) / speed;
    heroContent.style.transform = `translateX(${x}px) translateY(${y}px)`;
  }
});

// ============================================
// INTERSECTION OBSERVER - Lazy animations
// ============================================
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.word, .soft-text, .question-lead, .verse, .answer-text').forEach(el => {
  observer.observe(el);
});
