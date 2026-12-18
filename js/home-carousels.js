document.addEventListener('sections:loaded', function () {
  document.querySelectorAll('[data-home-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.home-carousel__track');
    var slides = Array.from(track.children);
    var prev = carousel.querySelector('[data-home-prev]');
    var next = carousel.querySelector('[data-home-next]');
    var count = carousel.querySelector('[data-home-count]');
    var index = 0;
    function update() {
      count.textContent = (index + 1) + ' / ' + slides.length;
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    }
    function move(step) {
      index = Math.max(0, Math.min(slides.length - 1, index + step));
      slides[index].querySelector('img').loading = 'eager';
      track.scrollTo({left: index * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
    track.addEventListener('scroll', function () {
      if (!track.clientWidth) return;
      index = Math.round(track.scrollLeft / track.clientWidth);
      update();
    }, {passive:true});
    prev.addEventListener('click', function () {move(-1);});
    next.addEventListener('click', function () {move(1);});
    update();
  });
});
