const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const links = document.querySelectorAll(".slider-links a");
let currentIndex = 0;

function showSlide(index) {
  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));
  slides[index].classList.add("active");
  dots[index].classList.add("active");
  currentIndex = index;
}

// Стрелки
document.querySelector(".prev").addEventListener("click", () => {
  let newIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(newIndex);
});
document.querySelector(".next").addEventListener("click", () => {
  let newIndex = (currentIndex + 1) % slides.length;
  showSlide(newIndex);
});

// Кружочки
dots.forEach(dot => {
  dot.addEventListener("click", () => {
    let index = parseInt(dot.getAttribute("data-slide"));
    showSlide(index);
  });
});

// Ссылки
links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    let index = parseInt(link.getAttribute("data-slide"));
    showSlide(index);
  });
});
