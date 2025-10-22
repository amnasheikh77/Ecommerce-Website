const header = document.querySelector("header");

//  Sticky header when scrolling
window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 0);
});

//  Mobile menu toggle
const menuIcon = document.querySelector("#menu-icon");
const navmenu = document.querySelector(".navmenu");

menuIcon.addEventListener("click", () => {
    // Toggle sidebar visibility
    navmenu.classList.toggle("active");

    // Toggle between hamburger (fa-bars) and close (fa-xmark) icons
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
});
