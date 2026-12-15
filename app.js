/* TaxGPT.pk — tiny progressive-enhancement layer. Page content works without it. */

// 1. Stimulus-style scroll fallback: runs ONLY where CSS scroll-driven animations are missing (iOS 16–18 etc.)
const ScrollAnimate = {
  connect(root) {
    if (CSS.supports('animation-timeline', 'view()') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('sda-fallback');
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    root.querySelectorAll('[data-scroll-animate]').forEach((el) => io.observe(el));
  },
};
document.querySelectorAll('[data-controller~="scroll-animate"]').forEach((el) => ScrollAnimate.connect(el));

// 2. Filer savings estimator (rates live in the form's data-filer / data-non attributes)
const est = document.querySelector('.estimator');
const amount = document.getElementById('amount');
const saving = document.getElementById('saving');
const calc = () => {
  saving.value = 'Rs ' + Math.round((+amount.value || 0) * (est.dataset.non - est.dataset.filer)).toLocaleString('en-PK');
};
amount.addEventListener('input', calc);
calc();

// 3. Input Clear with Dissolve: blur the text out, then empty the field
document.querySelectorAll('[data-clear]').forEach((btn) => btn.addEventListener('click', () => {
  const input = btn.previousElementSibling;
  input.classList.add('dissolve');
  setTimeout(() => { input.value = ''; input.classList.remove('dissolve'); input.focus(); }, 350);
}));

// 4. Lead form: browser validates CNIC/phone patterns first, so submit only fires when valid
const form = document.getElementById('lead-form');
const toast = document.getElementById('toast');
const hideToast = () => toast.classList.remove('show');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // shortcut: no backend yet, data is not sent anywhere; wire to a Cloudflare Pages Function before launch
  form.querySelector('.btn-submit').classList.add('sent');
  toast.classList.add('show');
  setTimeout(hideToast, 5000);
});
toast.querySelector('.toast-x').addEventListener('click', hideToast);
