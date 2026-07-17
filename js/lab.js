// Interactive lab — live HTML/CSS/JS editor
(function () {
  const html = document.getElementById('lab-html');
  const css = document.getElementById('lab-css');
  const js = document.getElementById('lab-js');
  const frame = document.getElementById('lab-frame');
  const tabs = document.querySelectorAll('.lab-tabs button');
  const areas = { html, css, js };
  if (!html || !frame) return;

  const KEY = 'wm:lab:' + (document.body.dataset.lab || 'default');
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) { html.value = saved.html ?? html.value; css.value = saved.css ?? css.value; js.value = saved.js ?? js.value; }
  } catch(e){}

  function render() {
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${css.value}</style></head><body>${html.value}<script>try{${js.value}}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style=color:red>'+e+'</pre>')}<\/script></body></html>`;
    frame.srcdoc = doc;
    try { localStorage.setItem(KEY, JSON.stringify({ html: html.value, css: css.value, js: js.value })); } catch(e){}
  }
  [html, css, js].forEach(el => el && el.addEventListener('input', () => { clearTimeout(window._t); window._t = setTimeout(render, 300); }));

  tabs.forEach(btn => btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    Object.entries(areas).forEach(([k, el]) => { if (el) el.style.display = (k === btn.dataset.tab) ? 'block' : 'none'; });
  }));
  // start with HTML visible
  Object.entries(areas).forEach(([k, el]) => { if (el) el.style.display = (k === 'html') ? 'block' : 'none'; });
  render();

  const resetBtn = document.getElementById('lab-reset');
  if (resetBtn) resetBtn.addEventListener('click', () => { localStorage.removeItem(KEY); location.reload(); });
})();
