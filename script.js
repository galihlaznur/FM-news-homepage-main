const header = document.querySelector(".header")
const button = header.querySelector(".header__button");
const icon = button?.querySelector("img");
const overlay = header.querySelector(".overlay");

button.addEventListener("click", () => {
    const isActive = header.classList.toggle("is-active");
    button.setAttribute("aria-expanded", isActive);
    icon.src = isActive ? "./assets/images/icon-menu-close.svg" : "./assets/images/icon-menu.svg"
});

overlay.addEventListener("click", () => {
    header.classList.remove("is-active");
    button.setAttribute("aria-expanded", "false");
    icon.src = "./assets/images/icon-menu-close.svg"
});


