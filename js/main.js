/**
 * HISANA FRIED CHICKEN - MAIN SCRIPT
 * Manages sticky navbar, mobile menu drawer, modal triggers, back to top button, and form handling.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initModals();
  initBackToTop();
  initFormHandlers();
});

// Sticky Navbar Scroll effect
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('bg-white/95', 'shadow-md', 'backdrop-blur-md', 'py-3');
      navbar.classList.remove('bg-transparent', 'py-5');
    } else {
      navbar.classList.remove('bg-white/95', 'shadow-md', 'backdrop-blur-md', 'py-3');
      navbar.classList.add('bg-transparent', 'py-5');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// Mobile Menu Drawer Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-menu-drawer');
  const overlay = document.getElementById('mobile-menu-overlay');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.remove('translate-x-full');
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.add('translate-x-full');
    overlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  navLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

// Modal handling (Franchise, Outlet Detail, Quick View)
function initModals() {
  // Generic modal close elements
  const modalCloseBtns = document.querySelectorAll('[data-close-modal]');
  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-container');
      if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });

  // Close modal when clicking outside content container
  const modals = document.querySelectorAll('.modal-container');
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });

  // Global escape key listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(m => m.classList.add('hidden'));
      document.body.style.overflow = '';
    }
  });
}

// Open Franchise Modal function
window.openFranchiseModal = function() {
  const modal = document.getElementById('franchise-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
};

// Back to Top Button
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.add('opacity-100', 'translate-y-0');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      btn.classList.remove('opacity-100', 'translate-y-0');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Franchise Form Handler
function initFormHandlers() {
  const franchiseForm = document.getElementById('franchise-form');
  const alertSuccess = document.getElementById('franchise-success-alert');

  if (franchiseForm) {
    franchiseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = franchiseForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin align-middle mr-1">progress_activity</span> Mengirim...`;
      }

      setTimeout(() => {
        if (alertSuccess) {
          alertSuccess.classList.remove('hidden');
        }
        franchiseForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `Kirim Permohonan Franchise`;
        }

        setTimeout(() => {
          const modal = document.getElementById('franchise-modal');
          if (modal) modal.classList.add('hidden');
          if (alertSuccess) alertSuccess.classList.add('hidden');
          document.body.style.overflow = '';
        }, 2000);
      }, 1200);
    });
  }
}
