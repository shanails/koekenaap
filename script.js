// Mobile nav toggle
function toggleMenu() {
  const nav = document.getElementById('nav-links');
  nav.classList.toggle('active');
}

// Close nav when a link is clicked (mobile)
document.querySelectorAll('#nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('active');
  });
});

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const msg = document.getElementById('formMessage');
    msg.textContent = '✓ Boodskap suksesvol gestuur! Ons sal u binne een besigheidsdag kontak.';
    msg.className = 'success';
    form.reset();
  });
}

// Scroll-based header shadow
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 20) {
    header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.25)';
  } else {
    header.style.boxShadow = 'none';
  }
});