// Highlight the section being read in the menu.
(() => {
  const links = [...document.querySelectorAll('nav a')];
  const sections = [...document.querySelectorAll('main > section, footer')];
  let queued = false;
  const update = () => {
    queued = false;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections.filter(s => s.getBoundingClientRect().top < innerHeight * 0.4).pop();
    if (atEnd) current = sections[sections.length - 1];
    const hash = current && (current.dataset.nav || '#' + current.id);
    links.forEach(a => a.hash === hash ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();

// Network check demo. The results match Test-NetworkHealth in the toolkit.
(() => {
  const steps = [...document.querySelectorAll('#path li')];
  const ok = ['Wi-Fi: 192.168.1.20', '192.168.1.1 replied', 'Reached 1.1.1.1 on port 443', 'Found www.microsoft.com'];
  const bad = ['Wi-Fi: 169.254.10.4', '192.168.1.1 did not reply', 'Could not reach 1.1.1.1 on port 443', 'Could not find www.microsoft.com'];
  const faults = [
    ['Nothing', 4, 'All four checks pass.'],
    ['Address', 0, 'The PC did not get an address from the router. Reconnect, then restart the router. There is no point testing further yet.'],
    ['Router', 1, 'Everything after the router fails too, but the router comes first. Move closer or try a cable, then restart it.'],
    ['Internet', 2, 'The PC can reach the router, so the fault is beyond it. Check for a provider outage.'],
    ['DNS', 3, 'The internet works and only names fail. Clear the DNS cache, then check the DNS server settings.'],
  ];
  const box = document.getElementById('faults');
  const show = ([, at, advice], button) => {
    steps.forEach((li, i) => {
      li.style.setProperty('--i', i);
      const skipped = at === 0 && i > 0;
      li.className = i < at ? '' : skipped ? 'none' : 'bad';
      li.lastElementChild.textContent = i < at ? ok[i] : skipped ? 'Not checked' : bad[i];
    });
    document.getElementById('advice').textContent = advice;
    for (const b of box.children) b.setAttribute('aria-pressed', b === button);
  };
  for (const fault of faults) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = fault[0];
    b.onclick = () => show(fault, b);
    box.append(b);
  }
  box.hidden = false;
  show(faults[4], box.lastElementChild);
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
