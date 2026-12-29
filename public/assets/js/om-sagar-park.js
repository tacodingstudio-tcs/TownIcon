// ===== Nav scroll state =====
const nav = document.getElementById('nav');
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    backTop.classList.toggle('show', y > 600);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Mobile menu =====
const hamburger = document.getElementById('hamburger');
const mobilePanel = document.getElementById('mobilePanel');
hamburger.addEventListener('click', () => {
    mobilePanel.classList.toggle('open');
    hamburger.classList.toggle('active');
});
mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobilePanel.classList.remove('open');
}));

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => io.observe(el));

// ===== Floor plan tabs =====
const planTabs = document.querySelectorAll('.plan-tab');
const planImage = document.getElementById('planImage');
const planName = document.getElementById('planName');
const planNote = document.getElementById('planNote');
planTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        planTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        planImage.classList.add('fading');
        setTimeout(() => {
            planImage.src = tab.dataset.img;
            planName.textContent = tab.dataset.name;
            planNote.innerHTML = tab.dataset.note;
            planImage.classList.remove('fading');
        }, 220);
    });
});

// ===== Contact form (front-end demo submission) =====
const form = document.getElementById('enquiryForm');
const formSuccess = document.getElementById('formSuccess');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.classList.add('show');
    form.reset();
    setTimeout(() => formSuccess.classList.remove('show'), 6000);
});
