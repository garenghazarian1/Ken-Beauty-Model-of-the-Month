// ============================================
// KEN BEAUTY - HOME PAGE ANIMATIONS
// Premium Counter & Effects
// ============================================

// ============================================
// KPI COUNTER ANIMATION
// ============================================
const animateCounter = (element, target, suffix = '') => {
  const duration = 2000;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + suffix;
    }
  };
  
  updateCounter();
};

// Observe KPI cards for counter animation
const kpiObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const valueElement = entry.target.querySelector('.kpi-value');
      if (valueElement && !valueElement.dataset.animated) {
        const target = parseInt(valueElement.dataset.target);
        const suffix = valueElement.dataset.suffix || '';
        
        valueElement.dataset.animated = 'true';
        
        // Small delay for effect
        setTimeout(() => {
          animateCounter(valueElement, target, suffix);
        }, 200);
      }
    }
  });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.kpi-card').forEach((card) => {
    kpiObserver.observe(card);
  });
});

// ============================================
// MAGNETIC BUTTON EFFECT
// ============================================
document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translate(0, 0)';
  });
});

// ============================================
// STAGGERED CARD ANIMATIONS
// ============================================
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .step-item, .reward-card').forEach(card => {
  staggerObserver.observe(card);
});

// ============================================
// TEXT REVEAL ANIMATION
// ============================================
const revealText = (element) => {
  const text = element.textContent;
  element.innerHTML = '';
  
  text.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.cssText = `
      display: inline-block;
      opacity: 0;
      transform: translateY(20px);
      animation: revealChar 0.5s ease forwards ${i * 0.03}s;
    `;
    element.appendChild(span);
  });
};

// Add reveal animation keyframes
const revealStyle = document.createElement('style');
revealStyle.textContent = `
  @keyframes revealChar {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(revealStyle);

// ============================================
// SMOOTH SECTION TRANSITIONS
// ============================================
// Sections are visible by default - animations handled by CSS

// ============================================
// FLOATING ELEMENTS ANIMATION
// ============================================
const createFloatingElement = () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  for (let i = 0; i < 5; i++) {
    const float = document.createElement('div');
    float.style.cssText = `
      position: absolute;
      width: ${Math.random() * 100 + 50}px;
      height: ${Math.random() * 100 + 50}px;
      background: radial-gradient(circle, rgba(201, 169, 98, 0.05) 0%, transparent 70%);
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: floatElement ${Math.random() * 10 + 15}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
      pointer-events: none;
      z-index: 1;
    `;
    hero.appendChild(float);
  }
};

// Add float animation
const floatStyle = document.createElement('style');
floatStyle.textContent = `
  @keyframes floatElement {
    0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
    25% { transform: translate(30px, -30px) scale(1.1); opacity: 0.7; }
    50% { transform: translate(-20px, 20px) scale(0.9); opacity: 0.5; }
    75% { transform: translate(20px, 30px) scale(1.05); opacity: 0.6; }
  }
`;
document.head.appendChild(floatStyle);

document.addEventListener('DOMContentLoaded', createFloatingElement);

// Home animations initialized
// console.log('🎨 Home animations initialized');
