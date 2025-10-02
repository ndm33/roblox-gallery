
(function () {
  const links = Array.from(document.querySelectorAll('.lightbox-link'));
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImage');
  const btnClose = document.getElementById('lbClose');
  const btnPrev = document.getElementById('lbPrev');
  const btnNext = document.getElementById('lbNext');

  let index = 0;

  function open(i) {
    index = i;
    const src = window.GALLERY[index].full;
    lbImg.src = src;
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.setAttribute('aria-hidden', 'true');
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
  }
  function prev() { open((index - 1 + window.GALLERY.length) % window.GALLERY.length); }
  function next() { open((index + 1) % window.GALLERY.length); }

  links.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      open(parseInt(a.dataset.index, 10) - 1);
    });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);

  document.addEventListener('keydown', e => {
    if (lb.getAttribute('aria-hidden') === 'true') return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') prev();
    else if (e.key === 'ArrowRight') next();
  });

  // Закрытие по клику вне изображения
  lb.addEventListener('click', e => {
    if (e.target === lb) close();
  });
})();
