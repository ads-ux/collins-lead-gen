// Collins Lead Generation Company — main.js

// ── Mobile nav toggle ────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const open = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', open);
  });
}

// ── Active nav link ──────────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ── Contact / Hero form submissions ─────────────────────────
document.querySelectorAll('form[data-form]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;
    // Replace the action URL with your Netlify Forms or Formspree endpoint
    setTimeout(() => {
      form.innerHTML = `
        <div style="text-align:center;padding:32px 0">
          <div style="font-size:2.8rem;margin-bottom:14px">✅</div>
          <h3 style="color:var(--blue-900);margin-bottom:8px">Thank you!</h3>
          <p style="color:var(--grey-600)">We'll be in touch within one business day.</p>
        </div>`;
    }, 900);
  });
});

// ── Animate on scroll (simple) ───────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .step-card, .service-detail, .blog-card').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  observer.observe(el);
});
