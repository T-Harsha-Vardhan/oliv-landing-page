const menuBtn = document.querySelector("#menuBtn");
const closeBtn = document.querySelector("#closeBtn");
const mobileMenu = document.querySelector("#mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-menu-links a");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("open");
  menuBtn.classList.add("hide");
  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  menuBtn.classList.remove("hide");
  document.body.style.overflow = "";
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.classList.remove("hide");
    document.body.style.overflow = "";
  });
});
