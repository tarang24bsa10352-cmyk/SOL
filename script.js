// POPUP LOGIC (Optionally add back)

// COUNTDOWN TIMER LOGIC (29th March 2026 - specific event end)
const eventDate = new Date('March 29, 2026 16:30:00').getTime();

const timerFunction = setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Humesha visible timer, structure structured
    document.getElementById('countdown').innerHTML = 
        `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;

    if (distance < 0) {
        clearInterval(timerFunction);
        document.getElementById('countdown').innerHTML = "TECHCORP SUMMIT LIVE! 🚀";
    }
}, 1000);

// SMOOTH SCROLL LOGIC (Makes it feel SPA)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});