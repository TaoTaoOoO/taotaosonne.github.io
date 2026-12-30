{
  // the polar bear emoji; devices too old to know it would show a brown bear and a snowflake, so they get a drawn one
  const polar = '\u{1F43B}\u200D\u2744\uFE0F', drawn = '<svg viewBox="0 0 120 110" width="96" height="88" aria-hidden="true"><g fill="#F3F5F2"><circle cx="26" cy="26" r="16"/><circle cx="94" cy="26" r="16"/><path d="M60 16c-27 0-46 19-46 44 0 27 21 44 46 44s46-17 46-44c0-25-19-44-46-44z"/></g><ellipse cx="60" cy="74" rx="18" ry="14" fill="#DCE3DE"/><g fill="#0E2622"><circle cx="44" cy="54" r="5"/><circle cx="76" cy="54" r="5"/><ellipse cx="60" cy="67" rx="6.5" ry="5"/></g><path d="M53 77q7 6 14 0" fill="none" stroke="#0E2622" stroke-width="3.5" stroke-linecap="round"/><g fill="#ff8fa3" opacity=".6"><circle cx="33" cy="68" r="6"/><circle cx="87" cy="68" r="6"/></g></svg>';
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = '40px sans-serif';
  const known = pen.measureText(polar).width < pen.measureText('\u{1F43B}').width * 1.4;
  const bear = known ? polar : drawn;
  // snow: each flake gets its own place, size, speed, drift and head start
  const rnd = (a, b) => (a + Math.random() * (b - a)).toFixed(2);
  const snow = Array.from({ length: 34 }, () => {
    const t = rnd(4, 9);
    return `<i style="left:${rnd(-4, 100)}%;--s:${rnd(3, 8)}px;--d:${rnd(-26, 34)}px;--o:${rnd(.35, .95)};animation-duration:${t}s;animation-delay:-${rnd(0, t)}s"></i>`;
  }).join('');
  const btn = document.querySelector('.egg');
  if (btn) {
    const dlg = document.createElement('dialog');
    dlg.className = 'egg-dialog';
    dlg.setAttribute('aria-label', 'A small surprise');
    dlg.innerHTML = '<div class="egg-snow" aria-hidden="true">' + snow + '</div><div class="egg-bear" aria-hidden="true">' + bear + '</div><p class="egg-line">Built with love, from somewhere cold ❄</p><p class="egg-sub">taotaosonne.co.uk, by Tao Sun</p><button type="button" class="btn solid egg-close">Close</button>';
    document.body.appendChild(dlg);
    btn.addEventListener('click', () => { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } });
    dlg.querySelector('.egg-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
}
