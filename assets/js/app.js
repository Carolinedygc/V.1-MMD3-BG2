// // BURGERMENU
// const burger = document.querySelector('.burgerIkon');
// const burgerNav = document.querySelector('.burgerNav');

// function toggleMenu(open) {
//     burger.classList.toggle('active', open);
//     burgerNav.classList.toggle('open', open);
//     document.body.classList.toggle('menuOpen', open);
//     burger.setAttribute('aria-expanded', open);
//     burger.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
// }

// // Klik på burgerknappen
// burger.addEventListener('click', () => {
//     toggleMenu(!burgerNav.classList.contains('open'));
// });

// // Luk med Escape
// document.addEventListener('keydown', (e) => {
//     if (e.key === 'Escape') toggleMenu(false);
// });

// // Luk når man klikker på et link i menuen
// burgerNav.querySelectorAll('a').forEach(link => {
//     link.addEventListener('click', () => toggleMenu(false));
// });



// BARKORT & FAQ ACCORDIONS
const accordionButtons = document.querySelectorAll('.barkortAccordion button, .FAQAccordion button, .artInfoSection button');

accordionButtons.forEach((button) => {
    const body = document.getElementById(button.getAttribute('aria-controls'));

    const startOpen = button.getAttribute('aria-expanded') === 'true';
    body.classList.toggle('isOpen', startOpen);
    button.classList.toggle('isOpen', startOpen);

    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        body.classList.toggle('isOpen', !isOpen);
        button.classList.toggle('isOpen', !isOpen);
    });
});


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