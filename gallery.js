/* Click a gallery photo to see it large. Arrow keys, swipe, Esc and the back button all work. */
{
  const links = [...document.querySelectorAll('.gallery a')];
  if (links.length && window.HTMLDialogElement) {
    const dlg = document.createElement('dialog');
    dlg.className = 'viewer';
    dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<figure><img alt=""><figcaption><span></span><small></small></figcaption></figure>' +
      '<button type="button" class="v-prev" aria-label="Previous photo">‹</button>' +
      '<button type="button" class="v-next" aria-label="Next photo">›</button>' +
      '<button type="button" class="v-close" aria-label="Close">×</button>';
    document.body.appendChild(dlg);
    const img = dlg.querySelector('img'), cap = dlg.querySelector('span'), num = dlg.querySelector('small');
    let set = links, at = 0, x0 = null, y0 = 0;
    const show = i => {
      at = (i + set.length) % set.length;
      const a = set[at], t = a.querySelector('img'), want = a.href;
      const w = +t.getAttribute('width'), h = +t.getAttribute('height');
      img.width = w; img.height = h; img.style.setProperty('--r', w / h);
      img.style.setProperty('--max', (want.includes('/full/') ? 2000 : Math.max(w, 900)) + 'px');
      img.src = t.currentSrc || t.src; img.alt = t.alt;
      cap.textContent = a.nextElementSibling.textContent;
      num.textContent = `${at + 1} / ${set.length}`;
      const big = new Image();
      big.onload = () => { if (set[at] === a) img.src = want; };
      big.src = want;
    };
    const shut = () => { if (history.state && history.state.viewer) history.back(); else dlg.close(); };
    links.forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const d = document.querySelector('.more-photos');
      set = d && !d.open ? links.filter(l => !d.contains(l)) : links;
      show(set.indexOf(a));
      dlg.showModal();
      history.pushState({ viewer: true }, '');
    }));
    addEventListener('popstate', () => { if (dlg.open) dlg.close(); });
    dlg.addEventListener('cancel', e => { e.preventDefault(); shut(); });
    dlg.querySelector('.v-prev').onclick = () => show(at - 1);
    dlg.querySelector('.v-next').onclick = () => show(at + 1);
    dlg.querySelector('.v-close').onclick = shut;
    dlg.addEventListener('click', e => { if (e.target === dlg) shut(); });
    dlg.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    dlg.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    dlg.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }
}
