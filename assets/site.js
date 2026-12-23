// Map reveal: black tiles clear in diagonal strips, like satellite passes.
(() => {
  const c = document.getElementById('scan'), x = c.getContext('2d');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return c.remove();
  const tiles = [];
  for (let i = 0; i < 96; i += 2) for (let j = 0; j < 44; j += 2) {
    const strip = Math.floor((i + j * 0.35) / 8);
    tiles.push([strip * 70 + j * 9 + Math.random() * 60, i, j]);
  }
  tiles.sort((a, b) => a[0] - b[0]);
  x.fillRect(0, 0, 96, 44);
  let n = 0, start;
  const step = t => {
    start ??= t;
    while (n < tiles.length && tiles[n][0] <= t - start) { x.clearRect(tiles[n][1], tiles[n][2], 2, 2); n++; }
    n < tiles.length ? requestAnimationFrame(step) : c.remove();
  };
  const img = document.querySelector('.map img');
  const go = () => requestAnimationFrame(step);
  if (img.complete) go();
  else { img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); }
})();

// Number guessing game, ported from number_guesser.py.
(() => {
  const $ = id => document.getElementById(id), keys = $('keys');
  let target, tries, best;
  const count = n => n + (n === 1 ? ' guess' : ' guesses');
  const reset = () => {
    target = 1 + Math.floor(Math.random() * 10);
    tries = 0;
    $('say').textContent = 'Pick a number between 1 and 10.';
    $('tries').textContent = count(0);
    for (const b of keys.children) { b.disabled = false; b.className = ''; }
  };
  for (let n = 1; n <= 10; n++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = n;
    b.onclick = () => {
      $('tries').textContent = count(++tries);
      if (n === target) {
        best = Math.min(best ?? tries, tries);
        $('say').textContent = `Nice! You got it! It was ${n}.`;
        $('best').textContent = `Best: ${count(best)}`;
        b.className = 'hit';
        for (const k of keys.children) k.disabled = true;
        $('again').focus();
      } else {
        $('say').textContent = n > target ? `It's lower than ${n}.` : `It's higher than ${n}.`;
        b.disabled = true;
      }
    };
    keys.append(b);
  }
  $('again').onclick = () => { reset(); keys.firstChild.focus(); };
  reset();
  $('game').hidden = false;
})();
