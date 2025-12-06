document.addEventListener('DOMContentLoaded', function() {
    if (window.ScrollReveal) {
        ScrollReveal().reveal('[data-sr]', {
            distance: '40px',
            duration: 900,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
            origin: 'bottom',
            interval: 120,
            opacity: 0,
            reset: false
        });
    }
}); 