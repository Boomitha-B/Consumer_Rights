/**
 * Consumer Rights Awareness Portal (CRAP)
 * Global JavaScript - Shared Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    initExternalLinks();
    animateOnScroll();
    initMobileMenu();
    initContactForm();
});

/**
 * Contact Form Simulation
 */
function initContactForm() {
    const form = document.getElementById('contact-portal-form');
    const success = document.getElementById('form-success');

    if (!form || !success) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Premium submission feel
        const btn = form.querySelector('button');
        const originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg> Sending...`;

        setTimeout(() => {
            form.style.display = 'none';
            success.style.display = 'block';
            success.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    });
}

const spinStyle = document.createElement('style');
spinStyle.innerHTML = `@keyframes spin { from {transform: rotate(0deg);} to {transform: rotate(360deg);} }`;
document.head.appendChild(spinStyle);

/**
 * Mobile Navigation Toggle
 */
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('nav ul');
    const header = document.querySelector('header .container');

    if (!toggle || !nav) return;

    // Create overlay if it doesn't exist
    let overlay = document.querySelector('.nav-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
    }

    const toggleMenu = () => {
        const isOpen = nav.classList.toggle('active');
        overlay.classList.toggle('active');
        toggle.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';

        // Change icon based on state
        toggle.innerHTML = isOpen ?
            `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>` :
            `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    };

    toggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) toggleMenu();
        });
    });
}

/**
 * Handle external government link warnings with smooth modal
 */
function initExternalLinks() {
    const modal = document.getElementById('interstitial-modal');
    if (!modal) return;

    const proceedBtn = document.getElementById('modal-proceed');
    const cancelBtn = document.getElementById('modal-cancel');
    let targetUrl = '';

    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const url = link.href;
            if (url.includes('.gov.in') || url.includes('.nic.in')) {
                e.preventDefault();
                targetUrl = url;

                // Show modal with fade in
                modal.style.display = 'flex';
                modal.style.opacity = '0';
                setTimeout(() => {
                    modal.style.transition = 'opacity 0.3s ease';
                    modal.style.opacity = '1';
                }, 10);
            }
        });
    });

    if (proceedBtn) {
        proceedBtn.addEventListener('click', () => {
            window.open(targetUrl, '_blank');
            closeModal();
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

/**
 * Subtle animations for that "Premium" feel
 */
function animateOnScroll() {
    const cards = document.querySelectorAll('.card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(card);
    });
}
