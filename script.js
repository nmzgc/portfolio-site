(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)');

  // Hero：ばらばらのデータを表に揃える
  const sorter =
    document.getElementById('sorter');
  const toggle =
    document.getElementById('sorter-toggle');
  let introTimer;

  const setScattered = (scattered) => {
    sorter.classList.toggle('is-scattered', scattered);
    toggle.textContent = scattered ? '揃える' : 'ばらす';
  };

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    clearTimeout(introTimer);

    setScattered(!sorter.classList.contains('is-scattered'));
  });

  if (!reduceMotion.matches) {
    setScattered(true);
    introTimer = setTimeout(() => setScattered(false), 1400);
  }

  // スクロールで表示
  const targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((target) => observer.observe(target));
  } else {
    targets.forEach((target) => target.classList.add('is-visible'));
  }

  // カードの光をカーソルに追従させる
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
})();
