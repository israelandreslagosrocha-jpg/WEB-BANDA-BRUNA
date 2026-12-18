export function partyCarousel(root: HTMLElement, slides: HTMLElement[], delay: number) {
  const controls = root.querySelector<HTMLElement>('[data-controls]')!;
  const toggle = controls.querySelector<HTMLButtonElement>('[data-toggle]')!;
  const count = controls.querySelector('[data-count]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, paused = reduced.matches, visible = false, timer = 0;
  const total = slides.length;
  if (!total) return;
  controls.hidden = total < 2;

  function schedule() {
    clearTimeout(timer);
    toggle.textContent = paused ? '▶ Continuar' : 'Ⅱ Pausar';
    if (!visible || paused || document.hidden || total < 2) return;
    const reading = slides[current].innerText.length * 65;
    timer = window.setTimeout(() => move(1), Math.max(delay, reading));
  }

  function move(step: number) {
    if (step) {
      const old = slides[current];
      old.querySelector('video')?.pause();
      const frame = old.querySelector('iframe');
      if (frame) frame.src = frame.src;
    }
    current = (current + step + total) % total;
    slides.forEach((slide, index) => {
      const offset = (index - current + total) % total;
      slide.dataset.place = !offset ? 'center' : offset === 1 ? 'left' : offset === total - 1 ? 'right' : 'away';
      slide.inert = !!offset;
      slide.setAttribute('aria-hidden', String(!!offset));
      slide.hidden = false;
    });
    count.textContent = (current + 1) + ' de ' + total;
    schedule();
  }
  function pause() { paused = true; schedule(); }
  controls.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(button => {
    button.onclick = () => move(Number(button.dataset.step));
  });
  toggle.onclick = () => { paused = !paused; schedule(); };
  slides.forEach(slide => {
    slide.querySelector('video')?.addEventListener('play', pause);
    slide.querySelector('iframe')?.addEventListener('focus', pause);
    slide.addEventListener('focusin', pause);
    slide.querySelector('video')?.addEventListener('ended', () => {
      if (!reduced.matches) { paused = false; schedule(); }
    });
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { if (reduced.matches) pause(); });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(root);
  move(0);
}
