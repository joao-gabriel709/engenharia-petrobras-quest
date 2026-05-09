document.addEventListener('DOMContentLoaded', () => {
    // Scroll Progress Bar
    const progressBar = document.getElementById('progress-bar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Custom Slow Scroll for Hero CTA
    const heroCta = document.querySelector('.hero-actions .btn-primary');
    if (heroCta) {
        heroCta.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = heroCta.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 4000; // 4 seconds to show the whole funnel
                let start = null;

                window.requestAnimationFrame(function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const percentage = Math.min(progress / duration, 1);
                    
                    // Easing function (linear-ish but smooth)
                    window.scrollTo(0, startPosition + distance * percentage);

                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    }
                });
            }
        });
    }

    // Apply reveal class to sections and cards
    const sections = document.querySelectorAll('section, .awareness-card, .step, .pattern-item, .benefit-list li, .offer-card');
    sections.forEach((el, index) => {
        el.classList.add('reveal');
        
        // Alternate directions or use 'up' by default
        if (el.tagName === 'SECTION') {
            el.classList.add('reveal-up');
        } else {
            if (index % 2 === 0) {
                el.classList.add('reveal-left');
            } else {
                el.classList.add('reveal-right');
            }
        }
        
        observer.observe(el);
    });
});
