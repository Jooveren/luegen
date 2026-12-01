/* Zurück-Pfeil für die Spiele-Seite (/spiele) – wird vom Server automatisch eingebunden.
   Die Anmeldung teilen Spiele und Casino über denselben Eintrag im Browser (luegen.account). */
(() => {
  if (window.__konto) return;
  window.__konto = true;
  const css = `.kt-back{position:fixed;z-index:2147483000;top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px));width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(14,22,33,.86);border:1px solid rgba(255,255,255,.18);color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.35);text-decoration:none;-webkit-tap-highlight-color:transparent;transition:background .15s,transform .15s}
.kt-back:hover{background:rgba(30,44,62,.95);transform:translateX(-2px)}
.kt-back svg{width:22px;height:22px}
@media(max-width:760px){html body{padding-top:50px}.kt-back{width:36px;height:36px;top:calc(7px + env(safe-area-inset-top,0px))}}
@media print{.kt-back{display:none}}`;
  function mount() {
    if (document.querySelector('.kt-back')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const a = document.createElement('a');
    a.className = 'kt-back'; a.href = '/'; a.title = 'Zurück zur Startseite'; a.setAttribute('aria-label', 'Zurück zur Startseite');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
    document.body.appendChild(a);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
