document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader Logic ---
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500); // Luxury delay
    });

    // --- Custom Cursor Logic ---
    const cursor = document.getElementById('cursor');
    const cursorBlur = document.getElementById('cursor-blur');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Slight lag for the blur circle
        cursorBlur.style.left = (e.clientX - 15) + 'px';
        cursorBlur.style.top = (e.clientY - 15) + 'px';
    });

    // Cursor interaction on links/buttons
    const interactables = document.querySelectorAll('a, button, .imm-item, .product-item');
    interactables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(4)';
            cursor.style.mixBlendMode = 'difference';
            cursorBlur.style.transform = 'scale(1.5)';
            cursorBlur.style.borderColor = 'white';
        });
        item.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.mixBlendMode = 'normal';
            cursorBlur.style.transform = 'scale(1)';
            cursorBlur.style.borderColor = 'var(--gold-dim)';
        });
    });

    // --- Navbar Logic ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Parallax Scrolling Effect ---
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImg = document.querySelector('.parallax-bg');
        if (heroImg) {
            heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.15}px)`;
        }
    });

    // --- Intersection Observer for Reveals ---
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal only once
            }
        });
    }, revealOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Simple Product Alert ---
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Added to your private collection.');
        });
    });
});
