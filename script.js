// MOBILE MENU TOGGLE
const menu = document.querySelector("#mobile-menu");
const navmenu = document.querySelector(".nav-menu");

menu.addEventListener("click", () => {
  navmenu.classList.toggle("active");
});

// SLIDESHOW
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
  // remove active from all slides
  slides.forEach(slide => slide.classList.remove("active"));

  // increment index
  index++;
  if (index >= slides.length) {
    index = 0;
  }

  // add active to current slide
  slides[index].classList.add("active");
}

// run every 3 seconds
setInterval(showSlide, 3000);
