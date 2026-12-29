// Journey on small screens: page counter, next button and a one-off nudge, so people know there is more to the right
{
  const strip = document.querySelector('.comic'), bar = document.querySelector('.swipe');
  if (strip && bar) {
    const panels = [...strip.children], hint = bar.querySelector('p'), start = hint.textContent;
    const calm = matchMedia('(prefers-reduced-motion:reduce)');
    const n = document.createElement('span');
    n.className = 'n';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
    bar.append(n, btn);
    const mid = p => { const r = p.getBoundingClientRect(); return r.left + r.width / 2; };
    const atEnd = () => strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 4;
    const update = () => {
      const right = strip.getBoundingClientRect().right, end = atEnd();
      const seen = end ? panels.length : Math.max(1, panels.filter(p => mid(p) < right).length);
      n.textContent = seen + ' / ' + panels.length;
      bar.classList.toggle('end', end);
      hint.textContent = end ? 'That’s all. For now.' : start;
      btn.setAttribute('aria-label', end ? 'Back to the first panel' : 'Next panel');
    };
    btn.addEventListener('click', () => {
      const box = strip.getBoundingClientRect(), centre = box.left + box.width / 2;
      const next = panels.find(p => mid(p) > centre + 8 && p.getBoundingClientRect().right > box.right + 2);
      const left = atEnd() ? 0 : next ? strip.scrollLeft + mid(next) - centre : strip.scrollWidth;
      strip.scrollTo({ left, behavior: calm.matches ? 'auto' : 'smooth' });
    });
    strip.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    new IntersectionObserver((seen, io) => {
      if (!seen[0].isIntersecting) return;
      io.disconnect();
      if (strip.scrollLeft < 4 && strip.scrollWidth > strip.clientWidth + 4) {
        strip.classList.add('nudge');
        setTimeout(() => strip.classList.remove('nudge'), 1700);
      }
    }, { threshold: .6 }).observe(strip);
  }
}
