// Quiz engine — data-driven MCQs
(function () {
  const container = document.getElementById('quiz');
  if (!container || !window.QUIZ_DATA) return;
  const data = window.QUIZ_DATA;
  data.forEach((q, i) => {
    const div = document.createElement('div');
    div.className = 'q';
    div.innerHTML = `<p class="qtext">${i + 1}. ${q.q}</p>` +
      q.opts.map((o, idx) => `<label><input type="radio" name="q${i}" value="${idx}"> ${o}</label>`).join('');
    container.appendChild(div);
  });
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary'; btn.textContent = 'Check answers'; btn.style.marginTop = '16px';
  container.appendChild(btn);
  const res = document.createElement('div');
  res.className = 'quiz-result'; res.style.display = 'none';
  container.appendChild(res);
  btn.addEventListener('click', () => {
    let score = 0;
    data.forEach((q, i) => {
      const chosen = container.querySelector(`input[name="q${i}"]:checked`);
      const labels = container.querySelectorAll(`input[name="q${i}"]`);
      labels.forEach((inp, idx) => {
        inp.parentElement.classList.remove('correct', 'wrong');
        if (idx === q.a) inp.parentElement.classList.add('correct');
        if (chosen && Number(chosen.value) === idx && idx !== q.a) inp.parentElement.classList.add('wrong');
      });
      if (chosen && Number(chosen.value) === q.a) score++;
    });
    res.style.display = 'block';
    res.textContent = `You scored ${score} / ${data.length}` + (score === data.length ? ' 🎉 Perfect!' : score >= data.length * .7 ? ' 👍 Nicely done.' : ' — review the chapter and try again.');
  });
})();
