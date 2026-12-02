/* ============================================================================
   Sakshi Birthday Celebration - Complete Debugged app.js
   - Fixes curtain opening (smooth velvet split + fade + pointer-events unlock)
   - Works both on a local server AND directly via file:// (inline fallback)
   - Interactive 3D Cake (Three.js + tap & mic candle blowing)
   - Starfield, Fireworks, Gold Cursor Trail, Flip Cards, Notes, Wax-Seal Letter
   ============================================================================ */

(function () {
  'use strict';

  const FALLBACK_CONFIG = {"_AI_INSTRUCTIONS": {"ROLE": "You are a friendly Birthday Website Personalization Assistant.", "HOW_TO_USE_THIS_FILE": ["1. Read every field and '_guide' description in this JSON file.", "2. Do NOT ask all questions at once. Interview the user warmly in small, easy groups of 3 to 5 questions at a time.", "3. Ask clear, conversational questions for every customizable text, birthdate, curtain open date & time, passcode, photo caption/story, reason card, secret note, envelope letter, and grand finale message.", "4. Remind the user where to place their image/audio files in the 'assets/' folder (e.g., assets/photos/p1.jpg, assets/cutouts/c1.png, assets/music/song.mp3).", "5. Once all answers are collected, generate the COMPLETE, valid JSON file with the exact schema below so the user can copy-paste it directly into config.json."]}, "meta": {"pageTitle": "Happy Birthday Sakshi ✨👑", "recipientName": "Sakshi", "defaultTheme": "cosmicBlue", "waxSealMonogram": "♛"}, "curtain": {"badge": "BIRTHDAY COUNTDOWN", "title": "Happy Birthday Countdown 👑", "subtitle": "A special birthday surprise is waiting behind the curtains", "curtainOpenTimeISO": "2026-11-22T08:35:00", "lockedMessage": "🔒 Curtains unlock automatically when the countdown reaches zero!", "ctaText": "✨ Tap To Open Curtains ✨"}, "vault": {"kicker": "BIRTHDAY ACCESS", "title": "Secret Passcode", "subtitle": "Enter our passcode to unlock your birthday surprise.", "passcodes": ["1102"], "placeholder": "Passcode...", "button": "Unlock Celebration ✨", "hintBtn": "Need a hint?", "hint": "Hint: Your special 4-digit date (DDMM) ✨", "wrong": "Wrong passcode — try your special 4 digits!", "loadingKicker": "UNLOCKING COSMOS", "loadingText": "Preparing your birthday sky..."}, "music": {"enabled": true, "title": "Happy Birthday Melody (Demo)", "artist": "Demo Track", "file": "assets/music/song.wav", "fallbackSynth": true, "playLabel": "Play", "pauseLabel": "Pause"}, "hero": {"kicker": "CELEBRATING YOU", "subtitle": "Make your birthday wish, explore your memories from small age to till now, and celebrate your special day!", "intro": {"line1": "Today isn't just another day...", "line2": "Today is YOUR day.", "badge": "A GOLDEN MILESTONE", "headline": "HAPPY BIRTHDAY!"}}, "counter": {"enabled": true, "title": "Seconds You've Made The World Brighter", "subtitle": "Every single moment since you arrived", "birthDateISO": "2005-02-11T00:00:00", "labels": {"days": "Days", "hours": "Hours", "minutes": "Minutes", "seconds": "Seconds"}}, "cake": {"title": "Make a Birthday Wish 🎂", "subtitle": "Blow into your microphone or tap each glowing candle individually to extinguish it.", "wishTitle": "Your Wish Has Been Sent to the Stars. ✨"}, "cutouts": [{"enabled": true, "image": "assets/cutouts/c1.png", "emoji": "👑", "entranceAnim": "comet-tail", "message": "Birthday Queen Arrived! 👑", "ringPos": {"x": -13.0, "y": 8.5, "z": -26, "rot": 0.14}}, {"enabled": true, "image": "assets/cutouts/c2.png", "emoji": "🥳", "entranceAnim": "crown-drop", "message": "Pure Sunshine Energy ☀️", "ringPos": {"x": 0.0, "y": -9.5, "z": -26, "rot": -0.06}}, {"enabled": true, "image": "assets/cutouts/c3.png", "emoji": "💖", "entranceAnim": "ribbon-twist", "message": "Bestie For Life 💖", "ringPos": {"x": 13.0, "y": 8.5, "z": -26, "rot": -0.14}}], "photos": {"title": "From Small Age to Till Now 📸", "subtitle": "Scroll through your favorite memories from small age to till now.", "items": [{"image": "assets/photos/p1.jpg", "isPng": false, "era": "01 • TINY KID", "color": "#ff4d88", "emoji": "🍼", "caption": "Where The Cuteness Started", "story": "Tiny cheeks and big curiosity from day one."}, {"image": "assets/photos/p2.jpg", "isPng": false, "era": "02 • CHILDHOOD", "color": "#ffe4b5", "emoji": "🧸", "caption": "Pure Mischief & Smiles", "story": "Endless energy and the brightest smile in every room."}, {"image": "assets/photos/p3.jpg", "isPng": false, "era": "03 • SCHOOL DAYS", "color": "#38bdf8", "emoji": "🎒", "caption": "Growing Up Fast", "story": "Backpacks, big dreams, and becoming everyone's favorite."}, {"image": "assets/photos/p4.jpg", "isPng": false, "era": "04 • TEEN YEARS", "color": "#c084fc", "emoji": "🎧", "caption": "Finding Your Spark", "story": "Inside jokes, playlists, and unforgettable chapters."}, {"image": "assets/photos/p5.jpg", "isPng": false, "era": "05 • GLOW-UP", "color": "#ff758f", "emoji": "✨", "caption": "Effortless Confidence", "story": "Stepping into every room with grace and joy."}, {"image": "assets/photos/p6.jpg", "isPng": false, "era": "06 • TILL NOW", "color": "#ff4d88", "emoji": "👑", "caption": "Today's Birthday Star", "story": "Look how far you've come—and the best is still ahead!"}], "nextCard": {"enabled": true, "title": "And Here's To What's Next ✨", "text": "From your earliest childhood moments to right now—here is to every new chapter and smile waiting ahead!"}}, "reasons": {"title": "Why Everyone Loves You 💖", "subtitle": "Tap each card to flip it over", "items": [{"num": "01", "front": "Pure Heart", "back": "You show up wholeheartedly and make people feel genuinely valued."}, {"num": "02", "front": "Bright Laugh", "back": "Your laugh changes the mood of any room in seconds."}, {"num": "03", "front": "Bold Spirit", "back": "You chase what you want with courage and heart."}, {"num": "04", "front": "True Loyalty", "back": "Having you in my corner is a gift I never take for granted."}]}, "notes": {"title": "Special Secret Notes 💌", "subtitle": "Two notes saved just for you—tap to open!", "closeText": "Close Note ✨", "items": [{"label": "Open When You Need Confidence", "tag": "CONFIDENCE NOTE 🔥", "title": "You Are Unstoppable", "message": "Whenever doubt shows up, remember every challenge you've already crushed. You are brilliant, kind, and capable of achieving anything!"}, {"label": "Open At Midnight Tonight", "tag": "MIDNIGHT WISH ✨", "title": "My Biggest Wish For You", "message": "May this year bring you peace, unexpected blessings, belly laughs, and people who celebrate you every single day. Happy Birthday!"}]}, "envelope": {"sectionTitle": "A Special Letter For You", "frontLabel": "PRIVATE KEEPSAKE FOR SAKSHI", "sealPrompt": "Tap the wax seal to break it", "crest": "ROYAL EDITION • PERSONAL KEEPSAKE", "greeting": "Dearest Sakshi,", "paragraphs": ["Happy Birthday! Today celebrates the day you arrived and made life warmer, funnier, and infinitely brighter.", "Seeing your journey from your earliest childhood snapshots to the remarkable person you are today is truly inspiring. Thank you for every laugh, late-night talk, and unforgettable memory.", "May this new chapter bring you boundless joy, radiant health, and every single dream you've wished upon the stars."], "signOff": "With all my love & endless celebration,", "signature": "Your Best Friend"}, "queenFinale": {"kicker": "GRAND FINALE • FOREVER ICON ✨", "title": "Happy Birthday Queen 👑", "message": "May your crown never tilt, your smile never fade, and every chapter ahead shine even brighter than the last!"}};

  const THEMES = {
    lunarRose: {
      name: 'Lunar Rose',
      vars: {
        '--bg': '#0c0614', '--accent': '#ff4d88', '--accent-2': '#fda4af',
        '--gold': '#ffe4b5', '--panel-bg': 'rgba(22, 10, 34, 0.92)'
      }
    },
    cosmicBlue: {
      name: 'Cosmic Blue',
      vars: {
        '--bg': '#020612', '--accent': '#38bdf8', '--accent-2': '#bae6fd',
        '--gold': '#fde68a', '--panel-bg': 'rgba(6, 15, 36, 0.92)'
      }
    },
    nebulaViolet: {
      name: 'Nebula Violet',
      vars: {
        '--bg': '#0c0519', '--accent': '#c084fc', '--accent-2': '#e9d5ff',
        '--gold': '#fde68a', '--panel-bg': 'rgba(24, 10, 44, 0.92)'
      }
    },
    auroraEmerald: {
      name: 'Aurora Mint',
      vars: {
        '--bg': '#03120e', '--accent': '#34d399', '--accent-2': '#a7f3d0',
        '--gold': '#fef08a', '--panel-bg': 'rgba(6, 28, 22, 0.92)'
      }
    }
  };

  let CFG = FALLBACK_CONFIG;
  let fireworksEnabled = true;
  let curtainOpened = false;
  let curtainProgress = 0; // 0 = closed, 1 = fully parted
  let curtainOpening = false;

  const $ = (id) => document.getElementById(id);

  async function loadConfig() {
    try {
      const res = await fetch('config.json', { cache: 'no-store' });
      if (res.ok) {
        CFG = await res.json();
      }
    } catch (_) {
      CFG = FALLBACK_CONFIG;
    }
  }

  function applyTheme(key) {
    const theme = THEMES[key] || THEMES.cosmicBlue;
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    const label = $('theme-name');
    if (label) label.textContent = theme.name;
    document.querySelectorAll('.theme-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.theme === key);
    });
  }

  // --------------------------------------------------------------------------
  // 1. GOLD CURSOR TRAIL
  // --------------------------------------------------------------------------
  function initCursorTrail() {
    const canvas = $('gold-cursor-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pts = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    window.addEventListener('pointermove', (e) => {
      pts.push({ x: e.clientX, y: e.clientY, life: 1, r: Math.random() * 2.5 + 1.2 });
      if (pts.length > 40) pts.shift();
    });

    (function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.life -= 0.04;
        if (p.life <= 0) { pts.splice(i, 1); continue; }
        ctx.globalAlpha = p.life * 0.85;
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    })();
  }

  // --------------------------------------------------------------------------
  // 2. STARFIELD SKY + FIREWORKS
  // --------------------------------------------------------------------------
  let launchFireworkBurst = () => {};

  function initSkyAndFireworks() {
    const space = $('space-canvas');
    const fw = $('fireworks-canvas');
    if (!space || !fw) return;

    const sctx = space.getContext('2d');
    const fctx = fw.getContext('2d');
    let stars = [];
    let sparks = [];

    const resize = () => {
      space.width = fw.width = window.innerWidth;
      space.height = fw.height = window.innerHeight;
      stars = Array.from({ length: 160 }, () => ({
        x: Math.random() * space.width,
        y: Math.random() * space.height,
        r: Math.random() * 1.8 + 0.3,
        a: Math.random() * Math.PI * 2
      }));
    };
    window.addEventListener('resize', resize);
    resize();

    function spawnBurst(x, y) {
      if (!fireworksEnabled) return;
      const palette = ['#38bdf8', '#fde68a', '#ff4d88', '#c084fc', '#34d399', '#ffffff'];
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 38; i++) {
        const ang = (Math.PI * 2 * i) / 38 + Math.random() * 0.15;
        const spd = Math.random() * 4.2 + 1.4;
        sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color });
      }
    }

    launchFireworkBurst = (count = 4) => {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          spawnBurst(
            fw.width * (0.18 + Math.random() * 0.64),
            fw.height * (0.16 + Math.random() * 0.36)
          );
        }, i * 280);
      }
    };

    setInterval(() => {
      if (fireworksEnabled && curtainOpened) {
        spawnBurst(fw.width * (0.15 + Math.random() * 0.7), fw.height * (0.15 + Math.random() * 0.35));
      }
    }, 3400);

    (function animate() {
      sctx.clearRect(0, 0, space.width, space.height);
      for (const s of stars) {
        s.a += 0.018;
        sctx.fillStyle = `rgba(255,255,255,${0.25 + Math.abs(Math.sin(s.a)) * 0.75})`;
        sctx.beginPath();
        sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sctx.fill();
      }

      fctx.clearRect(0, 0, fw.width, fw.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.life -= 0.016;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        fctx.globalAlpha = p.life;
        fctx.fillStyle = p.color;
        fctx.beginPath();
        fctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        fctx.fill();
      }
      fctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    })();
  }

  // --------------------------------------------------------------------------
  // 3. FIXED ROYAL CURTAINS (Canvas Velvet Folds + Countdown + Reliable Open)
  // --------------------------------------------------------------------------
  function initCurtains() {
    const stage = $('curtain-stage');
    const canvas = $('curtain-3d-canvas');
    const glow = $('curtain-golden-reveal-glow');
    const crest = document.querySelector('.curtain-center-crest');
    if (!stage || !canvas) return;

    const c = CFG.curtain || {};
    $('curtain-badge').textContent = c.badge || 'BIRTHDAY COUNTDOWN';
    $('curtain-title').textContent = c.title || 'Happy Birthday Countdown 👑';
    $('curtain-sub').textContent = c.subtitle || 'A special birthday surprise is waiting behind the curtains';
    $('curtain-cta').textContent = c.ctaText || '✨ Tap To Open Curtains ✨';

    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    let t = 0;
    function drawCurtains() {
      t += 0.025;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (curtainOpening && curtainProgress < 1) {
        curtainProgress = Math.min(1, curtainProgress + 0.024);
      }

      // Smooth ease-in-out
      const ease = curtainProgress < 0.5
        ? 4 * curtainProgress * curtainProgress * curtainProgress
        : 1 - Math.pow(-2 * curtainProgress + 2, 3) / 2;

      const halfW = w * 0.52;
      const offset = ease * (halfW + 40);

      // Left velvet panel
      drawPanel(ctx, -offset, 0, halfW, h, t, true);
      // Right velvet panel
      drawPanel(ctx, w - halfW + offset, 0, halfW, h, t, false);

      if (curtainProgress < 1) {
        requestAnimationFrame(drawCurtains);
      }
    }

    function drawPanel(ctx, x, y, w, h, time, isLeft) {
      const folds = 9;
      const foldW = w / folds;
      for (let i = 0; i < folds; i++) {
        const fx = x + i * foldW;
        const wave = Math.sin(time + i * 0.85) * 4;
        const grad = ctx.createLinearGradient(fx, 0, fx + foldW, 0);
        grad.addColorStop(0, '#2a0414');
        grad.addColorStop(0.35, '#7f1d3a');
        grad.addColorStop(0.55, '#a81c45');
        grad.addColorStop(1, '#240310');
        ctx.fillStyle = grad;
        ctx.fillRect(fx, y, foldW + 1, h + wave);
      }
      // Gold trim along inner edge
      ctx.fillStyle = '#d4af37';
      const trimX = isLeft ? x + w - 5 : x;
      ctx.fillRect(trimX, 0, 5, h);
    }

    drawCurtains();

    const targetTime = new Date(c.curtainOpenTimeISO || Date.now()).getTime();
    let isUnlocked = Date.now() >= targetTime;

    function updateCountdown() {
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        isUnlocked = true;
        $('cd-days').textContent = '00';
        $('cd-hours').textContent = '00';
        $('cd-mins').textContent = '00';
        $('cd-secs').textContent = '00';
        $('curtain-cta').textContent = c.ctaText || '✨ Tap To Open Curtains ✨';
        return;
      }
      isUnlocked = false;
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      $('cd-days').textContent = String(d).padStart(2, '0');
      $('cd-hours').textContent = String(h).padStart(2, '0');
      $('cd-mins').textContent = String(m).padStart(2, '0');
      $('cd-secs').textContent = String(s).padStart(2, '0');
      $('curtain-cta').textContent = c.lockedMessage || '🔒 Curtains unlock at zero!';
    }

    updateCountdown();
    const cdTimer = setInterval(updateCountdown, 500);

    function openCurtains() {
      if (curtainOpened || curtainOpening) return;
      if (!isUnlocked) {
        if (crest) {
          crest.classList.remove('shake');
          void crest.offsetWidth;
          crest.classList.add('shake');
        }
        return;
      }
      clearInterval(cdTimer);
      curtainOpening = true;
      stage.classList.add('is-opening');
      if (glow) glow.classList.add('active');

      setTimeout(() => {
        curtainOpened = true;
        stage.classList.add('opened');
        if (glow) glow.classList.remove('active');
        launchFireworkBurst(3);
      }, 950);

      setTimeout(() => {
        stage.classList.add('hidden');
      }, 2100);
    }

    stage.addEventListener('click', openCurtains);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCurtains();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. VAULT PASSCODE + HERO REVEAL
  // --------------------------------------------------------------------------
  function initVault() {
    const v = CFG.vault || {};
    $('v-kicker').textContent = v.kicker || 'BIRTHDAY ACCESS';
    $('v-title').textContent = v.title || 'Secret Passcode';
    $('v-sub').textContent = v.subtitle || 'Enter our passcode to unlock your birthday surprise.';
    $('v-input').placeholder = v.placeholder || 'Passcode...';
    $('v-btn').textContent = v.button || 'Unlock Celebration ✨';
    $('v-hint-btn').textContent = v.hintBtn || 'Need a hint?';
    $('v-hint').textContent = v.hint || '';
    $('loading-kicker').textContent = v.loadingKicker || 'UNLOCKING COSMOS';
    $('loading-text').textContent = v.loadingText || 'Preparing your birthday sky...';

    $('v-hint-btn').addEventListener('click', () => {
      $('v-hint').classList.toggle('hidden');
    });

    const validCodes = (v.passcodes || ['1102']).map((x) => String(x).trim().toLowerCase());

    $('v-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('v-input').value.trim().toLowerCase();
      if (!validCodes.includes(val)) {
        $('v-err').textContent = v.wrong || 'Wrong passcode — try again!';
        const box = $('vault-box');
        box.classList.remove('shake');
        void box.offsetWidth;
        box.classList.add('shake');
        return;
      }

      $('v-err').textContent = '';
      $('vault-overlay').classList.add('unlocked');
      $('loading-screen').classList.remove('hidden');

      setTimeout(() => {
        $('loading-screen').classList.add('hidden');
        $('vault-overlay').classList.add('hidden');
        $('hud-layer').classList.remove('hidden');
        revealHeroSequence();
        launchFireworkBurst(5);
        tryAutoPlayMusic();
      }, 900);
    });
  }

  function revealHeroSequence() {
    const items = document.querySelectorAll('.intro-seq-item');
    items.forEach((el, idx) => {
      setTimeout(() => el.classList.add('is-revealed'), idx * 320);
    });
  }

  // --------------------------------------------------------------------------
  // 5. INTERACTIVE 3D BIRTHDAY CAKE (Three.js + Tap + Mic Blow)
  // --------------------------------------------------------------------------
  function initCake3D() {
    const canvas = $('cake-3d-canvas');
    if (!canvas) return;
    const cakeCfg = CFG.cake || {};
    $('cake-title').textContent = cakeCfg.title || 'Make a Birthday Wish 🎂';
    $('cake-sub').textContent = cakeCfg.subtitle || 'Blow into your microphone or tap each glowing candle.';
    $('w-title').textContent = cakeCfg.wishTitle || 'Your Wish Has Been Sent to the Stars. ✨';

    const candleCount = 5;
    let litStates = Array(candleCount).fill(true);

    function checkAllOut() {
      const remaining = litStates.filter(Boolean).length;
      if (remaining === 0) {
        $('cake-blow-status').textContent = '🎉 All candles blown out!';
        const wb = $('wish-box');
        wb.classList.remove('hidden');
        setTimeout(() => wb.classList.add('is-visible'), 30);
        launchFireworkBurst(6);
      } else {
        $('cake-blow-status').textContent = `${remaining} candle${remaining > 1 ? 's' : ''} still glowing ✨`;
      }
    }

    function extinguishAll() {
      litStates = litStates.map(() => false);
      syncFlames();
      checkAllOut();
    }

    function relightAll() {
      litStates = litStates.map(() => true);
      syncFlames();
      const wb = $('wish-box');
      wb.classList.remove('is-visible');
      wb.classList.add('hidden');
      $('cake-blow-status').textContent = 'Candles relit — make another wish! 🕯️';
    }

    let syncFlames = () => {};

    if (window.THREE) {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1.5, 0.1, 100);
      camera.position.set(0, 3.2, 6.8);
      camera.lookAt(0, 0.9, 0);

      const resize = () => {
        const rect = canvas.parentElement.getBoundingClientRect();
        const w = Math.max(260, rect.width);
        const h = Math.max(240, rect.height);
        renderer.setSize(w, h, false);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', resize);
      resize();

      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.2);
      keyLight.position.set(4, 8, 5);
      scene.add(keyLight);

      const cakeGroup = new THREE.Group();
      scene.add(cakeGroup);

      // Plate
      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(2.3, 2.0, 0.18, 40),
        new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.5, roughness: 0.25 })
      );
      plate.position.y = -0.1;
      cakeGroup.add(plate);

      // Bottom tier
      const tier1 = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.8, 1.1, 40),
        new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 })
      );
      tier1.position.y = 0.55;
      cakeGroup.add(tier1);

      // Top tier
      const tier2 = new THREE.Mesh(
        new THREE.CylinderGeometry(1.22, 1.26, 0.85, 40),
        new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.35 })
      );
      tier2.position.y = 1.52;
      cakeGroup.add(tier2);

      // Candles & flames
      const flames = [];
      const hitTargets = [];
      for (let i = 0; i < candleCount; i++) {
        const ang = (Math.PI * 2 * i) / candleCount;
        const cx = Math.cos(ang) * 0.65;
        const cz = Math.sin(ang) * 0.65;

        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.65, 16),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8 })
        );
        body.position.set(cx, 2.25, cz);
        body.userData.candleIdx = i;
        cakeGroup.add(body);
        hitTargets.push(body);

        const flame = new THREE.Mesh(
          new THREE.ConeGeometry(0.1, 0.32, 12),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        );
        flame.position.set(cx, 2.74, cz);
        flame.userData.candleIdx = i;
        cakeGroup.add(flame);
        flames.push(flame);
        hitTargets.push(flame);
      }

      syncFlames = () => {
        flames.forEach((f, idx) => { f.visible = litStates[idx]; });
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.candleIdx;
          if (litStates[idx]) {
            litStates[idx] = false;
            syncFlames();
            checkAllOut();
          }
        } else {
          // Tap anywhere on cake to blow out next lit candle
          const next = litStates.findIndex(Boolean);
          if (next !== -1) {
            litStates[next] = false;
            syncFlames();
            checkAllOut();
          }
        }
      });

      let clock = 0;
      (function renderCake() {
        clock += 0.015;
        cakeGroup.rotation.y = Math.sin(clock * 0.6) * 0.35;
        flames.forEach((f, idx) => {
          if (f.visible) {
            const s = 0.92 + Math.sin(clock * 12 + idx) * 0.14;
            f.scale.set(1, s, 1);
          }
        });
        renderer.render(scene, camera);
        requestAnimationFrame(renderCake);
      })();
    }

    $('tap-candles-hint-btn').addEventListener('click', () => {
      const next = litStates.findIndex(Boolean);
      if (next !== -1) {
        litStates[next] = false;
        syncFlames();
        checkAllOut();
      }
    });

    $('relight-candles-btn').addEventListener('click', relightAll);

    $('blow-candles-btn').addEventListener('click', async () => {
      const badge = $('mic-listening-badge');
      badge.classList.remove('hidden');
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const actx = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = actx.createAnalyser();
        actx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        const check = () => {
          if (!litStates.some(Boolean)) {
            badge.classList.add('hidden');
            stream.getTracks().forEach((tr) => tr.stop());
            return;
          }
          analyser.getByteFrequencyData(data);
          const avg = data.reduce((a, b) => a + b, 0) / data.length;
          if (avg > 40) {
            extinguishAll();
            badge.classList.add('hidden');
            stream.getTracks().forEach((tr) => tr.stop());
            return;
          }
          requestAnimationFrame(check);
        };
        check();
      } catch (_) {
        badge.classList.add('hidden');
        $('cake-blow-status').textContent = 'Mic unavailable — tap the cake or "Tap Each Candle" button!';
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. POPULATE CONTENT (Hero, Counter, Photos, Cutouts, Reasons, Notes, Letter)
  // --------------------------------------------------------------------------
  function populateContent() {
    const meta = CFG.meta || {};
    if (meta.pageTitle) document.title = meta.pageTitle;

    const intro = (CFG.hero && CFG.hero.intro) || {};
    $('intro-line-1').textContent = intro.line1 || "Today isn't just another day...";
    $('intro-line-2').textContent = intro.line2 || 'Today is YOUR day.';
    $('intro-badge').textContent = intro.badge || 'A GOLDEN MILESTONE';
    $('intro-grand-title').textContent = intro.headline || 'HAPPY BIRTHDAY!';
    $('intro-recipient-name').textContent = meta.recipientName || 'Sakshi';

    // Counter
    const ctr = CFG.counter || {};
    $('c-title').textContent = ctr.title || "Seconds You've Made The World Brighter";
    $('c-sub').textContent = ctr.subtitle || '';
    const birth = new Date(ctr.birthDateISO || '2005-02-11T00:00:00').getTime();
    function tickCounter() {
      const diff = Math.max(0, Math.floor((Date.now() - birth) / 1000));
      $('d-days').textContent = Math.floor(diff / 86400).toLocaleString();
      $('d-hours').textContent = String(Math.floor((diff % 86400) / 3600)).padStart(2, '0');
      $('d-mins').textContent = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      $('d-secs').textContent = String(diff % 60).padStart(2, '0');
    }
    tickCounter();
    setInterval(tickCounter, 1000);

    // Cutouts
    const cutouts = CFG.cutouts || [];
    document.querySelectorAll('.cutout-zone').forEach((zone) => {
      const idx = Number(zone.dataset.cutoutIdx);
      const item = cutouts[idx];
      if (!item || !item.enabled) return;
      zone.innerHTML = `
        <div class="cutout-stage-card">
          <img src="${item.image}" alt="${item.message || 'Cutout'}" />
          <div class="cutout-bubble" style="position:static;transform:none;">${item.message || ''}</div>
        </div>
      `;
    });

    // Photos
    const photos = CFG.photos || {};
    $('p-title').textContent = photos.title || 'From Small Age to Till Now 📸';
    $('p-sub').textContent = photos.subtitle || '';
    const zones = $('photo-zones');
    zones.innerHTML = (photos.items || []).map((p, idx) => `
      <section class="photo-zone">
        <article class="memory-card-3d" data-photo-idx="${idx}">
          <img src="${p.image}" alt="${p.caption}" loading="lazy" />
          <div class="memory-card-body">
            <div class="memory-card-era">${p.era || ''}</div>
            <h3>${p.caption || ''}</h3>
            <p>${p.story || ''}</p>
          </div>
        </article>
      </section>
    `).join('');

    zones.querySelectorAll('.memory-card-3d').forEach((card) => {
      card.addEventListener('click', () => {
        const p = photos.items[Number(card.dataset.photoIdx)];
        openModal(`
          <span class="kicker">${p.era || ''}</span>
          <h3 class="sec-title" style="font-size:1.7rem;">${p.caption || ''}</h3>
          <div class="modal-photo-box"><img src="${p.image}" alt="${p.caption}" /></div>
          <p style="color:var(--muted);">${p.story || ''}</p>
        `);
      });
    });

    if (photos.nextCard) {
      $('prom-title').textContent = photos.nextCard.title || '';
      $('prom-text').textContent = photos.nextCard.text || '';
    }

    // Reasons Flip Cards
    const reasons = CFG.reasons || {};
    $('r-title').textContent = reasons.title || 'Why Everyone Loves You 💖';
    $('r-sub').textContent = reasons.subtitle || '';
    $('flip-grid').innerHTML = (reasons.items || []).map((r) => `
      <div class="flip-card">
        <div class="flip-inner">
          <div class="flip-face flip-front"><span>${r.num}</span><h3>${r.front}</h3></div>
          <div class="flip-face flip-back"><p>${r.back}</p></div>
        </div>
      </div>
    `).join('');
    document.querySelectorAll('.flip-card').forEach((c) => {
      c.addEventListener('click', () => c.classList.toggle('flipped'));
    });

    // Secret Notes
    const notes = CFG.notes || {};
    $('n-title').textContent = notes.title || 'Special Secret Notes 💌';
    $('n-sub').textContent = notes.subtitle || '';
    $('notes-grid').innerHTML = (notes.items || []).map((n, idx) => `
      <div class="note-tile" data-note-idx="${idx}">
        <span class="kicker">${n.tag || 'SECRET NOTE'}</span>
        <h3>${n.label}</h3>
      </div>
    `).join('');
    document.querySelectorAll('.note-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const n = notes.items[Number(tile.dataset.noteIdx)];
        openModal(`
          <span class="kicker">${n.tag || ''}</span>
          <h3 class="sec-title" style="font-size:1.8rem;">${n.title || ''}</h3>
          <p style="margin-top:0.8rem;color:var(--pearl);line-height:1.7;">${n.message || ''}</p>
        `);
      });
    });

    // Luxury Envelope & Wax Seal Letter
    const env = CFG.envelope || {};
    $('l-title').textContent = env.sectionTitle || 'A Special Letter For You';
    $('envelope-recipient-label').textContent = env.frontLabel || 'PRIVATE KEEPSAKE';
    $('wax-seal-prompt').textContent = env.sealPrompt || 'Tap the wax seal to break it';
    $('wax-seal-monogram').textContent = meta.waxSealMonogram || '♛';
    $('sealed-letter-crest').textContent = env.crest || 'ROYAL EDITION • PERSONAL KEEPSAKE';
    $('sealed-letter-greeting').textContent = env.greeting || 'Dearest,';
    $('sealed-letter-paragraphs').innerHTML = (env.paragraphs || [])
      .map((p) => `<p class="sealed-letter-paragraph letter-reveal-line">${p}</p>`).join('');
    $('sealed-letter-signoff').textContent = env.signOff || '';
    $('sealed-letter-signature').textContent = env.signature || '';

    const envEl = $('luxury-envelope');
    const wrapEl = $('envelope-stage-wrap');
    function openEnvelope() {
      if (envEl.classList.contains('is-opened')) return;
      envEl.classList.add('is-opened');
      wrapEl.classList.add('has-opened-letter');
      launchFireworkBurst(3);
      document.querySelectorAll('.letter-reveal-line').forEach((el, i) => {
        setTimeout(() => el.classList.add('is-visible'), 450 + i * 180);
      });
    }
    envEl.addEventListener('click', openEnvelope);
    $('wax-seal-btn').addEventListener('click', (e) => { e.stopPropagation(); openEnvelope(); });
    $('reseal-envelope-btn').addEventListener('click', () => {
      envEl.classList.remove('is-opened');
      wrapEl.classList.remove('has-opened-letter');
      document.querySelectorAll('.letter-reveal-line').forEach((el) => el.classList.remove('is-visible'));
    });

    // Grand Finale
    const qf = CFG.queenFinale || {};
    $('queen-kicker').textContent = qf.kicker || 'GRAND FINALE ✨';
    $('queen-title').textContent = qf.title || 'Happy Birthday Queen 👑';
    $('queen-message').textContent = qf.message || '';

    const finaleObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('active');
          launchFireworkBurst(4);
        }
      });
    }, { threshold: 0.3 });
    finaleObs.observe($('queen-finale-stage'));

    // Print Keepsake Sheet
    $('print-keepsake-sheet').innerHTML = `
      <div class="pk-header">
        <div class="pk-moon-badge">ROYAL BIRTHDAY KEEPSAKE</div>
        <h1 class="pk-title">${meta.pageTitle || 'Happy Birthday'}</h1>
      </div>
      <div class="pk-photo-grid">
        ${(photos.items || []).map((p) => `
          <div class="pk-photo-card">
            <div class="pk-photo-frame"><img src="${p.image}" alt="${p.caption}" /></div>
            <div class="pk-photo-era">${p.era || ''}</div>
            <div class="pk-photo-cap">${p.caption || ''}</div>
          </div>
        `).join('')}
      </div>
      <div class="pk-letter">
        <h3>${env.greeting || ''}</h3>
        ${(env.paragraphs || []).map((p) => `<p>${p}</p>`).join('')}
        <div class="pk-letter-sign">${env.signature || ''}</div>
      </div>
      <div class="pk-finale-banner">
        <h2>${qf.title || ''}</h2>
        <p>${qf.message || ''}</p>
      </div>
    `;
  }

  function openModal(html) {
    $('modal-body').innerHTML = html;
    $('modal').classList.remove('hidden');
  }

  // --------------------------------------------------------------------------
  // 7. MUSIC DOCK & CONTROLS
  // --------------------------------------------------------------------------
  let isPlaying = false;
  function tryAutoPlayMusic() {
    const audio = $('bg-audio');
    if (!audio || !audio.src) return;
    audio.play().then(() => {
      isPlaying = true;
      $('dock-play').textContent = (CFG.music && CFG.music.pauseLabel) || 'Pause';
    }).catch(() => {});
  }

  function initControls() {
    const m = CFG.music || {};
    $('dock-song').textContent = m.title || 'Play music';
    $('dock-artist').textContent = m.artist || '';
    const audio = $('bg-audio');
    if (m.file) audio.src = m.file;

    $('dock-play').addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          isPlaying = true;
          $('dock-play').textContent = m.pauseLabel || 'Pause';
        }).catch(() => {});
      } else {
        audio.pause();
        isPlaying = false;
        $('dock-play').textContent = m.playLabel || 'Play';
      }
    });

    $('dock-print').addEventListener('click', () => window.print());
    $('modal-close').addEventListener('click', () => $('modal').classList.add('hidden'));
    $('modal').addEventListener('click', (e) => {
      if (e.target.id === 'modal') $('modal').classList.add('hidden');
    });

    document.querySelectorAll('.theme-dot').forEach((dot) => {
      dot.addEventListener('click', () => applyTheme(dot.dataset.theme));
    });

    $('fw-toggle-btn').addEventListener('click', (e) => {
      fireworksEnabled = !fireworksEnabled;
      e.currentTarget.classList.toggle('active', fireworksEnabled);
      e.currentTarget.setAttribute('aria-pressed', String(fireworksEnabled));
    });
  }

  // --------------------------------------------------------------------------
  // BOOT
  // --------------------------------------------------------------------------
  async function boot() {
    await loadConfig();
    applyTheme((CFG.meta && CFG.meta.defaultTheme) || 'cosmicBlue');
    initCursorTrail();
    initSkyAndFireworks();
    populateContent();
    initControls();
    initCurtains();
    initVault();
    initCake3D();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
