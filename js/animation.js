/**
 * HISANA FRIED CHICKEN - ANIMATION SCRIPT
 * Handles scroll reveals using IntersectionObserver API & smooth interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHoverEffects();
});

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-init, .reveal-stagger');
  
  if (!('IntersectionObserver' in window)) {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('reveal-active'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Unobserve after animating once
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

function initHoverEffects() {
  // Micro-interaction for buttons with icons (arrow shift)
  const animatedBtns = document.querySelectorAll('.group-hover-arrow');
  animatedBtns.forEach(btn => {
    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon) {
      btn.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateX(4px)';
        icon.style.transition = 'transform 0.2s ease';
      });
      btn.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateX(0px)';
      });
    }
  });
}
