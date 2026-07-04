function spawnFloaters(emojis, count) {
  const wrap = document.querySelector('.floaters');
  if (!wrap) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floater';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = 1.2 + Math.random() * 1.8 + 'rem';
    const duration = 8 + Math.random() * 10;
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = -(Math.random() * duration) + 's';
    wrap.appendChild(el);
  }
}

function initDodgeButton(noBtnId, rowId) {
  const noBtn = document.getElementById(noBtnId);
  const row = document.getElementById(rowId);
  if (!noBtn || !row) return;
  const taunts = ["Nope!", "Try again 😏", "Nu-uh", "Missed me!", "Nice try", "Nah fam", "Not today"];
  let dodges = 0;
  noBtn.addEventListener('mouseenter', () => {
    const rowRect = row.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = rowRect.width - btnRect.width;
    const maxY = rowRect.height - btnRect.height;
    const x = Math.max(0, Math.random() * maxX);
    const y = Math.max(0, Math.random() * maxY);
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    dodges++;
    noBtn.textContent = taunts[Math.min(dodges - 1, taunts.length - 1)];
  });
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
  });
}

function typeWriter(elId, text, speed = 28) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  let i = 0;
  function step() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      i++;
      setTimeout(step, speed);
    }
  }
  step();
}

function initCake(cakeId) {
  const cake = document.getElementById(cakeId);
  if (!cake) return;
  cake.addEventListener('click', () => {
    cake.classList.toggle('blown');
    if (cake.classList.contains('blown')) {
      burstConfetti(60);
    }
  });
}

function fitBookHeight(bookId) {
  const book = document.getElementById(bookId);
  const leaves = document.querySelectorAll('.leaf');
  if (!book || !leaves.length) return;
  let max = 0;
  leaves.forEach(leaf => {
    const prevPos = leaf.style.position;
    const prevInset = leaf.style.inset;
    const prevHeight = leaf.style.height;
    leaf.style.position = 'static';
    leaf.style.inset = 'auto';
    leaf.style.height = 'auto';
    max = Math.max(max, leaf.scrollHeight);
    leaf.style.position = prevPos;
    leaf.style.inset = prevInset;
    leaf.style.height = prevHeight;
  });
  book.style.height = max + 'px';
}

function initBook(opts) {
  const leaves = document.querySelectorAll('.leaf');
  const prevBtn = document.getElementById(opts.prevId);
  const nextBtn = document.getElementById(opts.nextId);
  const counter = opts.counterId ? document.getElementById(opts.counterId) : null;
  const total = leaves.length;
  let current = 0;
  const entered = new Set();

  function onEnter(i) {
    if (entered.has(i)) return;
    entered.add(i);
    if (opts.onEnter) opts.onEnter(i);
  }

  function render() {
    prevBtn.disabled = current === 0;
    nextBtn.style.visibility = current === total - 1 ? 'hidden' : 'visible';
    if (counter) counter.textContent = `page ${current + 1} / ${total}`;
    onEnter(current);
  }

  nextBtn.addEventListener('click', () => {
    if (current >= total - 1) return;
    leaves[current].classList.add('flipped');
    current++;
    render();
  });

  prevBtn.addEventListener('click', () => {
    if (current <= 0) return;
    current--;
    leaves[current].classList.remove('flipped');
    render();
  });

  render();
}

function burstConfetti(count = 50) {
  const colors = ['#ff6fa5', '#ffd166', '#8a5cf6', '#7597de', '#ff8fab', '#c9b8ff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2.5 + Math.random() * 2 + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}
