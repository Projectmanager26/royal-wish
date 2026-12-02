const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();

const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');
let stars = [];
let particles = [];

function resizeSky() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 130 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    a: Math.random()
  }));
}
window.addEventListener('resize', resizeSky);
resizeSky();

function launchFirework(x, y) {
  const colors = ['#38bdf8', '#818cf8', '#f472b6', '#fbbf24', '#34d399'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 36; i++) {
    const angle = (Math.PI * 2 * i) / 36;
    const speed = Math.random() * 3.8 + 1.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color
    });
  }
}

function celebrateFireworks(bursts = 4) {
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      launchFirework(
        canvas.width * (0.2 + Math.random() * 0.6),
        canvas.height * (0.18 + Math.random() * 0.35)
      );
    }, i * 320);
  }
}

(function animateSky() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.a += 0.015;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + Math.abs(Math.sin(s.a)) * 0.75})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.life -= 0.018;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateSky);
})();

async function loadMeta() {
  try {
    const res = await fetch(`/api/public-wish?slug=${encodeURIComponent(slug)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Not found');
    document.getElementById('vaultName').textContent = `For ${data.meta.recipient_name} ✨`;
    if (data.meta.theme_config?.accent) {
      document.documentElement.style.setProperty('--accent', data.meta.theme_config.accent);
    }
    if (data.meta.theme_config?.secondary) {
      document.documentElement.style.setProperty('--secondary', data.meta.theme_config.secondary);
    }
  } catch (err) {
    document.getElementById('vaultName').textContent = 'Wish Not Found';
    document.getElementById('passcodeForm').classList.add('hidden');
  }
}

document.getElementById('passcodeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  document.getElementById('vaultError').textContent = '';
  const passcode = document.getElementById('passcodeInput').value;
  try {
    const res = await fetch('/api/public-wish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, passcode })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Invalid passcode');
    startExperience(data.wish);
  } catch (err) {
    document.getElementById('vaultError').textContent = err.message;
  }
});

function startExperience(wish) {
  window.__WISH_DATA__ = wish;
  if (wish.custom_html) {
    document.open();
    document.write(wish.custom_html);
    document.close();
    return;
  }

  if (wish.template_slug === 'polaroid-scrapbook-10') {
    document.body.classList.add('polaroid-mode');
  }

  document.getElementById('vaultStage').classList.add('hidden');
  const curtainStage = document.getElementById('curtainStage');
  curtainStage.classList.remove('hidden');

  const unlockTime = new Date(wish.curtain_open_iso || Date.now()).getTime();
  const openBtn = document.getElementById('openCurtainBtn');
  const timerEl = document.getElementById('countdownTimer');

  const updateTimer = () => {
    const diff = unlockTime - Date.now();
    if (diff <= 0) {
      timerEl.textContent = 'It is time! ✨';
      openBtn.classList.remove('hidden');
      return true;
    }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    timerEl.textContent = `${h}h ${m}m ${s}s`;
    return false;
  };
  if (!updateTimer()) {
    const iv = setInterval(() => { if (updateTimer()) clearInterval(iv); }, 500);
  }

  openBtn.addEventListener('click', () => {
    curtainStage.classList.add('open');
    document.getElementById('celebrationMain').classList.remove('hidden');
    celebrateFireworks(5);
    setTimeout(() => curtainStage.classList.add('hidden'), 1500);
    renderWishContent(wish);
  });
}

function renderWishContent(wish) {
  document.getElementById('heroName').textContent = wish.recipient_name;

  const birth = new Date(wish.birthdate || '2005-01-01T00:00:00').getTime();
  const tickAge = () => {
    const sec = Math.max(0, Math.floor((Date.now() - birth) / 1000));
    const yrs = Math.floor(sec / 31557600);
    const days = Math.floor((sec % 31557600) / 86400);
    const hrs = Math.floor((sec % 86400) / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    document.getElementById('ageCounter').textContent =
      `${yrs}y • ${days}d • ${hrs}h • ${mins}m • ${s}s of Shining Bright`;
  };
  tickAge();
  setInterval(tickAge, 1000);

  if (wish.media_config?.musicUrl) {
    const dock = document.getElementById('musicDock');
    const audio = document.getElementById('bgAudio');
    const btn = document.getElementById('musicToggleBtn');
    dock.style.display = 'block';
    audio.src = wish.media_config.musicUrl;
    audio.play().then(() => { btn.textContent = '⏸ Pause Music'; }).catch(() => {});
    btn.addEventListener('click', () => {
      if (audio.paused) { audio.play(); btn.textContent = '⏸ Pause Music'; }
      else { audio.pause(); btn.textContent = '🎵 Play Music'; }
    });
  }

  const row = document.getElementById('candlesRow');
  row.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const c = document.createElement('div');
    c.className = 'candle';
    c.innerHTML = '<div class="flame"></div>';
    c.addEventListener('click', () => { c.classList.add('out'); checkCandles(); });
    row.appendChild(c);
  }

  document.getElementById('micBlowBtn').addEventListener('click', async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const actx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = actx.createAnalyser();
      actx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      document.getElementById('cakeStatus').textContent = 'Listening... blow into your mic!';
      const check = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 42) {
          document.querySelectorAll('.candle').forEach(c => c.classList.add('out'));
          checkCandles();
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        requestAnimationFrame(check);
      };
      check();
    } catch {
      document.getElementById('cakeStatus').textContent = 'Mic blocked — tap each candle to blow it out!';
    }
  });

  const cutouts = (wish.media_config?.cutouts || []).filter(Boolean);
  if (cutouts.length) {
    const anims = ['cutout-comet', 'cutout-crown', 'cutout-ribbon'];
    const sec = document.getElementById('cutoutsSection');
    sec.classList.remove('hidden');
    sec.innerHTML = cutouts.map((url, idx) =>
      `<img src="${url}" class="${anims[idx % anims.length]}" alt="Cutout" />`
    ).join('');
  }

  const photos = (wish.media_config?.photos || []).filter(p => p && p.url);
  document.getElementById('photoGallery').innerHTML = photos.map(p => `
    <div class="photo-card">
      <img src="${p.url}" alt="Memory" loading="lazy" />
      ${p.caption ? `<p>${p.caption.replace(/</g, '&lt;')}</p>` : ''}
    </div>
  `).join('');

  document.getElementById('letterGreeting').textContent = wish.content_config?.letterGreeting || `Dearest ${wish.recipient_name},`;
  document.getElementById('letterBody').textContent = wish.content_config?.letterBody || 'Wishing you the most magical birthday filled with joy and laughter!';
  document.getElementById('letterSign').textContent = wish.content_config?.letterSign || 'With love ✨';
  document.getElementById('finaleTitle').textContent = wish.content_config?.finaleTitle || `Happy Birthday ${wish.recipient_name} 👑`;

  document.getElementById('waxSeal').addEventListener('click', () => {
    document.getElementById('waxSeal').classList.add('hidden');
    document.getElementById('letterPaper').classList.remove('hidden');
    celebrateFireworks(3);
  });
}

function checkCandles() {
  const remaining = document.querySelectorAll('.candle:not(.out)').length;
  if (remaining === 0) {
    document.getElementById('cakeStatus').textContent = '🎉 All candles blown out! May your wish come true!';
    celebrateFireworks(6);
  }
}

loadMeta();
