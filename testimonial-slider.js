document.addEventListener("DOMContentLoaded", function() {
  const slidesWrapper = document.getElementById('slidesWrapper');
  const slides = slidesWrapper ? slidesWrapper.querySelectorAll('.testimonial-slide') : [];
  const dots = document.querySelectorAll('.dot');
  const totalSlides = slides.length;

  if (!slidesWrapper || totalSlides === 0) return;

  let currentIndex = 0;

  function showSlide(index) {
    slidesWrapper.style.transform = translateX(-${index * 100}%);
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
    currentIndex = index;
  }

  window.goToSlide = function(index) {
    showSlide(index);
  }

  setInterval(() => {
    let nextIndex = (currentIndex + 1) % totalSlides;
    showSlide(nextIndex);
  }, 5000);

  showSlide(0);
});