/* ============================================================================
   Sakshi Birthday Celebration - Full Restored 3D Experience (app.js)
   - Original index.html & style.css kept 100% untouched
   - 3D Glowing Moon + Cratered Texture + 3D Starfield + Scroll Camera
   - 3D Pleated Velvet Curtains (#curtain-3d-canvas) with FIXED smooth opening
   - 3D Floating Photo Frames + Projected Floating Captions (#photo-captions-layer)
   - 3D Floating Cutouts + Projected Bubbles (#bubbles-layer)
   - Roaming Glowing Emojis (#glow-emojis-layer)
   - 3D Interactive Birthday Cake (Tap + Mic Blow + Relight)
   - Gold Cursor Trail, Fireworks, 4 Themes, Flip Cards, Notes, Wax-Seal Envelope
   ============================================================================ */

(function () {
  'use strict';

  const FALLBACK_CONFIG = {"_AI_INSTRUCTIONS": {"ROLE": "You are a friendly Birthday Website Personalization Assistant.", "HOW_TO_USE_THIS_FILE": ["1. Read every field and '_guide' description in this JSON file.", "2. Do NOT ask all questions at once. Interview the user warmly in small, easy groups of 3 to 5 questions at a time.", "3. Ask clear, conversational questions for every customizable text, birthdate, curtain open date & time, passcode, photo caption/story, reason card, secret note, envelope letter, and grand finale message.", "4. Remind the user where to place their image/audio files in the 'assets/' folder (e.g., assets/photos/p1.jpg, assets/cutouts/c1.png, assets/music/song.mp3).", "5. Once all answers are collected, generate the COMPLETE, valid JSON file with the exact schema below so the user can copy-paste it directly into config.json."]}, "meta": {"pageTitle": "Happy Birthday Sakshi ✨👑", "recipientName": "Sakshi", "defaultTheme": "cosmicBlue", "waxSealMonogram": "♛"}, "curtain": {"badge": "BIRTHDAY COUNTDOWN", "title": "Happy Birthday Countdown 👑", "subtitle": "A special birthday surprise is waiting behind the curtains", "curtainOpenTimeISO": "2026-11-22T08:35:00", "lockedMessage": "🔒 Curtains unlock automatically when the countdown reaches zero!", "ctaText": "✨ Tap To Open Curtains ✨"}, "vault": {"kicker": "BIRTHDAY ACCESS", "title": "Secret Passcode", "subtitle": "Enter our passcode to unlock your birthday surprise.", "passcodes": ["1102"], "placeholder": "Passcode...", "button": "Unlock Celebration ✨", "hintBtn": "Need a hint?", "hint": "Hint: Your special 4-digit date (DDMM) ✨", "wrong": "Wrong passcode — try your special 4 digits!", "loadingKicker": "UNLOCKING COSMOS", "loadingText": "Preparing your birthday sky..."}, "music": {"enabled": true, "title": "Play music", "artist": "", "file": "assets/music/song.wav", "fallbackSynth": true, "playLabel": "Play", "pauseLabel": "Pause"}, "hero": {"kicker": "CELEBRATING YOU", "subtitle": "Make your birthday wish, explore your memories from small age to till now, and celebrate your special day!", "intro": {"line1": "Today isn't just another day...", "line2": "Today is YOUR day.", "badge": "A GOLDEN MILESTONE", "headline": "HAPPY BIRTHDAY!"}}, "counter": {"enabled": true, "title": "Seconds You've Made The World Brighter", "subtitle": "Every single moment since you arrived", "birthDateISO": "2005-02-11T00:00:00", "labels": {"days": "Days", "hours": "Hours", "minutes": "Minutes", "seconds": "Seconds"}}, "cake": {"title": "Make a Birthday Wish 🎂", "subtitle": "Blow into your microphone or tap each glowing candle individually to extinguish it.", "wishTitle": "Your Wish Has Been Sent to the Stars. ✨"}, "cutouts": [{"enabled": true, "image": "assets/cutouts/c1.png", "emoji": "👑", "entranceAnim": "comet-tail", "message": "Birthday Queen Arrived! 👑", "ringPos": {"x": -13.0, "y": 8.5, "z": -26, "rot": 0.14}}, {"enabled": true, "image": "assets/cutouts/c2.png", "emoji": "🥳", "entranceAnim": "crown-drop", "message": "Pure Sunshine Energy ☀️", "ringPos": {"x": 0.0, "y": -9.5, "z": -26, "rot": -0.06}}, {"enabled": true, "image": "assets/cutouts/c3.png", "emoji": "💖", "entranceAnim": "ribbon-twist", "message": "Bestie For Life 💖", "ringPos": {"x": 13.0, "y": 8.5, "z": -26, "rot": -0.14}}], "photos": {"title": "From Small Age to Till Now 📸", "subtitle": "Scroll through your favorite memories from small age to till now.", "items": [{"image": "assets/photos/p1.jpg", "isPng": false, "era": "01 • TINY KID", "color": "#ff4d88", "emoji": "🍼", "caption": "Where The Cuteness Started", "story": "Tiny cheeks and big curiosity from day one."}, {"image": "assets/photos/p2.jpg", "isPng": false, "era": "02 • CHILDHOOD", "color": "#ffe4b5", "emoji": "🧸", "caption": "Pure Mischief & Smiles", "story": "Endless energy and the brightest smile in every room."}, {"image": "assets/photos/p3.jpg", "isPng": false, "era": "03 • SCHOOL DAYS", "color": "#38bdf8", "emoji": "🎒", "caption": "Growing Up Fast", "story": "Backpacks, big dreams, and becoming everyone's favorite."}, {"image": "assets/photos/p4.jpg", "isPng": false, "era": "04 • TEEN YEARS", "color": "#c084fc", "emoji": "🎧", "caption": "Finding Your Spark", "story": "Inside jokes, playlists, and unforgettable chapters."}, {"image": "assets/photos/p5.jpg", "isPng": false, "era": "05 • GLOW-UP", "color": "#ff758f", "emoji": "✨", "caption": "Effortless Confidence", "story": "Stepping into every room with grace and joy."}, {"image": "assets/photos/p6.jpg", "isPng": false, "era": "06 • TILL NOW", "color": "#ff4d88", "emoji": "👑", "caption": "Today's Birthday Star", "story": "Look how far you've come—and the best is still ahead!"}], "nextCard": {"enabled": true, "title": "And Here's To What's Next ✨", "text": "From your earliest childhood moments to right now—here is to every new chapter and smile waiting ahead!"}}, "reasons": {"title": "Why Everyone Loves You 💖", "subtitle": "Tap each card to flip it over", "items": [{"num": "01", "front": "Pure Heart", "back": "You show up wholeheartedly and make people feel genuinely valued."}, {"num": "02", "front": "Bright Laugh", "back": "Your laugh changes the mood of any room in seconds."}, {"num": "03", "front": "Bold Spirit", "back": "You chase what you want with courage and heart."}, {"num": "04", "front": "True Loyalty", "back": "Having you in my corner is a gift I never take for granted."}]}, "notes": {"title": "Special Secret Notes 💌", "subtitle": "Two notes saved just for you—tap to open!", "closeText": "Close Note ✨", "items": [{"label": "Open When You Need Confidence", "tag": "CONFIDENCE NOTE 🔥", "title": "You Are Unstoppable", "message": "Whenever doubt shows up, remember every challenge you've already crushed. You are brilliant, kind, and capable of achieving anything!"}, {"label": "Open At Midnight Tonight", "tag": "MIDNIGHT WISH ✨", "title": "My Biggest Wish For You", "message": "May this year bring you peace, unexpected blessings, belly laughs, and people who celebrate you every single day. Happy Birthday!"}]}, "envelope": {"sectionTitle": "A Special Letter For You", "frontLabel": "PRIVATE KEEPSAKE FOR SAKSHI", "sealPrompt": "Tap the wax seal to break it", "crest": "ROYAL EDITION • PERSONAL KEEPSAKE", "greeting": "Dearest Sakshi,", "paragraphs": ["Happy Birthday! Today celebrates the day you arrived and made life warmer, funnier, and infinitely brighter.", "Seeing your journey from your earliest childhood snapshots to the remarkable person you are today is truly inspiring. Thank you for every laugh, late-night talk, and unforgettable memory.", "May this new chapter bring you boundless joy, radiant health, and every single dream you've wished upon the stars."], "signOff": "With all my love & endless celebration,", "signature": "Your Best Friend"}, "queenFinale": {"kicker": "GRAND FINALE • FOREVER ICON ✨", "title": "Happy Birthday Queen 👑", "message": "May your crown never tilt, your smile never fade, and every chapter ahead shine even brighter than the last!"}};

  const THEMES = {
    lunarRose: {
      name: 'Lunar Rose',
      moonColor: 0xffe4ec,
      glowColor: 0xff4d88,
      vars: {
        '--bg': '#0c0614', '--accent': '#ff4d88', '--accent-2': '#fda4af',
        '--gold': '#ffe4b5', '--panel-bg': 'rgba(22, 10, 34, 0.92)',
        '--env-body': '#240b1d', '--env-flap': '#36122c', '--env-metal': '#fda4af'
      }
    },
    cosmicBlue: {
      name: 'Cosmic Blue',
      moonColor: 0xe6f4ff,
      glowColor: 0x38bdf8,
      vars: {
        '--bg': '#020612', '--accent': '#38bdf8', '--accent-2': '#bae6fd',
        '--gold': '#fde68a', '--panel-bg': 'rgba(6, 15, 36, 0.92)',
        '--env-body': '#0d1629', '--env-flap': '#13203b', '--env-metal': '#bae6fd'
      }
    },
    nebulaViolet: {
      name: 'Nebula Violet',
      moonColor: 0xf3e8ff,
      glowColor: 0xc084fc,
      vars: {
        '--bg': '#0c0519', '--accent': '#c084fc', '--accent-2': '#e9d5ff',
        '--gold': '#fde68a', '--panel-bg': 'rgba(24, 10, 44, 0.92)',
        '--env-body': '#1d0d33', '--env-flap': '#2c154d', '--env-metal': '#e9d5ff'
      }
    },
    auroraEmerald: {
      name: 'Aurora Mint',
      moonColor: 0xd1fae5,
      glowColor: 0x34d399,
      vars: {
        '--bg': '#03120e', '--accent': '#34d399', '--accent-2': '#a7f3d0',
        '--gold': '#fef08a', '--panel-bg': 'rgba(6, 28, 22, 0.92)',
        '--env-body': '#07221a', '--env-flap': '#0c3629', '--env-metal': '#a7f3d0'
      }
    }
  };

  let CFG = FALLBACK_CONFIG;
  let fireworksEnabled = true;
  let curtainOpened = false;
  let vaultUnlocked = false;
  let activeThemeKey = 'cosmicBlue';

  let moonMatRef = null;
  let moonHaloMatRef = null;
  let launchFireworkBurst = () => {};

  const $ = (id) => document.getElementById(id);

  async function loadConfig() {
    try {
      const res = await fetch('config.json', { cache: 'no-store' });
      if (res.ok) CFG = await res.json();
    } catch (_) {
      CFG = FALLBACK_CONFIG;
    }
  }

  function applyTheme(key) {
    activeThemeKey = THEMES[key] ? key : 'cosmicBlue';
    const theme = THEMES[activeThemeKey];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    const label = $('theme-name');
    if (label) label.textContent = theme.name;
    document.querySelectorAll('.theme-dot').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.theme === activeThemeKey);
    });
    if (moonMatRef && window.THREE) moonMatRef.color.setHex(theme.moonColor);
    if (moonHaloMatRef && window.THREE) moonHaloMatRef.color.setHex(theme.glowColor);
  }

  function initCursorTrail() {
    const canvas = $('gold-cursor-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pts = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    window.addEventListener('pointermove', (e) => {
      pts.push({ x: e.clientX, y: e.clientY, life: 1, r: Math.random() * 2.6 + 1.1 });
      if (pts.length > 42) pts.shift();
    });

    (function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.life -= 0.038;
        if (p.life <= 0) { pts.splice(i, 1); continue; }
        ctx.globalAlpha = p.life * 0.9;
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    })();
  }

  function initFireworks() {
    const fw = $('fireworks-canvas');
    if (!fw) return;
    const fctx = fw.getContext('2d');
    let sparks = [];

    const resize = () => { fw.width = window.innerWidth; fw.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();

    function spawnBurst(x, y) {
      if (!fireworksEnabled) return;
      const palette = ['#38bdf8', '#fde68a', '#ff4d88', '#c084fc', '#34d399', '#ffffff'];
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 42; i++) {
        const ang = (Math.PI * 2 * i) / 42 + Math.random() * 0.14;
        const spd = Math.random() * 4.5 + 1.4;
        sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color });
      }
    }

    launchFireworkBurst = (count = 4) => {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          spawnBurst(fw.width * (0.16 + Math.random() * 0.68), fw.height * (0.14 + Math.random() * 0.36));
        }, i * 260);
      }
    };

    setInterval(() => {
      if (fireworksEnabled && vaultUnlocked) {
        spawnBurst(fw.width * (0.15 + Math.random() * 0.7), fw.height * (0.15 + Math.random() * 0.35));
      }
    }, 3200);

    (function animate() {
      fctx.clearRect(0, 0, fw.width, fw.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.042;
        p.life -= 0.015;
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

  function initRoamingEmojis() {
    const layer = $('glow-emojis-layer');
    if (!layer) return;
    const icons = ['✨', '👑', '🎂', '💖', '🌙', '🎉', '⭐', '🦋'];
    const nodes = icons.map((emoji) => {
      const el = document.createElement('div');
      el.className = 'glowing-roaming-emoji';
      el.textContent = emoji;
      layer.appendChild(el);
      return {
        el,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.55,
        phase: Math.random() * Math.PI * 2
      };
    });

    (function tick() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.phase += 0.02;
        if (n.x < -60) n.x = w + 40;
        if (n.x > w + 60) n.x = -40;
        if (n.y < -60) n.y = h + 40;
        if (n.y > h + 60) n.y = -40;
        const scale = 0.92 + Math.sin(n.phase) * 0.1;
        n.el.style.transform = `translate3d(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
      requestAnimationFrame(tick);
    })();
  }

  function initCurtains3D() {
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

    let opening = false;
    let progress = 0;

    if (window.THREE) {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 12);

      const resize = () => {
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', resize);
      resize();

      scene.add(new THREE.AmbientLight(0xfff0dd, 0.55));
      const spot1 = new THREE.PointLight(0xffd27d, 2.2, 40);
      spot1.position.set(0, 4, 10);
      scene.add(spot1);
      const spot2 = new THREE.DirectionalLight(0xffffff, 0.8);
      spot2.position.set(-6, 5, 8);
      scene.add(spot2);

      function makeCurtainMesh(side) {
        const geom = new THREE.PlaneGeometry(11, 16, 44, 24);
        const pos = geom.attributes.position;
        const baseZ = new Float32Array(pos.count);
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = Math.sin(x * 2.3) * 0.42;
          pos.setZ(i, z);
          baseZ[i] = z;
        }
        geom.computeVertexNormals();
        const mat = new THREE.MeshStandardMaterial({
          color: 0x7c1034,
          roughness: 0.72,
          metalness: 0.12,
          side: THREE.DoubleSide
        });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.x = side * 5.45;
        mesh.userData = { baseZ, side };
        return mesh;
      }

      const leftCurtain = makeCurtainMesh(-1);
      const rightCurtain = makeCurtainMesh(1);
      scene.add(leftCurtain, rightCurtain);

      let t = 0;
      (function animateCurtains() {
        if (curtainOpened && progress >= 1) return;
        t += 0.025;
        if (opening && progress < 1) {
          progress = Math.min(1, progress + 0.02);
        }
        const ease = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        [leftCurtain, rightCurtain].forEach((mesh) => {
          const side = mesh.userData.side;
          mesh.position.x = side * (5.45 + ease * 11.5);
          mesh.scale.x = Math.max(0.28, 1 - ease * 0.55);
          const pos = mesh.geometry.attributes.position;
          const baseZ = mesh.userData.baseZ;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            pos.setZ(i, baseZ[i] + Math.sin(t + x * 1.4 + y * 0.35) * 0.14);
          }
          pos.needsUpdate = true;
        });

        renderer.render(scene, camera);
        requestAnimationFrame(animateCurtains);
      })();
    }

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

    function triggerOpenCurtains() {
      if (curtainOpened || opening) return;
      if (!isUnlocked) {
        if (crest) {
          crest.classList.remove('shake');
          void crest.offsetWidth;
          crest.classList.add('shake');
        }
        return;
      }
      clearInterval(cdTimer);
      opening = true;
      stage.classList.add('is-opening');
      if (glow) glow.classList.add('active');

      setTimeout(() => {
        curtainOpened = true;
        stage.classList.add('opened');
        if (glow) glow.classList.remove('active');
        launchFireworkBurst(4);
      }, 1050);

      setTimeout(() => {
        stage.classList.add('hidden');
      }, 2150);
    }

    stage.addEventListener('click', triggerOpenCurtains);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerOpenCurtains();
      }
    });
  }

  function createMoonTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#f8fafc');
    grad.addColorStop(0.5, '#dbeafe');
    grad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 65; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 256;
      const r = Math.random() * 18 + 3;
      ctx.fillStyle = `rgba(100, 116, 139, ${Math.random() * 0.25 + 0.08})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  function initSpace3D() {
    const canvas = $('space-canvas');
    if (!canvas || !window.THREE) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 300);
    camera.position.set(0, 0, 18);

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const sunLight = new THREE.DirectionalLight(0xfff6e5, 1.35);
    sunLight.position.set(12, 10, 14);
    scene.add(sunLight);

    const starCount = 1400;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 160;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 140;
      starPositions[i * 3 + 2] = -Math.random() * 110 - 10;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.9 });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const theme = THEMES[activeThemeKey] || THEMES.cosmicBlue;
    const moonGroup = new THREE.Group();
    moonGroup.position.set(7.5, 4.8, -14);
    scene.add(moonGroup);

    moonMatRef = new THREE.MeshStandardMaterial({
      map: createMoonTexture(),
      color: theme.moonColor,
      roughness: 0.78,
      metalness: 0.05,
      emissive: 0x1e293b,
      emissiveIntensity: 0.35
    });
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(3.4, 48, 48), moonMatRef);
    moonGroup.add(moonMesh);

    moonHaloMatRef = new THREE.MeshBasicMaterial({
      color: theme.glowColor,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide
    });
    moonGroup.add(new THREE.Mesh(new THREE.SphereGeometry(4.35, 32, 32), moonHaloMatRef));

    const loader = new THREE.TextureLoader();
    const photoItems = (CFG.photos && CFG.photos.items) || [];
    const photoZonesWrap = $('photo-zones');
    const captionsLayer = $('photo-captions-layer');
    photoZonesWrap.innerHTML = '';
    captionsLayer.innerHTML = '';

    const photoMeshes = [];
    const captionEls = [];

    photoItems.forEach((item, idx) => {
      const zone = document.createElement('section');
      zone.className = 'photo-zone';
      zone.dataset.photoIdx = String(idx);
      photoZonesWrap.appendChild(zone);

      const cap = document.createElement('div');
      cap.className = 'photo-float-caption';
      cap.innerHTML = `
        <span class="pf-era">${item.era || ''}</span>
        <h3>${item.caption || ''}</h3>
        <p>${item.story || ''}</p>
        <span class="pf-tap-hint">Tap to view full photo ✨</span>
      `;
      cap.addEventListener('click', () => {
        openModal(`
          <span class="kicker">${item.era || ''}</span>
          <h3 class="sec-title" style="font-size:1.7rem;">${item.caption || ''}</h3>
          <div class="modal-photo-box"><img src="${item.image}" alt="${item.caption}" /></div>
          <p style="color:var(--muted);">${item.story || ''}</p>
        `);
      });
      captionsLayer.appendChild(cap);
      captionEls.push(cap);

      const group = new THREE.Group();
      const borderMesh = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 4.2, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.45, roughness: 0.3 })
      );
      group.add(borderMesh);

      const tex = loader.load(item.image);
      const planeMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(5.25, 3.85),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      planeMesh.position.z = 0.08;
      group.add(planeMesh);

      group.visible = false;
      scene.add(group);
      photoMeshes.push(group);
    });

    const cutouts = CFG.cutouts || [];
    const bubblesLayer = $('bubbles-layer');
    bubblesLayer.innerHTML = '';
    const cutoutMeshes = [];
    const bubbleEls = [];

    cutouts.forEach((item, idx) => {
      if (!item.enabled) return;
      const tex = loader.load(item.image);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), mat);
      const rp = item.ringPos || { x: (idx - 1) * 8, y: 0, z: -18, rot: 0 };
      mesh.position.set(rp.x * 0.45, rp.y * 0.35, -14);
      mesh.rotation.z = rp.rot || 0;
      mesh.visible = false;
      scene.add(mesh);
      cutoutMeshes.push({ mesh, idx });

      const bub = document.createElement('div');
      bub.className = 'cutout-bubble hidden';
      bub.textContent = item.message || '';
      bubblesLayer.appendChild(bub);
      bubbleEls.push(bub);
    });

    let dragX = 0, dragY = 0, isDragging = false, lastX = 0, lastY = 0;
    canvas.addEventListener('pointerdown', (e) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      dragX = Math.max(-2.5, Math.min(2.5, dragX + (e.clientX - lastX) * 0.008));
      dragY = Math.max(-1.8, Math.min(1.8, dragY - (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    const projVec = new THREE.Vector3();
    let t = 0;

    (function animateSpace() {
      t += 0.01;
      starField.rotation.y = t * 0.03;
      moonMesh.rotation.y = t * 0.12;
      moonGroup.position.y = 4.8 + Math.sin(t * 0.8) * 0.35;

      camera.position.x += (dragX - camera.position.x) * 0.05;
      camera.position.y += (dragY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -8);

      if (vaultUnlocked) {
        const vh = window.innerHeight;
        const zones = photoZonesWrap.querySelectorAll('.photo-zone');
        zones.forEach((zone, idx) => {
          const rect = zone.getBoundingClientRect();
          const centerDist = (rect.top + rect.height * 0.5) - vh * 0.5;
          const active = Math.abs(centerDist) < vh * 0.52;
          const mesh = photoMeshes[idx];
          const cap = captionEls[idx];
          if (active) {
            const norm = centerDist / (vh * 0.52);
            mesh.visible = true;
            mesh.position.set(Math.sin(t + idx) * 0.25, -norm * 5.2, 4.5 - Math.abs(norm) * 5.0);
            mesh.rotation.y = Math.sin(t * 0.9 + idx) * 0.14;
            mesh.rotation.x = norm * 0.18;
            cap.classList.add('visible');
            cap.style.top = `${Math.min(vh - 150, Math.max(vh * 0.62, vh * 0.68))}px`;
          } else {
            mesh.visible = false;
            cap.classList.remove('visible');
          }
        });

        const cZones = document.querySelectorAll('.cutout-zone');
        cutoutMeshes.forEach((entry, i) => {
          const zone = cZones[entry.idx];
          const bub = bubbleEls[i];
          if (!zone) return;
          const rect = zone.getBoundingClientRect();
          const visible = rect.top < vh * 0.85 && rect.bottom > vh * 0.15;
          entry.mesh.visible = visible;
          if (visible) {
            entry.mesh.position.x = Math.sin(t * 1.1 + i) * 1.2;
            entry.mesh.position.y = Math.cos(t * 1.3 + i) * 0.5;
            entry.mesh.position.z = 5.5;
            projVec.copy(entry.mesh.position).project(camera);
            const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
            const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight - 95;
            bub.classList.remove('hidden');
            bub.style.left = `${sx}px`;
            bub.style.top = `${sy}px`;
          } else {
            bub.classList.add('hidden');
          }
        });
      }

      renderer.render(scene, camera);
      requestAnimationFrame(animateSpace);
    })();
  }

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
        vaultUnlocked = true;
        $('loading-screen').classList.add('hidden');
        $('vault-overlay').classList.add('hidden');
        $('hud-layer').classList.remove('hidden');
        document.querySelectorAll('.intro-seq-item').forEach((el, idx) => {
          setTimeout(() => el.classList.add('is-revealed'), idx * 320);
        });
        launchFireworkBurst(5);
        tryAutoPlayMusic();
      }, 900);
    });
  }

  function initCake3D() {
    const canvas = $('cake-3d-canvas');
    if (!canvas) return;
    const cakeCfg = CFG.cake || {};
    $('cake-title').textContent = cakeCfg.title || 'Make a Birthday Wish 🎂';
    $('cake-sub').textContent = cakeCfg.subtitle || 'Blow into your microphone or tap each glowing candle.';
    $('w-title').textContent = cakeCfg.wishTitle || 'Your Wish Has Been Sent to the Stars. ✨';

    const candleCount = 5;
    let litStates = Array(candleCount).fill(true);
    let syncFlames = () => {};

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

      scene.add(new THREE.AmbientLight(0xffffff, 0.78));
      const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.25);
      keyLight.position.set(4, 8, 5);
      scene.add(keyLight);

      const cakeGroup = new THREE.Group();
      scene.add(cakeGroup);

      const plate = new THREE.Mesh(
        new THREE.CylinderGeometry(2.3, 2.0, 0.18, 40),
        new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.5, roughness: 0.25 })
      );
      plate.position.y = -0.1;
      cakeGroup.add(plate);

      const tier1 = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.8, 1.1, 40),
        new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.45 })
      );
      tier1.position.y = 0.55;
      cakeGroup.add(tier1);

      const tier2 = new THREE.Mesh(
        new THREE.CylinderGeometry(1.22, 1.26, 0.85, 40),
        new THREE.MeshStandardMaterial({ color: 0xfbcfe8, roughness: 0.35 })
      );
      tier2.position.y = 1.52;
      cakeGroup.add(tier2);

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

      syncFlames = () => { flames.forEach((f, idx) => { f.visible = litStates[idx]; }); };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets);
        const idx = hits.length ? hits[0].object.userData.candleIdx : litStates.findIndex(Boolean);
        if (idx !== -1 && litStates[idx]) {
          litStates[idx] = false;
          syncFlames();
          checkAllOut();
        }
      });

      let clock = 0;
      (function renderCake() {
        clock += 0.015;
        cakeGroup.rotation.y = Math.sin(clock * 0.6) * 0.35;
        flames.forEach((f, idx) => {
          if (f.visible) f.scale.set(1, 0.92 + Math.sin(clock * 12 + idx) * 0.14, 1);
        });
        renderer.render(scene, camera);
        requestAnimationFrame(renderCake);
      })();
    }

    $('tap-candles-hint-btn').addEventListener('click', () => {
      const next = litStates.findIndex(Boolean);
      if (next !== -1) { litStates[next] = false; syncFlames(); checkAllOut(); }
    });

    $('relight-candles-btn').addEventListener('click', () => {
      litStates = litStates.map(() => true);
      syncFlames();
      $('wish-box').classList.remove('is-visible');
      $('wish-box').classList.add('hidden');
      $('cake-blow-status').textContent = 'Candles relit — make another wish! 🕯️';
    });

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
            litStates = litStates.map(() => false);
            syncFlames();
            checkAllOut();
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

  function populateContent() {
    const meta = CFG.meta || {};
    if (meta.pageTitle) document.title = meta.pageTitle;

    const intro = (CFG.hero && CFG.hero.intro) || {};
    $('intro-line-1').textContent = intro.line1 || "Today isn't just another day...";
    $('intro-line-2').textContent = intro.line2 || 'Today is YOUR day.';
    $('intro-badge').textContent = intro.badge || 'A GOLDEN MILESTONE';
    $('intro-grand-title').textContent = intro.headline || 'HAPPY BIRTHDAY!';
    $('intro-recipient-name').textContent = meta.recipientName || 'Sakshi';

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

    const photos = CFG.photos || {};
    $('p-title').textContent = photos.title || 'From Small Age to Till Now 📸';
    $('p-sub').textContent = photos.subtitle || '';
    if (photos.nextCard) {
      $('prom-title').textContent = photos.nextCard.title || '';
      $('prom-text').textContent = photos.nextCard.text || '';
    }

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
    document.querySelectorAll('.flip-card').forEach((c) => c.addEventListener('click', () => c.classList.toggle('flipped')));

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

  function tryAutoPlayMusic() {
    const audio = $('bg-audio');
    if (!audio || !audio.src) return;
    audio.play().then(() => {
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
        audio.play().then(() => { $('dock-play').textContent = m.pauseLabel || 'Pause'; }).catch(() => {});
      } else {
        audio.pause();
        $('dock-play').textContent = m.playLabel || 'Play';
      }
    });

    $('dock-print').addEventListener('click', () => window.print());
    $('modal-close').addEventListener('click', () => $('modal').classList.add('hidden'));
    $('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') $('modal').classList.add('hidden'); });

    document.querySelectorAll('.theme-dot').forEach((dot) => {
      dot.addEventListener('click', () => applyTheme(dot.dataset.theme));
    });

    $('fw-toggle-btn').addEventListener('click', (e) => {
      fireworksEnabled = !fireworksEnabled;
      e.currentTarget.classList.toggle('active', fireworksEnabled);
      e.currentTarget.setAttribute('aria-pressed', String(fireworksEnabled));
    });
  }

  async function boot() {
    await loadConfig();
    applyTheme((CFG.meta && CFG.meta.defaultTheme) || 'cosmicBlue');
    initCursorTrail();
    initFireworks();
    initRoamingEmojis();
    populateContent();
    initControls();
    initSpace3D();
    initCurtains3D();
    initVault();
    initCake3D();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
