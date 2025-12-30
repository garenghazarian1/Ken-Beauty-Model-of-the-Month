// ============================================
// KEN BEAUTY - PREMIUM INTERACTIONS
// ============================================

// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

// Navbar scroll effect
if (navbar) {
  let lastScroll = 0;
  
  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    
    lastScroll = currentScroll;
  });
}

// Mobile menu toggle
if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
    document.body.style.overflow = isOpen ? "hidden" : "";
    
    // Update ARIA attributes for accessibility
    hamburger.setAttribute("aria-expanded", isOpen);
    navMenu.setAttribute("aria-hidden", !isOpen);
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      document.body.style.overflow = "";
      hamburger.setAttribute("aria-expanded", "false");
      navMenu.setAttribute("aria-hidden", "true");
    });
  });
  
  // Close mobile menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      document.body.style.overflow = "";
      hamburger.setAttribute("aria-expanded", "false");
      navMenu.setAttribute("aria-hidden", "true");
      hamburger.focus();
    }
  });
}

// Active navigation link highlighting
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-menu a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.remove("active");

    if (
      currentPath.endsWith(href) ||
      (currentPath.endsWith("/") && href === "index.html") ||
      (currentPath.endsWith("/index.html") && href === "index.html") ||
      (currentPath.includes(href) &&
        href !== "../index.html" &&
        href !== "index.html")
    ) {
      link.classList.add("active");
    }
  });
});

// ============================================
// SCROLL ANIMATIONS - Intersection Observer
// ============================================
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -80px 0px",
};

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      
      // Add stagger delay for grid items
      const parent = entry.target.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children);
        const index = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 0.1}s`;
      }
    }
  });
}, observerOptions);

// Observe all elements that need animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".about-card, .step-item, .rule-card, .reward-card, .timeline-item, .kpi-card, .strategy-item, .contact-method, .contact-cta, .details-section, .guide-section, .fade-up, .fade-in, .scale-in"
  );

  animatedElements.forEach((el) => {
    animateOnScroll.observe(el);
  });
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = `
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 15l-6-6-6 6"/>
  </svg>
`;
scrollTopBtn.className = "scroll-top-btn";
scrollTopBtn.setAttribute("aria-label", "Scroll to top");
scrollTopBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(10px);
  color: #c9a962;
  border: 2px solid rgba(201, 169, 98, 0.5);
  font-size: 20px;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4), 0 0 20px rgba(201, 169, 98, 0.2);
`;

// Adjust scroll-top button position for larger screens
if (window.innerWidth >= 768) {
  scrollTopBtn.style.bottom = "40px";
  scrollTopBtn.style.right = "40px";
  scrollTopBtn.style.width = "50px";
  scrollTopBtn.style.height = "50px";
}

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 500) {
    scrollTopBtn.style.opacity = "1";
    scrollTopBtn.style.visibility = "visible";
  } else {
    scrollTopBtn.style.opacity = "0";
    scrollTopBtn.style.visibility = "hidden";
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollTopBtn.addEventListener("mouseenter", () => {
  scrollTopBtn.style.transform = "translateY(-5px)";
  scrollTopBtn.style.background = "linear-gradient(135deg, #c9a962 0%, #e8d5a3 50%, #c9a962 100%)";
  scrollTopBtn.style.color = "#0a0a0a";
  scrollTopBtn.style.borderColor = "#c9a962";
  scrollTopBtn.style.boxShadow = "0 8px 30px rgba(201, 169, 98, 0.6), 0 0 40px rgba(201, 169, 98, 0.4)";
});

scrollTopBtn.addEventListener("mouseleave", () => {
  scrollTopBtn.style.transform = "translateY(0)";
  scrollTopBtn.style.background = "rgba(26, 26, 26, 0.95)";
  scrollTopBtn.style.color = "#c9a962";
  scrollTopBtn.style.borderColor = "rgba(201, 169, 98, 0.5)";
  scrollTopBtn.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.4), 0 0 20px rgba(201, 169, 98, 0.2)";
});

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// PARALLAX EFFECT ON HERO (subtle)
// ============================================
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
  });
}

// ============================================
// CURSOR GLOW EFFECT (Desktop only)
// ============================================
if (window.innerWidth > 1024) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-glow';
  cursor.style.cssText = `
    position: fixed;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(201, 169, 98, 0.08) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursor);

  let cursorVisible = false;
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    if (!cursorVisible) {
      cursor.style.opacity = '1';
      cursorVisible = true;
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorVisible = false;
  });
}

// Premium experience loaded
// console.log('✨ Ken Beauty - Premium Experience Loaded');
