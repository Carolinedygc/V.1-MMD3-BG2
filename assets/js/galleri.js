// GALLERI
const galleriBilleder = document.querySelectorAll('.galleriBillede');


const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('skjult');
            entry.target.classList.add('synlig');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

galleriBilleder.forEach((billede) => {
    billede.classList.add('skjult');
    observer.observe(billede);
});