const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) =>{
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class",isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) =>{
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "re-menu-line");
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

scrollReveal().reveal(".header_container h2",{
    ...scrollRevealOption,
});
scrollReveal().reveal(".header_container h1",{
    ...scrollRevealOption,
    delay: 500,
});
scrollReveal().reveal(".header_container p",{
    ...scrollRevealOption,
    delay: 1000,
});
scrollReveal().reveal(".header_btns",{
    ...scrollRevealOption,
    delay: 1500,
});

scrollReveal().reveal(".steps_card",{
    ...scrollRevealOption,
    interval: 500,
});

scrollReveal().reveal(".explore_card",{
    duration: 1000,
    interval: 500,
});

scrollReveal().reveal(".job_card1",{
    ...scrollRevealOption,
    interval: 500,
});

scrollReveal().reveal(".offer_card",{
    ...scrollRevealOption,
    interval: 500,
});

const swiper = new Swiper(".swiper",{
    loop: true,
});