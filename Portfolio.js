// ===================== LETTER-BY-LETTER TEXT ANIMATION =====================
// Wraps every character of an element's text in its own <span class="letter">
// so each one can animate in with a staggered delay (set via CSS animation).
function wrapLetters(node, delayRef, step) {
    if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split('').forEach(char => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.textContent = char === ' ' ? '\u00A0' : char; // keep spaces visible
            span.style.animationDelay = `${delayRef.value.toFixed(2)}s`;
            delayRef.value += step;
            frag.appendChild(span);
        });
        node.replaceWith(frag);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(child => wrapLetters(child, delayRef, step));
    }
}

function animateText(el, startDelay, step = 0.04) {
    if (!el) return;
    const delayRef = { value: startDelay };
    Array.from(el.childNodes).forEach(child => wrapLetters(child, delayRef, step));
    el.classList.add('letters-ready');
}

document.addEventListener('DOMContentLoaded', () => {
    // "Hi I am Amjad Ali Shah" animates first...
    animateText(document.querySelector('.content .intro'), 0);
    // ...then "Web Developer" starts a little after
    animateText(document.querySelector('.content h1'), 0.6);

    // ===================== MOBILE HAMBURGER MENU =====================
    const hamburger = document.getElementById('hamburger');
    const navlist = document.getElementById('navlist');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navlist.classList.toggle('active');
    });

    // Close the mobile menu after a nav link is clicked
    document.querySelectorAll('#navlist a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navlist.classList.remove('active');
        });
    });

    // ===================== "VIEW MY WORK" BUTTON =====================
    // Smoothly scrolls down to the Work section, where the cards
    // animate into view (see the IntersectionObserver below).
    const viewProjectsBtn = document.getElementById('viewProjectsBtn');
    if (viewProjectsBtn) {
        viewProjectsBtn.addEventListener('click', () => {
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ===================== CLICK RIPPLE EFFECT =====================
    // Adds a small expanding circle wherever a button/link is clicked.
    document.querySelectorAll('.btn-container button, .project-link, .cta-btn, #hireForm button').forEach(el => {
        el.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===================== SCROLL-REVEAL FOR CARDS & SECTION TITLES =====================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.reveal-card, .section-title').forEach(el => {
        revealObserver.observe(el);
    });

    // ===================== FOOTER YEAR =====================
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ===================== HIRE ME MODAL =====================
    // Clicking any "Hire Me" button opens a small form. Submitting it opens
    // the visitor's email app with a pre-filled message addressed to you.

    // 👉 Replace this with the Gmail address you want "Hire Me" messages sent to.
    const OWNER_EMAIL = 'your-email@gmail.com';

    const hireButtons = document.querySelectorAll('.hire-me-btn');
    const hireModalOverlay = document.getElementById('hireModalOverlay');
    const hireModalClose = document.getElementById('hireModalClose');
    const hireForm = document.getElementById('hireForm');

    const openHireModal = () => {
        hireModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeHireModal = () => {
        hireModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    hireButtons.forEach(btn => btn.addEventListener('click', openHireModal));

    if (hireModalClose) {
        hireModalClose.addEventListener('click', closeHireModal);
    }

    if (hireModalOverlay) {
        hireModalOverlay.addEventListener('click', (e) => {
            if (e.target === hireModalOverlay) closeHireModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && hireModalOverlay.classList.contains('active')) {
            closeHireModal();
        }
    });

    if (hireForm) {
        hireForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('hireName').value.trim();
            const email = document.getElementById('hireEmail').value.trim();
            const message = document.getElementById('hireMessage').value.trim();

            const subject = `You're hired! Project inquiry from ${name}`;
            const body =
                `Hi Amjad,\n\n` +
                `You're hired! Here are the details:\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`;

            const mailtoLink = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            window.location.href = mailtoLink;

            hireForm.reset();
            closeHireModal();
        });
    }
});
