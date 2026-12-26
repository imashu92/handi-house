/* =========================================
   Handi House - Script
   ========================================= */

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
  const setMenuState = (open) => {
    navLinks.classList.toggle('active', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenuBtn.textContent = open ? '✕' : '☰';
  };

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuState(!navLinks.classList.contains('active'));
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  // Close menu when tapping outside the navigation
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      setMenuState(false);
    }
  });

  // Close menu with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      setMenuState(false);
      mobileMenuBtn.focus();
    }
  });

  // Reset menu state when resizing back to desktop layout
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && navLinks.classList.contains('active')) {
      setMenuState(false);
    }
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// WhatsApp order message helper
function orderOnWhatsApp(itemName, price) {
  const phone = '919918246005';
  const message = `Hello Handi House, I want to order: ${itemName} (${price}). Please confirm.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// Expose globally for inline use
window.orderOnWhatsApp = orderOnWhatsApp;
