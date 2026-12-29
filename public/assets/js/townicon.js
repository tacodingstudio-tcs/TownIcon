/* ============================================================
 TOWN ICON — Main JavaScript
 ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ---- Sticky Header ---- */
    const header = document.getElementById('mainHeader');
    const onScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- Mobile Menu ---- */
    const burger = document.getElementById('burgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileProjectsBtn = document.getElementById('mobileProjectsBtn');
    const mobileSub = document.getElementById('mobileSub');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    if (mobileProjectsBtn) {
        mobileProjectsBtn.addEventListener('click', () => {
            mobileSub.classList.toggle('open');
        });
    }

    /* ---- Hero Slider ---- */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    let current = 0;
    let timer;

    function goToSlide(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = index;
        if (current >= slides.length) current = 0;
        if (current < 0) current = slides.length - 1;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    function nextSlide() {
        goToSlide(current + 1);
    }

    function startAutoplay() {
        timer = setInterval(nextSlide, 5500);
    }

    function stopAutoplay() {
        clearInterval(timer);
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            goToSlide(i);
            startAutoplay();
        });
    });

    startAutoplay();

    /* ---- Scroll Fade-Up Animation ---- */
    const fadeEls = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach((el) => observer.observe(el));

    /* ---- Smooth scroll for anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = header.offsetHeight + 10;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

});
