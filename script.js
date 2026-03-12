document.addEventListener('DOMContentLoaded', () => {

    /* ── Mobile Nav Toggle ── */
    const burger  = document.getElementById('burger');
    const navlinks = document.getElementById('navlinks');

    if (burger && navlinks) {
        burger.addEventListener('click', () => {
            const open = navlinks.classList.toggle('open');
            // Animate hamburger → X
            const spans = burger.querySelectorAll('span');
            if (open) {
                spans[0].style.cssText = 'transform: translateY(7px) rotate(45deg)';
                spans[1].style.cssText = 'opacity: 0; transform: scaleX(0)';
                spans[2].style.cssText = 'transform: translateY(-7px) rotate(-45deg)';
            } else {
                spans.forEach(s => s.removeAttribute('style'));
            }
        });

        // Close menu on link click
        navlinks.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => {
                navlinks.classList.remove('open');
                burger.querySelectorAll('span').forEach(s => s.removeAttribute('style'));
            })
        );
    }

    /* ── Navbar elevation on scroll ── */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    /* ── Scroll Reveal ── */
    const revealSelectors = '.vcard, .pb-item, .section-cap, .owner-block, .footer-brand';
    const els = document.querySelectorAll(revealSelectors);

    els.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Stagger siblings slightly
                const siblings = [...entry.target.parentElement.children];
                const idx = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = `${idx * 60}ms`;
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    els.forEach(el => io.observe(el));

});
