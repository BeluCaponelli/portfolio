const menuBtn = document.querySelector('.hamburger');
const menuBar = document.querySelector('.menu-bar');
const menuList = document.querySelector('.nav-menu');

menuBtn.addEventListener('click', showMenu);

function showMenu(){
    menuBtn.classList.toggle('is-active');
    menuBar.classList.toggle('is-active');
    const isOpen = menuList.classList.toggle('is-active');
    menuBtn.setAttribute('aria-expanded', isOpen);
}

menuList.addEventListener('click', (event) => {
    if (event.target.closest('a') && menuList.classList.contains('is-active')) {
        showMenu();
    }
});
