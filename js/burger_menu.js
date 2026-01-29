console.log("привет бургер")
document.addEventListener('DOMContentLoaded', () => {
    console.log("пивет б в дом")
    const burger = document.querySelector('.burger-menu');
    const nav = document.getElementById('mobileNav');

    if (!burger || !nav) return;

    function toggleMenu() {
        const isActive = nav.classList.contains('active');
        nav.classList.toggle('active', !isActive);
        burger.classList.toggle('burger-menu--active', !isActive);
        burger.setAttribute('aria-expanded', !isActive);
    }

    burger.addEventListener('click', toggleMenu);

    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('active')) return;

        const isClickInsideNav = nav.contains(event.target);
        const isClickOnBurger = burger.contains(event.target);

        if (!isClickInsideNav && !isClickOnBurger) {
            nav.classList.remove('active');
            burger.classList.remove('burger-menu--active');
            burger.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('active')) {
            nav.classList.remove('active');
            burger.classList.remove('burger-menu--active');
            burger.setAttribute('aria-expanded', 'false');
        }
    });
    console.log("Б Конец ")
});