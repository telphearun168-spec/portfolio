const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');

if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('show'));
    menu.addEventListener('click', () => menu.classList.remove('show'));
} else {
    console.log('Menu not found:', { toggle, menu });
}
toggle.addEventListener('click', () => menu.classList.toggle('show'));
menu.addEventListener('click', () => menu.classList.remove('show'));

// ===== ABOUT: animate when scrolled into view =====
(() => {
    const about = document.querySelector('.about-section');
    if (!about) return;

    const steps = [
        ['.about-image-wrapper', 'translateX(-60px)'],
        ['.about-content h2', 'translateY(30px)'],
        ['.about-desc-1', 'translateY(30px)'],
        ['.about-desc-2', 'translateY(30px)'],
        ['.highlight-items', 'translateY(30px)']
    ];

    const items = [];
    steps.forEach(([selector, from]) => {
        about.querySelectorAll(selector).forEach((el) => {
            el.style.opacity = '0';
            items.push({ el, from });
        });
    });

    const observer = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect(); // run only once

        items.forEach(({ el, from }, i) => {
            el.style.opacity = '1';
            el.animate(
                [
                    { opacity: 0, transform: from },
                    { opacity: 1, transform: 'none' }
                ],
                { duration: 800, delay: i * 180, easing: 'ease-out', fill: 'backwards' }
            );
        });
    }, { threshold: 0.2 });

    observer.observe(about);
})();