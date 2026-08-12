/**
 * HISANA FRIED CHICKEN - ANIMATED COUNTER SCRIPT
 * Runs smooth increment counter animation when statistics section enters viewport.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
});

function initCounters() {
  const counterElements = document.querySelectorAll('[data-counter-target]');
  if (counterElements.length === 0) return;

  let hasAnimated = false;

  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-counter-target'), 10);
    const suffix = el.getAttribute('data-counter-suffix') || '';
    const duration = 2000; // ms
    const stepTime = 20; // ms
    const totalSteps = duration / stepTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / totalSteps;
      // Ease out cubic
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(target * easeOutProgress);

      el.textContent = currentValue.toLocaleString() + suffix;

      if (currentStep >= totalSteps) {
        el.textContent = target.toLocaleString() + suffix;
        clearInterval(timer);
      }
    }, stepTime);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counterElements.forEach(animateCount);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  } else {
    // Fallback observe individual elements
    counterElements.forEach(el => observer.observe(el));
  }
}
