const slides = document.querySelectorAll('.slide');
  const total = slides.length;
  let current = 0;

  const dotNav = document.getElementById('dotNav');
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i);
    dotNav.appendChild(d);
  });

  function goTo(n) {
    slides[current].style.display = 'none';
    slides[current].classList.remove('active');
    current = n;
    slides[current].style.display = 'flex';
    // Force reflow for animation
    void slides[current].offsetWidth;
    slides[current].classList.add('active');

    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
    document.getElementById('counter').textContent = `${current + 1} / ${total}`;
    document.getElementById('prevBtn').disabled = current === 0;
    document.getElementById('nextBtn').disabled = current === total - 1;
  }

  function changeSlide(dir) {
    const n = current + dir;
    if (n >= 0 && n < total) goTo(n);
  }

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changeSlide(1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') changeSlide(-1);
  });

  // Initialize
  goTo(0);