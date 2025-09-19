const dots = document.querySelectorAll('.dot__inner');

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    dot.classList.toggle('is-flipped');
  });
});