// When the user scrolls down more than 84px, JS adds the .header-scrolled class.
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 96) { 
        header.classList.add("header-scrolled");
    } else {
        header.classList.remove("header-scrolled");
    }
});