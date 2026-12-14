(() => {
  const video = document.querySelector('.cover-video');
  const toggle = document.querySelector('.cover-playback');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function syncControl() {
    const label = video.paused ? 'Play background video' : 'Pause background video';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.classList.toggle('is-paused', video.paused);
  }

  function play() {
    video.muted = true;
    video.play().catch(syncControl);
  }

  video.addEventListener('play', syncControl);
  video.addEventListener('pause', syncControl);
  video.addEventListener('error', () => { toggle.hidden = true; });
  toggle.addEventListener('click', () => video.paused ? play() : video.pause());
  reduced.addEventListener('change', () => { if (reduced.matches) video.pause(); });
  syncControl();
  toggle.hidden = Boolean(video.error);
  if (!reduced.matches) play();
})();
