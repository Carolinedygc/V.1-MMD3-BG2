// // // BURGERMENU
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
