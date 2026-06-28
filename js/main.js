document.querySelectorAll(".header_button, .submit_button")
  .forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
    });
});


document.addEventListener("DOMContentLoaded", () => {
  const scrollNavbar = document.getElementById("scrollNavbar");
  const scrollThreshold = 200; 

  window.addEventListener("scroll", () => {
    if (window.scrollY > scrollThreshold) {
      scrollNavbar.classList.add("visible");
    } else {
      scrollNavbar.classList.remove("visible");
    }
  });
});



const track = document.querySelector('.carousel_track');
const cards = document.querySelectorAll('.feature_card');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

let currentIndex = 0;
const cardWidth = 344;

nextBtn.addEventListener('click', () => {
  if (currentIndex < cards.length - 3) {
    currentIndex++;
    track.style.transform =
      `translateX(-${currentIndex * cardWidth}px)`;
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    track.style.transform =
      `translateX(-${currentIndex * cardWidth}px)`;
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextBtn.click();
  if (e.key === 'ArrowLeft') prevBtn.click();
});