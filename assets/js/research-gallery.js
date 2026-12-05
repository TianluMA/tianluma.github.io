document.querySelectorAll('.research-gallery').forEach((gallery) => {
  const slides = gallery.querySelector('.research-slides');
  const controls = gallery.querySelector('.gallery-controls');
  const count = slides.children.length;
  const currentSlide = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const showPosition = () => {
    controls.querySelector('[aria-live]').textContent = (currentSlide() + 1) + ' / ' + count;
  };
  controls.hidden = false;
  controls.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const index = (currentSlide() + Number(button.dataset.step) + count) % count;
      slides.scrollTo({ left: index * slides.clientWidth });
    });
  });
  slides.addEventListener('scroll', showPosition, { passive: true });
  window.addEventListener('resize', showPosition);
});
