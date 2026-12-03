{
  const bear = '<svg viewBox="0 0 120 110" width="96" height="88" aria-hidden="true"><g fill="none" stroke="#F3F5F2" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><circle cx="26" cy="26" r="15"/><circle cx="94" cy="26" r="15"/><path d="M60 18c-26 0-44 18-44 42 0 26 20 42 44 42s44-16 44-42c0-24-18-42-44-42z" fill="#0E2622"/><ellipse cx="60" cy="72" rx="18" ry="14"/></g><circle cx="44" cy="54" r="5" fill="#F3F5F2"/><circle cx="76" cy="54" r="5" fill="#F3F5F2"/><ellipse cx="60" cy="66" rx="6" ry="4.5" fill="#F3F5F2"/><path d="M53 76q7 6 14 0" fill="none" stroke="#F3F5F2" stroke-width="3.5" stroke-linecap="round"/><circle cx="36" cy="66" r="5" fill="#ff8fa3" opacity=".55"/><circle cx="84" cy="66" r="5" fill="#ff8fa3" opacity=".55"/></svg>';
  const btn = document.querySelector('.egg');
  if (btn) {
    const dlg = document.createElement('dialog');
    dlg.className = 'egg-dialog';
    dlg.setAttribute('aria-label', 'A small surprise');
    dlg.innerHTML = bear + '<p class="egg-line">Built with love, from somewhere cold ❄</p><p class="egg-sub">taotaosonne.co.uk, by Tao Sun</p><button type="button" class="btn solid egg-close">Close</button>';
    document.body.appendChild(dlg);
    btn.addEventListener('click', () => { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } });
    dlg.querySelector('.egg-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
}
