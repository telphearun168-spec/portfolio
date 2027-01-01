// ===== PHONE MENU =====
(() => {
    const menu = document.querySelector('.nav-links');
    if (!menu) return;

    let toggle = document.querySelector('.nav-toggle');
    if (!toggle) {
        toggle = document.createElement('button');
        toggle.className = 'nav-toggle';
        toggle.textContent = '☰';
        menu.parentNode.insertBefore(toggle, menu);
    }
    toggle.type = 'button';

    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-toggle {
                display: block !important;
                margin-left: auto;
                border: 0;
                background: none;
                cursor: pointer;
            }
            .nav-links {
                display: none !important;
                position: absolute;
                top: 60px;
                left: 0;
                width: 100%;
                flex-direction: column;
                gap: 18px;
                padding: 20px;
                background: #f2ecec;
            }
            .nav-links.show { display: flex !important; }
        }
    `;
    document.head.appendChild(style);

    toggle.addEventListener('click', () => menu.classList.toggle('show'));
    menu.addEventListener('click', () => menu.classList.remove('show'));
})();

// ===== HERO: letters type one by one =====
(() => {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;

    const name = hero.querySelector('h1 span');
    if (name) {
        Object.assign(name.style, {
            backgroundImage: 'linear-gradient(90deg, #bf953f, #fcf6ba, #b38728)',
            backgroundClip: 'text',
            webkitBackgroundClip: 'text',
            color: 'transparent'
        });
    }

    const others = hero.querySelectorAll('h2, .hero-content p, .hero-buttons, .hero-image');
    others.forEach((el) => (el.style.opacity = '0'));

    const parts = [];
    hero.querySelectorAll('h3, h1').forEach((el) => {
        el.style.minHeight = el.offsetHeight + 'px';
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const text = node.textContent.replace(/\s+/g, ' ');
            if (text.trim()) {
                parts.push({ node, text });
                node.textContent = '';
            }
        }
    });

    function showOthers() {
        others.forEach((el, i) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
            }, i * 200);
        });
    }

    let p = 0;
    let c = 0;

    function type() {
        if (p >= parts.length) return showOthers();

        const { node, text } = parts[p];
        node.textContent = text.slice(0, ++c);

        if (c >= text.length) {
            p++;
            c = 0;
        }
        const speed = node.parentElement.closest('h3') ? 60 : 120;
setTimeout(type, speed);
    }

    type();
})();


// in about page
    const modal = document.getElementById("zoomModal");
    const zoomedImg = document.getElementById("zoomedImg");

    document.querySelectorAll(".container-grid1 img").forEach(img => {
        img.addEventListener("click", () => {
        zoomedImg.src = img.src;
        modal.style.display = "flex";
        });
    });

    document.addEventListener("DOMContentLoaded", () => {
        const section = document.querySelector("#about1");
        if (!section) return;

        // 1. SMOOTH SCROLL-IN ANIMATION (Text & Image Boxes)
        const animatedItems = section.querySelectorAll(
        ".text-title h2, .text-title h3, .text-title p, .grid-image0, .grid-image1, .grid-image2"
        );

        animatedItems.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(24px)";
        });

        const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            animatedItems.forEach((el, index) => {
                el.animate(
                [
                    { opacity: 0, transform: "translateY(24px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ],
                {
                    duration: 650,
                    delay: index * 110,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                    fill: "forwards"
                }
                );
            });
            observer.unobserve(entry.target);
            }
        });
        }, { threshold: 0.15 });

        observer.observe(section);

        // 2. LIVELY HOVER & CLICK-TO-ZOOM ON PICTURES (Zero extra HTML/CSS needed)
        const imageBoxes = section.querySelectorAll(".grid-image0, .grid-image1, .grid-image2");

        imageBoxes.forEach((box) => {
        box.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
        box.style.cursor = "zoom-in";

        box.addEventListener("mouseenter", () => {
            box.style.transform = "translateY(-6px) scale(1.02)";
            box.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.25)";
        });

        box.addEventListener("mouseleave", () => {
            box.style.transform = "translateY(0) scale(1)";
            box.style.boxShadow = "none";
        });

        box.addEventListener("click", () => {
            const img = box.querySelector("img");
            if (!img) return;

            // Builds the zoom overlay purely in JS
            const overlay = document.createElement("div");
            Object.assign(overlay.style, {
            position: "fixed",
            inset: "0",
            backgroundColor: "rgba(0, 0, 0, 0.88)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: "9999",
            cursor: "zoom-out"
            });

            const fullImg = document.createElement("img");
            fullImg.src = img.src;
            Object.assign(fullImg.style, {
            maxWidth: "90%",
            maxHeight: "90vh",
            borderRadius: "10px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)"
            });

            fullImg.animate(
            [
                { transform: "scale(0.85)", opacity: 0 },
                { transform: "scale(1)", opacity: 1 }
            ],
            { duration: 250, easing: "ease-out", fill: "forwards" }
            );

            overlay.appendChild(fullImg);
            document.body.appendChild(overlay);

            overlay.addEventListener("click", () => overlay.remove());
        });
        });
    });

