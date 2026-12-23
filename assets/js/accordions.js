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
