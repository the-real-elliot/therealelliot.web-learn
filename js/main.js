// Shared site JS — nav highlight, mobile menu toggle, progress persistence
(function () {
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') && path && a.getAttribute('href').endsWith(path)) a.style.color = 'var(--primary)';
  });

  // Persist last-visited chapter
  if (document.body.dataset.chapter) {
    try { localStorage.setItem('wm:last', document.body.dataset.chapter); } catch(e){}
  }
  const resume = document.getElementById('resume-link');
  if (resume) {
    try {
      const last = localStorage.getItem('wm:last');
      if (last) { resume.href = last; resume.style.display = 'inline-block'; }
    } catch(e){}
  }
})();
