// =========================================================================
    // 4 COSMIC & LUXURY THEMES
    // =========================================================================
    const THEMES = {
      lunarRose: {
        label: "Lunar Rose",
        bg: "#03040a", accent: "#ff4d88", accent2: "#e2c9a6", gold: "#ffe4b5",
        panel: "rgba(10, 12, 24, 0.92)", sceneBg: 0x03040a, moonTint: 0xfff8eb,
        envBody: "#18111a", envFlap: "#221625", envMetal: "#e2c9a6", envMetalSoft: "rgba(226, 201, 166, 0.34)",
        envSealBg: "radial-gradient(circle at 32% 28%, #fff8eb 0%, #ffe4b5 26%, #ff4d88 72%, #9d174d 100%)",
        envSealText: "#2a0816",
        letterPaperBg: "linear-gradient(180deg, #fffdfb 0%, #fff4f7 100%)",
        letterInk: "#241921", letterInkSoft: "#6e4558", letterAccent: "#b5175c",
        letterRule: "rgba(226, 201, 166, 0.45)"
      },
      cosmicBlue: {
        label: "Cosmic Blue",
        bg: "#020612", accent: "#38bdf8", accent2: "#bae6fd", gold: "#fde68a",
        panel: "rgba(6, 15, 36, 0.92)", sceneBg: 0x020612, moonTint: 0xf0f7ff,
        envBody: "#0d1629", envFlap: "#13203b", envMetal: "#bae6fd", envMetalSoft: "rgba(186, 230, 253, 0.34)",
        envSealBg: "radial-gradient(circle at 32% 28%, #ffffff 0%, #bae6fd 30%, #0284c7 74%, #0c4a6e 100%)",
        envSealText: "#06192e",
        letterPaperBg: "linear-gradient(180deg, #fcfdff 0%, #eef7ff 100%)",
        letterInk: "#132136", letterInkSoft: "#466385", letterAccent: "#0369a1",
        letterRule: "rgba(186, 230, 253, 0.5)"
      },
      nebulaViolet: {
        label: "Nebula Gold",
        bg: "#070312", accent: "#c084fc", accent2: "#f5d0fe", gold: "#fde047",
        panel: "rgba(18, 8, 36, 0.92)", sceneBg: 0x070312, moonTint: 0xfff5e4,
        envBody: "#160e26", envFlap: "#211538", envMetal: "#f5d0fe", envMetalSoft: "rgba(245, 208, 254, 0.34)",
        envSealBg: "radial-gradient(circle at 32% 28%, #fffbeb 0%, #fde047 28%, #9333ea 74%, #581c87 100%)",
        envSealText: "#230b38",
        letterPaperBg: "linear-gradient(180deg, #fefcff 0%, #f7f0ff 100%)",
        letterInk: "#231733", letterInkSoft: "#624880", letterAccent: "#7e22ce",
        letterRule: "rgba(245, 208, 254, 0.5)"
      },
      auroraEmerald: {
        label: "Aurora Mint",
        bg: "#020b09", accent: "#34d399", accent2: "#a7f3d0", gold: "#f3d184",
        panel: "rgba(5, 24, 19, 0.92)", sceneBg: 0x020b09, moonTint: 0xf4fff9,
        envBody: "#0d1f1b", envFlap: "#132d27", envMetal: "#a7f3d0", envMetalSoft: "rgba(167, 243, 208, 0.34)",
        envSealBg: "radial-gradient(circle at 32% 28%, #fffbeb 0%, #f3d184 28%, #059669 74%, #064e3b 100%)",
        envSealText: "#05241b",
        letterPaperBg: "linear-gradient(180deg, #fcfffd 0%, #edfaf4 100%)",
        letterInk: "#132922", letterInkSoft: "#446e61", letterAccent: "#047857",
        letterRule: "rgba(167, 243, 208, 0.5)"
      }
    };

    // =========================================================================
    // SINGLE UNIFIED CONFIG OBJECT
    // =========================================================================
    const CFG = {
      meta: {
        pageTitle: "Happy Birthday Queen ✨👑",
        recipientName: "Elena",
        waxSealMonogram: "♛"
      },
      curtain: {
        badge: "BIRTHDAY COUNTDOWN",
        title: "Happy Birthday Countdown 👑",
        subtitle: "A special birthday surprise is waiting behind the curtains",
        nextBirthdayMonth: 8,
        nextBirthdayDay: 15,
        ctaText: "✨ Tap To Open Curtains ✨"
      },
      vault: {
        kicker: "BIRTHDAY ACCESS",
        title: "Secret Passcode",
        subtitle: "Enter our passcode to unlock your birthday surprise.",
        passcodes: ["BESTIE", "1234", "2026"],
        placeholder: "Passcode...",
        button: "Unlock Celebration ✨",
        hintBtn: "Need a hint?",
        hint: "Hint: Try BESTIE, 1234, or 2026",
        wrong: "Wrong passcode — try BESTIE or 1234!",
        loadingKicker: "UNLOCKING COSMOS",
        loadingText: "Preparing your birthday sky..."
      },
      music: {
        enabled: true,
        title: "Birthday Celebration Vibe",
        artist: "Made Just For You",
        file: "assets/music/song.wav",
        fallbackSynth: true,
        playLabel: "Play",
        pauseLabel: "Pause"
      },
      cutouts: [
        {
          enabled: true,
          image: "assets/cutouts/c1.png",
          emoji: "👑",
          entranceAnim: "comet-tail",
          message: "Birthday Queen Arrived! 👑",
          ringPos: { x: -13.0, y: 8.5, z: -26, rot: 0.14 }
        },
        {
          enabled: true,
          image: "assets/cutouts/c2.png",
          emoji: "🥳",
          entranceAnim: "crown-drop",
          message: "Pure Sunshine Energy ☀️",
          ringPos: { x: 0.0, y: -9.5, z: -26, rot: -0.06 }
        },
        {
          enabled: true,
          image: "assets/cutouts/c3.png",
          emoji: "💖",
          entranceAnim: "ribbon-twist",
          message: "Bestie For Life 💖",
          ringPos: { x: 13.0, y: 8.5, z: -26, rot: -0.14 }
        }
      ],
      hero: {
        kicker: "CELEBRATING YOU",
        subtitle: "Make your birthday wish, explore your memories from small age to till now, and celebrate your special day!",
        intro: {
          line1: "Today isn't just another day...",
          line2: "Today is YOUR day.",
          badge: "A GOLDEN MILESTONE",
          headline: "HAPPY BIRTHDAY!"
        }
      },
      counter: {
        enabled: true,
        title: "Seconds You've Made The World Brighter",
        subtitle: "Every single moment since you arrived",
        birthDateISO: "2004-08-15T00:00:00",
        labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" }
      },
      cake: {
        title: "Make a Birthday Wish 🎂",
        subtitle: "Blow into your microphone or tap each glowing candle individually to extinguish it.",
        wishTitle: "Your Wish Has Been Sent to the Stars. ✨"
      },
      photos: {
        title: "From Small Age to Till Now 📸",
        subtitle: "Scroll through your favorite memories from small age to till now.",
        items: [
          {
            image: "assets/photos/p1.jpg",
            isPng: false,
            era: "01 • TINY KID",
            color: "#ff4d88",
            emoji: "🍼",
            caption: "Where The Cuteness Started",
            story: "Tiny cheeks and big curiosity from day one."
          },
          {
            image: "assets/photos/p2.jpg",
            isPng: false,
            era: "02 • CHILDHOOD",
            color: "#ffe4b5",
            emoji: "🧸",
            caption: "Pure Mischief & Smiles",
            story: "Endless energy and the brightest smile in every room."
          },
          {
            image: "assets/photos/p3.jpg",
            isPng: false,
            era: "03 • SCHOOL DAYS",
            color: "#38bdf8",
            emoji: "🎒",
            caption: "Growing Up Fast",
            story: "Backpacks, big dreams, and becoming everyone's favorite."
          },
          {
            image: "assets/photos/p4.jpg",
            isPng: false,
            era: "04 • TEEN YEARS",
            color: "#c084fc",
            emoji: "🎧",
            caption: "Finding Your Spark",
            story: "Inside jokes, playlists, and unforgettable chapters."
          },
          {
            image: "assets/photos/p5.jpg",
            isPng: false,
            era: "05 • GLOW-UP",
            color: "#ff758f",
            emoji: "✨",
            caption: "Effortless Confidence",
            story: "Stepping into every room with grace and joy."
          },
          {
            image: "assets/photos/p6.jpg",
            isPng: false,
            era: "06 • TILL NOW",
            color: "#ff4d88",
            emoji: "👑",
            caption: "Today's Birthday Star",
            story: "Look how far you've come—and the best is still ahead!"
          }
        ],
        nextCard: {
          enabled: true,
          title: "And Here's To What's Next ✨",
          text: "From your earliest childhood moments to right now—here is to every new chapter and smile waiting ahead!"
        }
      },
      reasons: {
        title: "Why Everyone Loves You 💖",
        subtitle: "Tap each card to flip it over",
        items: [
          { num: "01", front: "Pure Heart", back: "You show up wholeheartedly and make people feel genuinely valued." },
          { num: "02", front: "Bright Laugh", back: "Your laugh changes the mood of any room in seconds." },
          { num: "03", front: "Bold Spirit", back: "You chase what you want with courage and heart." },
          { num: "04", front: "True Loyalty", back: "Having you in my corner is a gift I never take for granted." }
        ]
      },
      notes: {
        title: "Special Secret Notes 💌",
        subtitle: "Two notes saved just for you—tap to open!",
        closeText: "Close Note ✨",
        items: [
          {
            label: "Open When You Need Confidence",
            tag: "CONFIDENCE NOTE 🔥",
            title: "You Are Unstoppable",
            message: "Whenever doubt shows up, remember every challenge you've already crushed. You are brilliant, kind, and capable of achieving anything!"
          },
          {
            label: "Open At Midnight Tonight",
            tag: "MIDNIGHT WISH ✨",
            title: "My Biggest Wish For You",
            message: "May this year bring you peace, unexpected blessings, belly laughs, and people who celebrate you every single day. Happy Birthday!"
          }
        ]
      },
      envelope: {
        sectionTitle: "A Special Letter For You",
        frontLabel: "PRIVATE KEEPSAKE FOR ELENA",
        sealPrompt: "Tap the wax seal to break it",
        crest: "ROYAL EDITION • PERSONAL KEEPSAKE",
        greeting: "Dearest Elena,",
        paragraphs: [
          "Happy Birthday! Today celebrates the day you arrived and made life warmer, funnier, and infinitely brighter.",
          "Seeing your journey from your earliest childhood snapshots to the remarkable person you are today is truly inspiring. Thank you for every laugh, late-night talk, and unforgettable memory.",
          "May this new chapter bring you boundless joy, radiant health, and every single dream you've wished upon the stars."
        ],
        signOff: "With all my love & endless celebration,",
        signature: "Your Best Friend"
      },
      queenFinale: {
        kicker: "GRAND FINALE • FOREVER ICON ✨",
        title: "Happy Birthday Queen 👑",
        message: "May your crown never tilt, your smile never fade, and every chapter ahead shine even brighter than the last!"
      }
    };

    let isPlaying = false, synthTimer = null, audioCtx = null;

    // Three.js Space & Moon Globals
    let scene, camera, renderer, raycaster, pointerVec;
    let realMoonMesh, moonMaterial, moonHaloSprite;
    let deepStarLayers = [];
    let shootingStars = [];
    let photoMeshes = [];
    let cutoutMeshes = [];
    let clickable3D = [];
    let roamingGlowEmojis = [];
    let camOrbit = { dragging: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0 };
    let isInFinale = false;
    let candlesLit = true;
    let realisticCake3D = null;
    let curtainThemeUpdater = null;
    let activeThemeKey = "lunarRose";

    // =========================================================================
    // PHOTOREALISTIC BACKGROUND FIREWORKS FESTIVAL (HEART, SMILEY & AERIAL SHELLS)
    // =========================================================================
    const FireworksFestival = (() => {
      const cvs = document.getElementById("fireworks-canvas");
      const ctx = cvs ? cvs.getContext("2d") : null;
      const SHELL_TYPES = ["brocade", "dual", "willow", "multiring", "heart", "smiley"];
      const PALETTES = {
        gold: ["#fff8dc", "#ffd97d", "#f4b942", "#d49b27"],
        dual: ["#ff3b6b", "#ff85a1", "#38bdf8", "#93c5fd"],
        willow: ["#fffbeb", "#fde68a", "#f59e0b", "#b45309"],
        multiring: ["#c084fc", "#f472b6", "#38bdf8", "#fde047"],
        heart: ["#ff2a7a", "#ff75a0", "#ffc2d4", "#ffe5ec"],
        smiley: ["#fff7ae", "#ffd60a", "#fca311", "#ffffff"]
      };

      let enabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let finaleMode = false;
      let shells = [];
      let sparks = [];
      let flashes = [];
      let lastTime = performance.now();
      let salvoTimer = null;

      function resize() {
        if (!cvs) return;
        cvs.width = window.innerWidth;
        cvs.height = window.innerHeight;
      }

      function getDeviceScale() {
        const w = window.innerWidth;
        if (w < 640) return 0.92;
        if (w < 1024) return 1.15;
        return 1.35;
      }

      function launchShell(forcedType) {
        if (!enabled || !cvs) return;
        const w = cvs.width || window.innerWidth;
        const h = cvs.height || window.innerHeight;
        const startX = w * (0.14 + Math.random() * 0.72);
        const targetX = startX + (Math.random() - 0.5) * (w * 0.18);
        const targetY = h * (0.14 + Math.random() * 0.34);
        const flightTime = 0.85 + Math.random() * 0.35;
        const gravity = 280;
        const vx = (targetX - startX) / flightTime;
        const vy = (targetY - h) / flightTime - 0.5 * gravity * flightTime;
        const type = forcedType || SHELL_TYPES[Math.floor(Math.random() * SHELL_TYPES.length)];
        shells.push({
          x: startX,
          y: h + 6,
          vx,
          vy,
          gravity,
          age: 0,
          flightTime,
          type,
          trail: []
        });
      }

      function detonateShell(shell) {
        const sc = getDeviceScale();
        const pal = PALETTES[shell.type] || PALETTES.gold;
        flashes.push({ x: shell.x, y: shell.y, radius: 135 * sc, alpha: 0.42, color: pal[1] });

        if (shell.type === "heart") {
          const count = 90;
          for (let i = 0; i < count; i++) {
            const t = (i / count) * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            const speedScale = 12 * sc;
            sparks.push({
              x: shell.x,
              y: shell.y,
              vx: hx * speedScale,
              vy: hy * speedScale,
              drag: 0.96,
              gravity: 15,
              color: pal[i % pal.length],
              size: 2.5 * sc,
              life: 0,
              maxLife: 1.55 + Math.random() * 0.25,
              trail: []
            });
          }
          return;
        }

        if (shell.type === "smiley") {
          const count = 90;
          for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            sparks.push({
              x: shell.x,
              y: shell.y,
              vx: Math.cos(angle) * 180 * sc,
              vy: Math.sin(angle) * 180 * sc,
              drag: 0.955,
              gravity: 14,
              color: pal[i % pal.length],
              size: 2.4 * sc,
              life: 0,
              maxLife: 1.6,
              trail: []
            });
          }
          [
            { ox: -62 * sc, oy: -48 * sc },
            { ox: 62 * sc, oy: -48 * sc }
          ].forEach((eye) => {
            for (let k = 0; k < 14; k++) {
              const a = (k / 14) * Math.PI * 2;
              sparks.push({
                x: shell.x,
                y: shell.y,
                vx: eye.ox + Math.cos(a) * 16 * sc,
                vy: eye.oy + Math.sin(a) * 16 * sc,
                drag: 0.955,
                gravity: 14,
                color: "#ffffff",
                size: 2.2 * sc,
                life: 0,
                maxLife: 1.6,
                trail: []
              });
            }
          });
          for (let s = 0; s < 28; s++) {
            const a = Math.PI * 0.2 + (s / 27) * (Math.PI * 0.6);
            sparks.push({
              x: shell.x,
              y: shell.y,
              vx: Math.cos(a) * 105 * sc,
              vy: Math.sin(a) * 95 * sc + 16 * sc,
              drag: 0.955,
              gravity: 14,
              color: "#ffd60a",
              size: 2.4 * sc,
              life: 0,
              maxLife: 1.6,
              trail: []
            });
          }
          return;
        }

        const count = window.innerWidth < 640 ? 78 : 118;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08;
          const ringFactor = shell.type === "multiring" ? (i % 2 === 0 ? 1 : 0.58) : (0.45 + Math.random() * 0.65);
          const speed = (220 * sc) * ringFactor;
          sparks.push({
            x: shell.x,
            y: shell.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            drag: shell.type === "willow" ? 0.968 : 0.955,
            gravity: shell.type === "willow" ? 68 : 54,
            color: pal[i % pal.length],
            size: (shell.type === "brocade" ? 2.5 : 2.1) * sc,
            life: 0,
            maxLife: (shell.type === "willow" ? 1.85 : 1.35) + Math.random() * 0.4,
            trail: []
          });
        }
      }

      function celebrateBurst(n = 2) {
        for (let i = 0; i < n; i++) {
          setTimeout(() => launchShell(), i * 240);
        }
      }

      function scheduleSalvo() {
        if (salvoTimer) clearTimeout(salvoTimer);
        const delay = finaleMode ? (650 + Math.random() * 550) : (1650 + Math.random() * 1450);
        salvoTimer = setTimeout(() => {
          if (enabled && document.visibilityState === "visible") {
            const count = finaleMode ? (2 + Math.floor(Math.random() * 2)) : 1;
            for (let i = 0; i < count; i++) {
              setTimeout(() => launchShell(), i * 220);
            }
          }
          scheduleSalvo();
        }, delay);
      }

      function step(now) {
        requestAnimationFrame(step);
        if (!ctx || !cvs) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        ctx.clearRect(0, 0, cvs.width, cvs.height);
        if (!enabled) return;

        ctx.globalCompositeOperation = "lighter";

        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.alpha -= dt * 1.6;
          if (f.alpha <= 0) {
            flashes.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, f.color);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = shells.length - 1; i >= 0; i--) {
          const s = shells[i];
          s.age += dt;
          s.vy += s.gravity * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 10) s.trail.shift();

          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = "#ffe4b5";
          ctx.lineWidth = 2;
          ctx.beginPath();
          s.trail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();

          if (s.age >= s.flightTime) {
            detonateShell(s);
            shells.splice(i, 1);
          }
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            sparks.splice(i, 1);
            continue;
          }
          const dragPow = Math.pow(p.drag, dt * 60);
          p.vx *= dragPow;
          p.vy = p.vy * dragPow + p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 5) p.trail.shift();

          const alpha = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 1.45));
          ctx.globalAlpha = alpha * 0.55;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * 0.85;
          ctx.beginPath();
          p.trail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();

          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }

      resize();
      window.addEventListener("resize", resize);
      scheduleSalvo();
      requestAnimationFrame(step);

      return {
        setEnabled(val) {
          enabled = Boolean(val);
          if (!enabled && ctx && cvs) ctx.clearRect(0, 0, cvs.width, cvs.height);
        },
        isEnabled() { return enabled; },
        setFinaleMode(val) { finaleMode = Boolean(val); },
        celebrateBurst
      };
    })();

    // =========================================================================
    // DESKTOP GOLDEN SPARKLE CURSOR TRAIL
    // =========================================================================
    function initLuxuryGoldCursor() {
      const cvs = document.getElementById("gold-cursor-canvas");
      if (!cvs || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const ctx = cvs.getContext("2d");
      let particles = [];
      let lastX = null, lastY = null;

      function resize() {
        cvs.width = window.innerWidth;
        cvs.height = window.innerHeight;
      }
      resize();
      window.addEventListener("resize", resize);

      window.addEventListener("pointermove", (e) => {
        if (lastX !== null && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 4) return;
        lastX = e.clientX;
        lastY = e.clientY;
        for (let i = 0; i < 2; i++) {
          particles.push({
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.7,
            vy: -0.25 - Math.random() * 0.65,
            size: 1.5 + Math.random() * 2.1,
            life: 1
          });
        }
      }, { passive: true });

      function loop() {
        requestAnimationFrame(loop);
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.028;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = p.life;
          ctx.fillStyle = "#F5D98B";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    }

    function getResponsive3DMetrics() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / Math.max(1, h);
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const isPortrait = aspect < 0.85;

      const fov = isPortrait ? Math.min(64, Math.max(52, 48 / Math.max(0.68, aspect))) : (isTablet ? 50 : 48);
      const camZ = isMobile ? 16.4 : (isTablet ? 15.0 : 14.0);
      const orbitYawMax = isMobile ? 0.35 : 0.65;
      const orbitPitchMax = isMobile ? 0.25 : 0.42;

      const moonPos = isMobile
        ? { x: 7.8, y: 12.6, z: -60 }
        : (isTablet ? { x: 14.5, y: 11.8, z: -58 } : { x: 19.5, y: 11.2, z: -56 });
      const moonScale = isMobile ? 0.92 : (isTablet ? 1.12 : 1.28);
      const moonHaloBase = isMobile ? 21.0 : (isTablet ? 26.0 : 30.0);

      const photoActiveScale = isMobile ? 0.86 : (isTablet ? 1.02 : 1.12);
      const photoActiveY = isMobile ? 1.95 : (isTablet ? 1.75 : 1.65);
      const photoActiveZ = isMobile ? 4.5 : 5.0;

      const ringSpreadX = isMobile ? 0.44 : (isTablet ? 0.74 : 1.0);
      const ringSpreadY = isMobile ? 0.82 : 1.0;
      const ringScale = isMobile ? 1.08 : (isTablet ? 1.44 : 1.76);

      const cutoutActiveScale = isMobile ? 0.52 : 0.78;
      const cutoutRingScale = isMobile ? 0.62 : (isTablet ? 0.92 : 1.18);

      return {
        w, h, aspect, isMobile, isTablet, isPortrait,
        fov, camZ, orbitYawMax, orbitPitchMax,
        moonPos, moonScale, moonHaloBase,
        photoActiveScale, photoActiveY, photoActiveZ,
        ringSpreadX, ringSpreadY, ringScale,
        cutoutActiveScale, cutoutRingScale
      };
    }

    function applyTheme(key) {
      const th = THEMES[key];
      if (!th) return;
      activeThemeKey = key;
      document.querySelectorAll(".theme-dot").forEach((b) => {
        b.classList.toggle("active", b.dataset.theme === key);
      });
      const labelEl = document.getElementById("theme-name");
      if (labelEl) labelEl.textContent = th.label;

      const r = document.documentElement.style;
      r.setProperty("--bg", th.bg);
      r.setProperty("--accent", th.accent);
      r.setProperty("--accent-2", th.accent2);
      r.setProperty("--gold", th.gold);
      r.setProperty("--panel-bg", th.panel);
      r.setProperty("--env-body", th.envBody);
      r.setProperty("--env-flap", th.envFlap);
      r.setProperty("--env-metal", th.envMetal);
      r.setProperty("--env-metal-soft", th.envMetalSoft);
      r.setProperty("--env-seal-bg", th.envSealBg);
      r.setProperty("--env-seal-text", th.envSealText);
      r.setProperty("--letter-paper-bg", th.letterPaperBg);
      r.setProperty("--letter-ink", th.letterInk);
      r.setProperty("--letter-ink-soft", th.letterInkSoft);
      r.setProperty("--letter-accent", th.letterAccent);
      r.setProperty("--letter-rule", th.letterRule);

      if (scene && window.THREE) {
        scene.background = new THREE.Color(th.sceneBg);
        scene.fog.color = new THREE.Color(th.sceneBg);
        if (moonMaterial) moonMaterial.color.setHex(th.moonTint);
      }
      if (typeof curtainThemeUpdater === "function") {
        curtainThemeUpdater(key);
      }
    }

    function initThemeSwitcher() {
      document.querySelectorAll(".theme-dot").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyTheme(btn.dataset.theme);
          FireworksFestival.celebrateBurst(1);
        });
      });

      const fwBtn = document.getElementById("fw-toggle-btn");
      if (fwBtn) {
        fwBtn.classList.toggle("active", FireworksFestival.isEnabled());
        fwBtn.addEventListener("click", () => {
          const next = !FireworksFestival.isEnabled();
          FireworksFestival.setEnabled(next);
          fwBtn.classList.toggle("active", next);
          fwBtn.setAttribute("aria-pressed", String(next));
        });
      }
    }

    function initCurtainStage() {
      const stage = document.getElementById("curtain-stage");
      const canvas = document.getElementById("curtain-3d-canvas");
      const revealGlow = document.getElementById("curtain-golden-reveal-glow");
      if (!stage) return;

      document.getElementById("curtain-badge").textContent = CFG.curtain.badge;
      document.getElementById("curtain-title").textContent = CFG.curtain.title;
      document.getElementById("curtain-sub").textContent = CFG.curtain.subtitle;
      document.getElementById("curtain-cta").textContent = CFG.curtain.ctaText;

      const updateCurtainCountdown = () => {
        const now = new Date();
        const m = (CFG.curtain.nextBirthdayMonth || 8) - 1;
        const d = CFG.curtain.nextBirthdayDay || 15;
        if (now.getMonth() === m && now.getDate() === d) {
          document.getElementById("cd-days").textContent = "00";
          document.getElementById("cd-hours").textContent = "00";
          document.getElementById("cd-mins").textContent = "00";
          document.getElementById("cd-secs").textContent = "00";
          return;
        }
        let target = new Date(now.getFullYear(), m, d, 0, 0, 0);
        if (target.getTime() <= now.getTime()) {
          target = new Date(now.getFullYear() + 1, m, d, 0, 0, 0);
        }
        const diff = Math.max(0, target.getTime() - now.getTime());
        document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
        document.getElementById("cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
        document.getElementById("cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
        document.getElementById("cd-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
      };
      updateCurtainCountdown();
      const cdInterval = setInterval(updateCurtainCountdown, 1000);

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let openingStarted = false;
      let curtainsFullyOpened = false;
      let curtainLoopActive = true;
      let openStartTime = 0;

      // 3D Theme-Matched Velvet Cloth Simulation + Metallic Rod + Volumetric Rays + Dust
      let cRenderer, cScene, cCamera;
      let leftCurtainMesh, rightCurtainMesh, leftOrigPos, rightOrigPos;
      let leftTrimMesh, rightTrimMesh, leftTrimOrig, rightTrimOrig;
      let velvetMat, metalMat, gapMat, rayMat, dustMat;
      let rodGroup, gapGlowSprite, rayGroup, dustPoints, dustVelocities;
      let spotlightBehind, frontRimLight, leftAccentLight, rightAccentLight;
      let panelW = 6.2, panelH = 8.4;

      const CURTAIN_PALETTES = {
        lunarRose: {
          velvetBase: 0x16070f,
          velvetSheen: 0xff6b9d,
          metal: 0xe6c994,
          spotlight: 0xffd6a5,
          dust: 0xffe4b5,
          accentLight: 0xff4d88,
          badgeBorder: "rgba(255, 133, 179, 0.55)",
          badgeColor: "#ffe4b5",
          ctaBg: "linear-gradient(135deg, #fff5e4 0%, #f7c6d9 50%, #ff4d88 100%)",
          ctaColor: "#1b0510"
        },
        cosmicBlue: {
          velvetBase: 0x060f21,
          velvetSheen: 0x38bdf8,
          metal: 0xdbeafe,
          spotlight: 0xbae6fd,
          dust: 0xe0f2fe,
          accentLight: 0x38bdf8,
          badgeBorder: "rgba(56, 189, 248, 0.55)",
          badgeColor: "#bae6fd",
          ctaBg: "linear-gradient(135deg, #ffffff 0%, #bae6fd 52%, #38bdf8 100%)",
          ctaColor: "#041326"
        },
        nebulaViolet: {
          velvetBase: 0x110722,
          velvetSheen: 0xc084fc,
          metal: 0xf5d0fe,
          spotlight: 0xfde68a,
          dust: 0xf5d0fe,
          accentLight: 0xc084fc,
          badgeBorder: "rgba(192, 132, 252, 0.55)",
          badgeColor: "#f5d0fe",
          ctaBg: "linear-gradient(135deg, #fffbeb 0%, #e9d5ff 52%, #c084fc 100%)",
          ctaColor: "#19082e"
        },
        auroraEmerald: {
          velvetBase: 0x051713,
          velvetSheen: 0x34d399,
          metal: 0xf3d184,
          spotlight: 0xa7f3d0,
          dust: 0xd1fae5,
          accentLight: 0x34d399,
          badgeBorder: "rgba(52, 211, 153, 0.55)",
          badgeColor: "#a7f3d0",
          ctaBg: "linear-gradient(135deg, #fffbeb 0%, #a7f3d0 52%, #34d399 100%)",
          ctaColor: "#041f18"
        }
      };

      const createVelvetTextures = () => {
        const w = 512, h = 512;
        const colCvs = document.createElement("canvas");
        colCvs.width = w; colCvs.height = h;
        const ctx = colCvs.getContext("2d");

        const bumpCvs = document.createElement("canvas");
        bumpCvs.width = w; bumpCvs.height = h;
        const btx = bumpCvs.getContext("2d");

        // Neutral light-gray velvet micro-weave so THREE.MeshPhysicalMaterial.color tints cleanly per theme
        const baseGrad = ctx.createLinearGradient(0, 0, w, h);
        baseGrad.addColorStop(0, "#b8b8c2");
        baseGrad.addColorStop(0.5, "#dcdce4");
        baseGrad.addColorStop(1, "#a6a6b0");
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, w, h);

        btx.fillStyle = "#808080";
        btx.fillRect(0, 0, w, h);

        for (let i = 0; i < 28000; i++) {
          const x = Math.random() * w;
          const y = Math.random() * h;
          const len = 1 + Math.random() * 2.8;
          ctx.fillStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.14)" : "rgba(40, 40, 48, 0.18)";
          ctx.fillRect(x, y, 1.1, len);

          btx.fillStyle = i % 2 === 0 ? "rgba(185,185,185,0.24)" : "rgba(68,68,68,0.24)";
          btx.fillRect(x, y, 1.2, len);
        }

        const map = new THREE.CanvasTexture(colCvs);
        map.colorSpace = THREE.SRGBColorSpace;
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        map.repeat.set(3, 3);

        const bump = new THREE.CanvasTexture(bumpCvs);
        bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
        bump.repeat.set(4, 4);

        return { map, bump };
      };

      const createVolumetricRayTexture = () => {
        const c = document.createElement("canvas");
        c.width = 256; c.height = 512;
        const g = c.getContext("2d");
        const grad = g.createLinearGradient(0, 0, 0, 512);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.0)");
        grad.addColorStop(0.25, "rgba(255, 255, 255, 0.38)");
        grad.addColorStop(0.7, "rgba(255, 255, 255, 0.15)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
        g.fillStyle = grad;

        const hGrad = g.createRadialGradient(128, 256, 10, 128, 256, 128);
        hGrad.addColorStop(0, "rgba(255, 255, 255, 0.55)");
        hGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        g.fillRect(0, 0, 256, 512);
        g.globalCompositeOperation = "destination-in";
        g.fillStyle = hGrad;
        g.fillRect(0, 0, 256, 512);

        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };

      if (window.THREE && canvas) {
        cRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        cRenderer.setClearColor(0x000000, 0);
        cRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        cRenderer.toneMapping = THREE.ACESFilmicToneMapping;
        cRenderer.toneMappingExposure = 1.24;

        cScene = new THREE.Scene();
        cCamera = new THREE.PerspectiveCamera(40, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 50);
        cCamera.position.set(0, 0, 10.5);

        cScene.add(new THREE.AmbientLight(0x23202e, 0.65));

        frontRimLight = new THREE.DirectionalLight(0xfff4df, 1.45);
        frontRimLight.position.set(0, 4.5, 8.5);
        cScene.add(frontRimLight);

        leftAccentLight = new THREE.PointLight(0xff4d88, 2.8, 20, 1.5);
        leftAccentLight.position.set(-4.4, 2.0, 5.4);
        cScene.add(leftAccentLight);

        rightAccentLight = new THREE.PointLight(0xff4d88, 2.8, 20, 1.5);
        rightAccentLight.position.set(4.4, 2.0, 5.4);
        cScene.add(rightAccentLight);

        spotlightBehind = new THREE.PointLight(0xffd6a5, 0.3, 24, 1.35);
        spotlightBehind.position.set(0, 0.3, -1.6);
        cScene.add(spotlightBehind);

        const { map: velvetMap, bump: velvetBump } = createVelvetTextures();
        velvetMat = new THREE.MeshPhysicalMaterial({
          color: 0x16070f,
          map: velvetMap,
          bumpMap: velvetBump,
          bumpScale: 0.048,
          roughness: 0.82,
          metalness: 0.06,
          sheen: 1.0,
          sheenRoughness: 0.38,
          sheenColor: new THREE.Color(0xff6b9d),
          side: THREE.DoubleSide
        });

        metalMat = new THREE.MeshStandardMaterial({
          color: 0xe6c994,
          roughness: 0.22,
          metalness: 0.92
        });

        const buildCurtainGeometry = () => {
          const aspect = window.innerWidth / Math.max(1, window.innerHeight);
          const visH = 2 * Math.tan((40 * Math.PI) / 360) * 10.5;
          const visW = visH * aspect;
          panelW = visW * 0.54;
          panelH = visH * 1.04;

          const segX = window.innerWidth < 640 ? 52 : 80;
          const segY = window.innerWidth < 640 ? 36 : 54;

          const buildSide = (sideSign) => {
            const geo = new THREE.PlaneGeometry(panelW, panelH, segX, segY);
            const pos = geo.attributes.position;
            const orig = new Float32Array(pos.array.length);

            for (let i = 0; i < pos.count; i++) {
              const xNorm = pos.getX(i) / panelW + 0.5;
              const u = sideSign === -1 ? xNorm : (1 - xNorm);
              const v = Math.max(0, Math.min(1, 0.5 - pos.getY(i) / panelH));

              const pleatFreq = 14.0;
              const foldDepth = 0.26 + v * 0.16;
              const primaryPleat = Math.sin(u * Math.PI * pleatFreq) * foldDepth;
              const secondaryCrease = Math.sin(u * Math.PI * 29.0 + v * 2.6) * 0.05 * v;
              const hemFlare = Math.pow(Math.max(0, v - 0.72) / 0.28, 1.8) * 0.14;

              pos.setZ(i, primaryPleat + secondaryCrease + hemFlare);
            }
            geo.computeVertexNormals();
            orig.set(pos.array);
            return { geo, orig };
          };

          const leftData = buildSide(-1);
          const rightData = buildSide(1);

          if (leftCurtainMesh) {
            leftCurtainMesh.geometry.dispose();
            leftCurtainMesh.geometry = leftData.geo;
          } else {
            leftCurtainMesh = new THREE.Mesh(leftData.geo, velvetMat);
            cScene.add(leftCurtainMesh);
          }
          leftOrigPos = leftData.orig;
          leftCurtainMesh.position.set(-panelW * 0.5 + 0.02, -0.1, 0);

          if (rightCurtainMesh) {
            rightCurtainMesh.geometry.dispose();
            rightCurtainMesh.geometry = rightData.geo;
          } else {
            rightCurtainMesh = new THREE.Mesh(rightData.geo, velvetMat);
            cScene.add(rightCurtainMesh);
          }
          rightOrigPos = rightData.orig;
          rightCurtainMesh.position.set(panelW * 0.5 - 0.02, -0.1, 0.01);

          const buildTrim = () => {
            const trimGeo = new THREE.PlaneGeometry(0.09, panelH, 2, segY);
            const tPos = trimGeo.attributes.position;
            const tOrig = new Float32Array(tPos.array.length);
            for (let i = 0; i < tPos.count; i++) {
              const v = Math.max(0, Math.min(1, 0.5 - tPos.getY(i) / panelH));
              const zOff = Math.sin(Math.PI * 14.0) * (0.26 + v * 0.16) + 0.03;
              tPos.setZ(i, zOff);
            }
            trimGeo.computeVertexNormals();
            tOrig.set(tPos.array);
            return { trimGeo, tOrig };
          };

          const lt = buildTrim();
          if (leftTrimMesh) { leftTrimMesh.geometry.dispose(); leftTrimMesh.geometry = lt.trimGeo; }
          else { leftTrimMesh = new THREE.Mesh(lt.trimGeo, metalMat); cScene.add(leftTrimMesh); }
          leftTrimOrig = lt.tOrig;
          leftTrimMesh.position.set(-0.02, -0.1, 0.02);

          const rt = buildTrim();
          if (rightTrimMesh) { rightTrimMesh.geometry.dispose(); rightTrimMesh.geometry = rt.trimGeo; }
          else { rightTrimMesh = new THREE.Mesh(rt.trimGeo, metalMat); cScene.add(rightTrimMesh); }
          rightTrimOrig = rt.tOrig;
          rightTrimMesh.position.set(0.02, -0.1, 0.03);

          if (rodGroup) cScene.remove(rodGroup);
          rodGroup = new THREE.Group();
          const rodY = visH * 0.5 - 0.16;
          const rodSpan = visW * 1.04;

          const rodBar = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, rodSpan, 24), metalMat);
          rodBar.rotation.z = Math.PI / 2;
          rodBar.position.set(0, rodY, 0.34);
          rodGroup.add(rodBar);

          [-1, 1].forEach((dir) => {
            const finial = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 20), metalMat);
            finial.position.set(dir * (visW * 0.48), rodY, 0.34);
            rodGroup.add(finial);
          });

          const ringCount = 18;
          for (let r = 0; r < ringCount; r++) {
            const rx = ((r / (ringCount - 1)) - 0.5) * (visW * 0.94);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.018, 12, 24), metalMat);
            ring.position.set(rx, rodY - 0.03, 0.32);
            rodGroup.add(ring);
          }
          cScene.add(rodGroup);
        };

        buildCurtainGeometry();

        const rayTex = createVolumetricRayTexture();
        gapMat = new THREE.SpriteMaterial({
          map: rayTex,
          color: 0xffd6a5,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.0
        });
        gapGlowSprite = new THREE.Sprite(gapMat);
        gapGlowSprite.position.set(0, 0, -0.6);
        gapGlowSprite.scale.set(2.4, 11.0, 1);
        cScene.add(gapGlowSprite);

        rayMat = new THREE.MeshBasicMaterial({
          map: rayTex,
          color: 0xffd6a5,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.0
        });
        rayGroup = new THREE.Group();
        [-0.22, 0, 0.22].forEach((rotZ, idx) => {
          const rayPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.6 + idx * 0.4, 11.5), rayMat);
          rayPlane.position.set(0, 0.4, -0.8 - idx * 0.1);
          rayPlane.rotation.z = rotZ;
          rayGroup.add(rayPlane);
        });
        cScene.add(rayGroup);

        const dustCount = window.innerWidth < 640 ? 70 : 130;
        const dustGeo = new THREE.BufferGeometry();
        const dustPos = new Float32Array(dustCount * 3);
        dustVelocities = [];
        for (let i = 0; i < dustCount; i++) {
          dustPos[i * 3] = (Math.random() - 0.5) * 12;
          dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
          dustPos[i * 3 + 2] = 0.4 + Math.random() * 4.5;
          dustVelocities.push({
            vx: (Math.random() - 0.5) * 0.004,
            vy: 0.003 + Math.random() * 0.006,
            phase: Math.random() * Math.PI * 2
          });
        }
        dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
        dustMat = new THREE.PointsMaterial({
          color: 0xffe4b5,
          size: 0.058,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        dustPoints = new THREE.Points(dustGeo, dustMat);
        cScene.add(dustPoints);

        // Live Theme Sync for 3D Velvet Curtains, Sheen, Metal & Spotlight
        curtainThemeUpdater = (themeKey) => {
          const pal = CURTAIN_PALETTES[themeKey] || CURTAIN_PALETTES.lunarRose;
          if (velvetMat) {
            velvetMat.color.setHex(pal.velvetBase);
            velvetMat.sheenColor.setHex(pal.velvetSheen);
          }
          if (metalMat) metalMat.color.setHex(pal.metal);
          if (spotlightBehind) spotlightBehind.color.setHex(pal.spotlight);
          if (leftAccentLight) leftAccentLight.color.setHex(pal.accentLight);
          if (rightAccentLight) rightAccentLight.color.setHex(pal.accentLight);
          if (gapMat) gapMat.color.setHex(pal.spotlight);
          if (rayMat) rayMat.color.setHex(pal.spotlight);
          if (dustMat) dustMat.color.setHex(pal.dust);

          const badgeEl = document.getElementById("curtain-badge");
          const ctaEl = document.getElementById("curtain-cta");
          if (badgeEl) {
            badgeEl.style.borderColor = pal.badgeBorder;
            badgeEl.style.color = pal.badgeColor;
          }
          if (ctaEl) {
            ctaEl.style.background = pal.ctaBg;
            ctaEl.style.color = pal.ctaColor;
          }
        };
        curtainThemeUpdater(activeThemeKey);

        const resizeCurtain3D = () => {
          if (!cRenderer || !cCamera || !curtainLoopActive) return;
          cCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
          cCamera.updateProjectionMatrix();
          cRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          cRenderer.setSize(window.innerWidth, window.innerHeight);
          buildCurtainGeometry();
        };
        window.addEventListener("resize", resizeCurtain3D);
        resizeCurtain3D();

        // Realistic Top-to-Bottom Ring-Pull Cascade & Damped Cloth Pendulum Loop
        const animateCurtains = () => {
          if (!curtainLoopActive) return;
          requestAnimationFrame(animateCurtains);
          const now = performance.now();
          const t = now * 0.001;

          let openProgress = 0;
          let gapLightProgress = 0;
          let inertiaWave = 0;
          let settlePendulum = 0;

          if (openingStarted) {
            const elapsed = (now - openStartTime) / 1000;
            if (prefersReducedMotion) {
              openProgress = 1;
              gapLightProgress = 0;
            } else {
              gapLightProgress = Math.min(1, elapsed / 0.55);
              const moveElapsed = Math.max(0, elapsed - 0.35);
              const rawP = Math.min(1, moveElapsed / 2.55);
              // Quintic ease-in-out for weighty theatrical acceleration & soft deceleration
              openProgress = rawP < 0.5
                ? 16 * Math.pow(rawP, 5)
                : 1 - Math.pow(-2 * rawP + 2, 5) / 2;
              inertiaWave = Math.sin(rawP * Math.PI) * (1 - rawP * 0.25);

              // After curtains reach edges (moveElapsed > 2.55s), damped pendulum sway before fading away
              if (moveElapsed > 2.3) {
                const settleT = moveElapsed - 2.3;
                settlePendulum = Math.exp(-settleT * 2.2) * Math.sin(settleT * 7.5) * 0.22;
              }
            }

            if (openProgress >= 0.995 && !curtainsFullyOpened) {
              curtainsFullyOpened = true;
              stage.classList.add("opened");
              if (revealGlow) revealGlow.classList.remove("active");
              // Hide and stop curtain render loop cleanly after CSS fade-out completes
              setTimeout(() => {
                curtainLoopActive = false;
                stage.classList.add("hidden");
                if (revealGlow) revealGlow.classList.add("hidden");
              }, 1250);
            }
          }

          const gatherCompression = 1 - openProgress * 0.84;
          const outwardShift = openProgress * (panelW * 0.88);

          const deformPanel = (mesh, origArr, trimMesh, trimOrig, sideSign) => {
            if (!mesh || !origArr) return;
            const pos = mesh.geometry.attributes.position;
            const ambientSway = Math.sin(t * 1.15 + (sideSign === -1 ? 0 : 1.4)) * 0.025;

            for (let i = 0; i < pos.count; i++) {
              const ox = origArr[i * 3];
              const oy = origArr[i * 3 + 1];
              const oz = origArr[i * 3 + 2];

              const xNorm = ox / panelW + 0.5;
              const u = sideSign === -1 ? xNorm : (1 - xNorm); // 0 = outer edge, 1 = inner center edge
              const v = Math.max(0, Math.min(1, 0.5 - oy / panelH)); // 0 = top rod, 1 = bottom hem

              // Top-to-bottom ring-pull propagation: top rings pull first, bottom hem trails with gravity inertia
              const verticalDelay = v * 0.24;
              const rowPull = openingStarted
                ? Math.max(0, Math.min(1, (openProgress - verticalDelay) / (1 - verticalDelay)))
                : 0;
              const rowCompression = 1 - rowPull * 0.84;

              // Damped pendulum swing + inner-edge whip as rings slide along rod
              const hemLag = (Math.pow(v, 1.55) * inertiaWave * 0.44 + Math.pow(v, 1.3) * settlePendulum) * sideSign;
              const localX = (ox - sideSign * (panelW * 0.5)) * rowCompression + sideSign * (panelW * 0.5) + hemLag;

              // Accordion pleat bunching + traveling cloth ripple wave
              const foldAmplifier = 1 + rowPull * 1.45;
              const travelWave = Math.sin(u * 13.0 - t * 5.0 + v * 3.0) * (inertiaWave + Math.abs(settlePendulum) * 0.6) * 0.18 * u;
              const gentleBreeze = Math.sin(u * 6.0 + t * 1.5 + v * 1.8) * 0.022 * v;
              const localZ = oz * foldAmplifier + travelWave + gentleBreeze + ambientSway * v;

              // Natural vertical swag / lift when fabric gathers tightly
              const localY = oy + Math.sin(u * Math.PI * 14.0) * rowPull * 0.065 * v;

              pos.setXYZ(i, localX, localY, localZ);
            }
            pos.needsUpdate = true;
            mesh.geometry.computeVertexNormals();
            mesh.position.x = sideSign * (panelW * 0.5 - 0.02 + outwardShift);

            if (trimMesh && trimOrig) {
              const tPos = trimMesh.geometry.attributes.position;
              for (let k = 0; k < tPos.count; k++) {
                const tv = Math.max(0, Math.min(1, 0.5 - trimOrig[k * 3 + 1] / panelH));
                const verticalDelay = tv * 0.24;
                const rowPull = openingStarted
                  ? Math.max(0, Math.min(1, (openProgress - verticalDelay) / (1 - verticalDelay)))
                  : 0;
                const rowShift = rowPull * (panelW * 0.88);
                const hemLag = (Math.pow(tv, 1.55) * inertiaWave * 0.44 + Math.pow(tv, 1.3) * settlePendulum) * sideSign;
                const foldAmp = 1 + rowPull * 1.45;
                tPos.setX(k, trimOrig[k * 3] + hemLag);
                tPos.setZ(k, trimOrig[k * 3 + 2] * foldAmp + 0.03);
                // Match inner edge X position per row so trim stays glued to velvet edge
                trimMesh.position.x = sideSign * (0.02 + rowShift);
              }
              tPos.needsUpdate = true;
              trimMesh.geometry.computeBoundingSphere();
            }
          };

          deformPanel(leftCurtainMesh, leftOrigPos, leftTrimMesh, leftTrimOrig, -1);
          deformPanel(rightCurtainMesh, rightOrigPos, rightTrimMesh, rightTrimOrig, 1);

          const rayIntensity = openingStarted
            ? Math.sin(Math.min(1, openProgress * 1.15) * Math.PI) * 0.9 + gapLightProgress * (1 - openProgress) * 0.55
            : 0.14 + Math.sin(t * 1.8) * 0.04;

          if (spotlightBehind) spotlightBehind.intensity = 0.6 + rayIntensity * 5.6;
          if (gapGlowSprite) {
            gapGlowSprite.material.opacity = Math.max(0, Math.min(0.88, rayIntensity));
            gapGlowSprite.scale.x = 1.6 + openProgress * 6.2;
          }
          if (rayGroup) {
            rayGroup.children.forEach((ray, idx) => {
              ray.material.opacity = Math.max(0, Math.min(0.48, rayIntensity * 0.68));
              ray.rotation.z = (-0.22 + idx * 0.22) + Math.sin(t * 0.7 + idx) * 0.03;
            });
          }

          if (dustPoints && dustVelocities) {
            const dPos = dustPoints.geometry.attributes.position;
            for (let i = 0; i < dustVelocities.length; i++) {
              const dv = dustVelocities[i];
              let nx = dPos.getX(i) + dv.vx + Math.sin(t * 0.9 + dv.phase) * 0.002;
              let ny = dPos.getY(i) + dv.vy;
              if (ny > 4.2) ny = -4.2;
              if (nx > 6.5) nx = -6.5;
              if (nx < -6.5) nx = 6.5;
              dPos.setX(i, nx);
              dPos.setY(i, ny);
            }
            dPos.needsUpdate = true;
            dustPoints.material.opacity = curtainsFullyOpened ? 0.0 : (0.55 + rayIntensity * 0.25);
          }

          cRenderer.render(cScene, cCamera);
        };
        requestAnimationFrame(animateCurtains);
      }

      // Trigger Theatrical Opening Once (Prevent Repeated Animations)
      const openCurtains = () => {
        if (openingStarted) return;
        openingStarted = true;
        openStartTime = performance.now();
        stage.classList.add("is-opening");
        clearInterval(cdInterval);

        if (revealGlow) {
          revealGlow.classList.add("active");
        }
        FireworksFestival.celebrateBurst(2);

        if (!cRenderer) {
          setTimeout(() => {
            curtainsFullyOpened = true;
            stage.classList.add("opened");
            if (revealGlow) revealGlow.classList.remove("active");
            setTimeout(() => {
              curtainLoopActive = false;
              stage.classList.add("hidden");
              if (revealGlow) revealGlow.classList.add("hidden");
            }, 900);
          }, 600);
        }

        setTimeout(() => {
          const inp = document.getElementById("v-input");
          if (inp) inp.focus();
        }, 1650);
      };

      stage.addEventListener("click", openCurtains);
      stage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCurtains();
        }
      });
    }

    function playHeroGoldenReveal() {
      const items = document.querySelectorAll("#hero-golden-stage .intro-seq-item");
      items.forEach((el, idx) => {
        setTimeout(() => el.classList.add("is-revealed"), idx * 340);
      });
    }

    function initSealedEnvelope() {
      const env = document.getElementById("luxury-envelope");
      const wrap = document.getElementById("envelope-stage-wrap");
      const sealBtn = document.getElementById("wax-seal-btn");
      const resealBtn = document.getElementById("reseal-envelope-btn");
      if (!env || !wrap) return;

      const openEnvelope = () => {
        if (env.classList.contains("is-opened")) return;
        env.classList.add("is-opened");
        wrap.classList.add("has-opened-letter");
        document.querySelectorAll("#sealed-letter-card .letter-reveal-line").forEach((line, i) => {
          setTimeout(() => line.classList.add("is-visible"), 220 + i * 240);
        });
      };

      const closeEnvelope = () => {
        env.classList.remove("is-opened");
        wrap.classList.remove("has-opened-letter");
        document.querySelectorAll("#sealed-letter-card .letter-reveal-line").forEach((line) => {
          line.classList.remove("is-visible");
        });
      };

      env.addEventListener("click", openEnvelope);
      if (sealBtn) sealBtn.addEventListener("click", (e) => { e.stopPropagation(); openEnvelope(); });
      if (resealBtn) resealBtn.addEventListener("click", (e) => { e.stopPropagation(); closeEnvelope(); });
    }

    function buildHUD() {
      document.title = CFG.meta.pageTitle;
      document.getElementById("v-kicker").textContent = CFG.vault.kicker;
      document.getElementById("v-title").textContent = CFG.vault.title;
      document.getElementById("v-sub").textContent = CFG.vault.subtitle;
      document.getElementById("v-input").placeholder = CFG.vault.placeholder;
      document.getElementById("v-btn").textContent = CFG.vault.button;
      document.getElementById("v-hint-btn").textContent = CFG.vault.hintBtn;
      document.getElementById("v-hint").textContent = CFG.vault.hint;
      document.getElementById("loading-kicker").textContent = CFG.vault.loadingKicker;
      document.getElementById("loading-text").textContent = CFG.vault.loadingText;

      document.getElementById("dock-song").textContent = CFG.music.title;
      document.getElementById("dock-artist").textContent = CFG.music.artist;
      document.getElementById("dock-play").textContent = CFG.music.playLabel;
      document.getElementById("bg-audio").src = CFG.music.file;

      document.getElementById("intro-line-1").textContent = CFG.hero.intro.line1;
      document.getElementById("intro-line-2").textContent = CFG.hero.intro.line2;
      document.getElementById("intro-badge").textContent = CFG.hero.intro.badge;
      document.getElementById("intro-grand-title").textContent = CFG.hero.intro.headline;
      document.getElementById("intro-recipient-name").textContent = CFG.meta.recipientName;

      if (CFG.counter.enabled) {
        document.getElementById("c-title").textContent = CFG.counter.title;
        document.getElementById("c-sub").textContent = CFG.counter.subtitle;
        document.getElementById("l-days").textContent = CFG.counter.labels.days;
        document.getElementById("l-hours").textContent = CFG.counter.labels.hours;
        document.getElementById("l-mins").textContent = CFG.counter.labels.minutes;
        document.getElementById("l-secs").textContent = CFG.counter.labels.seconds;
        startCounter(CFG.counter.birthDateISO);
      } else {
        document.getElementById("counter-sec").classList.add("hidden");
      }

      document.getElementById("cake-title").textContent = CFG.cake.title;
      document.getElementById("cake-sub").textContent = CFG.cake.subtitle;
      document.getElementById("w-title").textContent = CFG.cake.wishTitle;

      document.getElementById("p-title").textContent = CFG.photos.title;
      document.getElementById("p-sub").textContent = CFG.photos.subtitle;

      const zones = document.getElementById("photo-zones");
      const capLayer = document.getElementById("photo-captions-layer");
      if (capLayer) capLayer.innerHTML = "";

      CFG.photos.items.forEach((p, idx) => {
        const z = document.createElement("section");
        z.className = "photo-zone";
        z.dataset.idx = String(idx);
        zones.appendChild(z);

        if (capLayer) {
          const cap = document.createElement("div");
          cap.className = "photo-float-caption";
          cap.dataset.idx = String(idx);
          cap.innerHTML = `
            <span class="pf-era">${esc(p.era)}</span>
            <h3>${esc(p.caption)}</h3>
            <p>${esc(p.story)}</p>
            <span class="pf-tap-hint">Tap photo or note to view ✨</span>
          `;
          cap.addEventListener("click", () => openPhotoModal(p));
          capLayer.appendChild(cap);
        }
      });

      document.getElementById("prom-title").textContent = CFG.photos.nextCard.title;
      document.getElementById("prom-text").textContent = CFG.photos.nextCard.text;

      document.getElementById("r-title").textContent = CFG.reasons.title;
      document.getElementById("r-sub").textContent = CFG.reasons.subtitle;
      const fGrid = document.getElementById("flip-grid");
      CFG.reasons.items.forEach((r) => {
        const card = document.createElement("div");
        card.className = "flip-card";
        card.innerHTML = `<div class="flip-inner"><div class="flip-face flip-front"><span>${esc(r.num)}</span><h3>${esc(r.front)}</h3></div><div class="flip-face flip-back"><p>${esc(r.back)}</p></div></div>`;
        card.addEventListener("click", () => {
          card.classList.toggle("flipped");
          if (card.classList.contains("flipped")) FireworksFestival.celebrateBurst(1);
        });
        fGrid.appendChild(card);
      });

      const nTitleEl = document.getElementById("n-title");
      const nSubEl = document.getElementById("n-sub");
      const modalCloseEl = document.getElementById("modal-close");
      const nGrid = document.getElementById("notes-grid");
      if (nTitleEl) nTitleEl.textContent = CFG.notes.title;
      if (nSubEl) nSubEl.textContent = CFG.notes.subtitle;
      if (modalCloseEl) modalCloseEl.textContent = CFG.notes.closeText;
      if (nGrid) {
        CFG.notes.items.forEach((n) => {
          const box = document.createElement("div");
          box.className = "note-tile";
          box.innerHTML = `<div style="font-size:2rem;">💌</div><h3>${esc(n.label)}</h3>`;
          box.addEventListener("click", () => openNoteModal(n));
          nGrid.appendChild(box);
        });
      }

      document.getElementById("l-title").textContent = CFG.envelope.sectionTitle;
      document.getElementById("wax-seal-monogram").textContent = CFG.meta.waxSealMonogram;
      document.getElementById("envelope-recipient-label").textContent = CFG.envelope.frontLabel;
      document.getElementById("wax-seal-prompt").textContent = CFG.envelope.sealPrompt;
      document.getElementById("sealed-letter-crest").textContent = CFG.envelope.crest;
      document.getElementById("sealed-letter-greeting").textContent = CFG.envelope.greeting;
      const envParas = document.getElementById("sealed-letter-paragraphs");
      CFG.envelope.paragraphs.forEach((txt) => {
        const p = document.createElement("p");
        p.className = "sealed-letter-paragraph letter-reveal-line";
        p.textContent = txt;
        envParas.appendChild(p);
      });
      document.getElementById("sealed-letter-signoff").textContent = CFG.envelope.signOff;
      document.getElementById("sealed-letter-signature").textContent = CFG.envelope.signature;

      document.getElementById("queen-kicker").textContent = CFG.queenFinale.kicker;
      document.getElementById("queen-title").textContent = CFG.queenFinale.title;
      document.getElementById("queen-message").textContent = CFG.queenFinale.message;
    }

    function buildPrintKeepsake() {
      const sheet = document.getElementById("print-keepsake-sheet");
      if (!sheet) return;
      const photoCardsHtml = CFG.photos.items.map((p) => `
        <div class="pk-photo-card">
          <div class="pk-photo-frame" style="background:${esc(p.color || "#ff4d88")};">
            <img src="${esc(p.image)}" alt="${esc(p.caption)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
            <div class="pk-photo-fallback" style="display:none;background:${esc(p.color || "#ff4d88")};">
              <div style="font-size:2.2rem;">${esc(p.emoji || "📸")}</div>
              <div style="font-size:0.7rem;margin-top:4px;">${esc(p.era)}</div>
            </div>
          </div>
          <div class="pk-photo-era">${esc(p.era)}</div>
          <div class="pk-photo-cap">${esc(p.caption)}</div>
          <div class="pk-photo-story">${esc(p.story)}</div>
        </div>
      `).join("");

      const paragraphsHtml = CFG.envelope.paragraphs.map((txt) => `<p>${esc(txt)}</p>`).join("");
      sheet.innerHTML = `
        <div class="pk-header">
          <div class="pk-moon-badge">🌕 ${esc(CFG.hero.kicker)}</div>
          <h1 class="pk-title">${esc(CFG.queenFinale.title)}</h1>
          <div class="pk-sub">${esc(CFG.hero.subtitle)}</div>
        </div>
        <h2 class="pk-section-heading">${esc(CFG.photos.title)}</h2>
        <div class="pk-photo-grid">${photoCardsHtml}</div>
        <div class="pk-letter">
          <h3>${esc(CFG.envelope.greeting)}</h3>
          ${paragraphsHtml}
          <p style="margin-top:8px;color:#4f5878;font-weight:600;">${esc(CFG.envelope.signOff)}</p>
          <div class="pk-letter-sign">${esc(CFG.envelope.signature)}</div>
        </div>
        <div class="pk-finale-banner">
          <h2>${esc(CFG.queenFinale.title)}</h2>
          <p>${esc(CFG.queenFinale.message)}</p>
        </div>
      `;
    }

    function initConstantGlowEmojis() {
      const layer = document.getElementById("glow-emojis-layer");
      if (!layer) return;
      layer.innerHTML = "";
      roamingGlowEmojis = [];
      const icons = ["👑", "✨", "💖", "🥂", "🌸", "🦋", "🌟", "🎶"];
      icons.forEach((icon, i) => {
        const el = document.createElement("div");
        el.className = "glowing-roaming-emoji";
        el.textContent = icon;
        layer.appendChild(el);
        roamingGlowEmojis.push({
          el,
          baseX: 0.1 + (i % 4) * 0.24,
          baseY: 0.14 + Math.floor(i / 4) * 0.62,
          ampX: 40 + (i % 3) * 18,
          ampY: 28 + ((i + 1) % 3) * 14,
          speedX: 0.48 + i * 0.08,
          speedY: 0.56 + i * 0.07,
          phase: i * 1.15
        });
      });

      function stepGlowEmojis() {
        const t = performance.now() * 0.001;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const ampFactor = w < 640 ? 0.42 : 1;
        roamingGlowEmojis.forEach((item) => {
          const rawX = item.baseX * w + Math.cos(t * item.speedX + item.phase) * item.ampX * ampFactor;
          const rawY = item.baseY * h + Math.sin(t * item.speedY + item.phase) * item.ampY * ampFactor;
          const cx = Math.max(10, Math.min(w - 44, rawX));
          const cy = Math.max(10, Math.min(h - 44, rawY));
          const rot = Math.sin(t * 0.95 + item.phase) * 15;
          const glowPulse = 0.8 + Math.sin(t * 2.7 + item.phase) * 0.2;
          item.el.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${rot}deg)`;
          item.el.style.opacity = String(glowPulse);
        });
        requestAnimationFrame(stepGlowEmojis);
      }
      requestAnimationFrame(stepGlowEmojis);
    }

    function createRealisticLunarTextures() {
      const w = 1024, h = 512;
      const colorCvs = document.createElement("canvas");
      colorCvs.width = w; colorCvs.height = h;
      const ctx = colorCvs.getContext("2d");

      const bumpCvs = document.createElement("canvas");
      bumpCvs.width = w; bumpCvs.height = h;
      const btx = bumpCvs.getContext("2d");

      ctx.fillStyle = "#dfd9ce";
      ctx.fillRect(0, 0, w, h);
      btx.fillStyle = "#808080";
      btx.fillRect(0, 0, w, h);

      for (let i = 0; i < 12000; i++) {
        const gx = Math.random() * w;
        const gy = Math.random() * h;
        const r = Math.random() * 2.2 + 0.5;
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,252,245,0.16)" : "rgba(110,104,96,0.16)";
        ctx.beginPath(); ctx.arc(gx, gy, r, 0, Math.PI * 2); ctx.fill();
        btx.fillStyle = i % 2 === 0 ? "rgba(180,180,180,0.18)" : "rgba(70,70,70,0.18)";
        btx.beginPath(); btx.arc(gx, gy, r, 0, Math.PI * 2); btx.fill();
      }

      const drawCrater = (cx, cy, rad) => {
        const cGrad = ctx.createRadialGradient(cx - rad * 0.22, cy - rad * 0.22, rad * 0.1, cx, cy, rad);
        cGrad.addColorStop(0, "rgba(96, 92, 90, 0.65)");
        cGrad.addColorStop(0.72, "rgba(128, 123, 118, 0.48)");
        cGrad.addColorStop(0.9, "rgba(248, 244, 236, 0.68)");
        cGrad.addColorStop(1, "rgba(248, 244, 236, 0)");
        ctx.fillStyle = cGrad;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

        const bGrad = btx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad * 1.05);
        bGrad.addColorStop(0, "rgba(20, 20, 20, 0.85)");
        bGrad.addColorStop(0.76, "rgba(95, 95, 95, 0.5)");
        bGrad.addColorStop(0.92, "rgba(245, 245, 245, 0.85)");
        bGrad.addColorStop(1, "rgba(128, 128, 128, 0)");
        btx.fillStyle = bGrad;
        btx.beginPath(); btx.arc(cx, cy, rad * 1.05, 0, Math.PI * 2); btx.fill();
      };

      for (let i = 0; i < 200; i++) {
        drawCrater(Math.random() * w, 24 + Math.random() * (h - 48), i < 30 ? (8 + Math.random() * 13) : (2.2 + Math.random() * 6));
      }

      const mapTex = new THREE.CanvasTexture(colorCvs);
      mapTex.colorSpace = THREE.SRGBColorSpace;
      const bumpTex = new THREE.CanvasTexture(bumpCvs);
      return { mapTex, bumpTex };
    }

    function createSoftGlowHaloTexture() {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(128, 128, 36, 128, 128, 126);
      grad.addColorStop(0, "rgba(255, 246, 224, 0.72)");
      grad.addColorStop(0.38, "rgba(255, 228, 181, 0.28)");
      grad.addColorStop(0.72, "rgba(165, 195, 255, 0.08)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function init3DSpaceWorld() {
      const canvas = document.getElementById("space-canvas");
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x03040a);
      scene.fog = new THREE.FogExp2(0x03040a, 0.0085);

      const initM = getResponsive3DMetrics();
      camera = new THREE.PerspectiveCamera(initM.fov, initM.aspect, 0.1, 240);
      camera.position.set(0, 0.8, initM.camZ);

      raycaster = new THREE.Raycaster();
      pointerVec = new THREE.Vector2();

      scene.add(new THREE.AmbientLight(0xdbe6ff, 0.36));
      const sunDirectional = new THREE.DirectionalLight(0xfff7e8, 2.35);
      sunDirectional.position.set(18, 14, 22);
      scene.add(sunDirectional);

      const stageLight = new THREE.PointLight(0xffe4b5, 3.6, 70);
      stageLight.position.set(0, 9, 12);
      scene.add(stageLight);

      const { mapTex, bumpTex } = createRealisticLunarTextures();
      moonMaterial = new THREE.MeshStandardMaterial({
        map: mapTex,
        bumpMap: bumpTex,
        bumpScale: 0.22,
        roughness: 0.92,
        metalness: 0.02,
        emissive: new THREE.Color(0xfff1d6),
        emissiveMap: mapTex,
        emissiveIntensity: 0.28
      });

      realMoonMesh = new THREE.Mesh(new THREE.SphereGeometry(5.6, 64, 64), moonMaterial);
      realMoonMesh.position.set(initM.moonPos.x, initM.moonPos.y, initM.moonPos.z);
      realMoonMesh.scale.setScalar(initM.moonScale);
      realMoonMesh.rotation.y = -0.55;
      realMoonMesh.rotation.z = 0.18;
      scene.add(realMoonMesh);

      moonHaloSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createSoftGlowHaloTexture(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          opacity: 0.85,
          depthWrite: false
        })
      );
      moonHaloSprite.position.set(initM.moonPos.x, initM.moonPos.y, initM.moonPos.z - 1.2);
      moonHaloSprite.scale.set(initM.moonHaloBase, initM.moonHaloBase, 1);
      scene.add(moonHaloSprite);

      [
        { count: 1400, size: 0.13, color: 0xffffff, opacity: 0.92, spread: 150 },
        { count: 650, size: 0.22, color: 0xcfe2ff, opacity: 0.85, spread: 135 },
        { count: 420, size: 0.26, color: 0xffe6ba, opacity: 0.88, spread: 125 }
      ].forEach((sc, idx) => {
        const geo = new THREE.BufferGeometry();
        const arr = new Float32Array(sc.count * 3);
        for (let i = 0; i < sc.count * 3; i += 3) {
          arr[i] = (Math.random() - 0.5) * sc.spread;
          arr[i + 1] = (Math.random() - 0.5) * (sc.spread * 0.72);
          arr[i + 2] = -75 + Math.random() * 88;
        }
        geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
        const pts = new THREE.Points(
          geo,
          new THREE.PointsMaterial({ color: sc.color, size: sc.size, transparent: true, opacity: sc.opacity })
        );
        pts.userData = { rotSpeed: (idx + 1) * 0.004 };
        scene.add(pts);
        deepStarLayers.push(pts);
      });

      setInterval(() => {
        if (document.visibilityState !== "visible") return;
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(-3.8, 1.9, 0)
        ]);
        const line = new THREE.Line(
          geo,
          new THREE.LineBasicMaterial({ color: 0xfff8e7, transparent: true, opacity: 0.95 })
        );
        line.position.set(15 + Math.random() * 25, 10 + Math.random() * 14, -38 - Math.random() * 15);
        scene.add(line);
        shootingStars.push({ line, vx: -0.75, vy: -0.38, life: 42 });
      }, 4200);

      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");

      CFG.photos.items.forEach((p, idx) => {
        const group = new THREE.Group();
        const photoMat = new THREE.MeshStandardMaterial({ map: createPhotoFallbackTex(p), roughness: 0.45 });
        const frameMat = new THREE.MeshStandardMaterial({ color: 0xfcfaf7, roughness: 0.5 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0xe2c9a6, metalness: 0.85, roughness: 0.22 });

        const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 3.5), photoMat);
        photoMesh.position.z = 0.05;
        photoMesh.userData = { type: "photo", data: p };
        clickable3D.push(photoMesh);

        const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(3.86, 4.46, 0.07), frameMat);
        frameMesh.position.y = -0.22;
        frameMesh.userData = { type: "photo", data: p };
        clickable3D.push(frameMesh);

        const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(3.98, 4.58, 0.04), trimMat);
        goldTrim.position.set(0, -0.22, -0.02);
        goldTrim.userData = { type: "photo", data: p };
        clickable3D.push(goldTrim);

        if (p.isPng) {
          frameMesh.visible = false;
          goldTrim.visible = false;
        }

        group.add(goldTrim, frameMesh, photoMesh);
        const initX = (idx % 2 === 0 ? -1 : 1) * 3.5;
        group.position.set(initX, -24 - idx * 4, 3);
        scene.add(group);

        loader.load(p.image, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          photoMat.map = tex;
          photoMat.needsUpdate = true;
          const imgW = tex.image.naturalWidth || tex.image.width || 1;
          const imgH = tex.image.naturalHeight || tex.image.height || 1;
          const aspect = imgW / imgH;
          const maxW = 4.1;
          const maxH = 3.8;
          let w, h;
          if (aspect >= maxW / maxH) {
            w = maxW;
            h = maxW / aspect;
          } else {
            h = maxH;
            w = maxH * aspect;
          }
          const padX = 0.36;
          const padTop = 0.24;
          const padBottom = 0.64;
          const frameW = w + padX;
          const frameH = h + padTop + padBottom;
          const frameOffsetY = (padTop - padBottom) * 0.5;

          photoMesh.geometry.dispose();
          photoMesh.geometry = new THREE.PlaneGeometry(w, h);
          photoMesh.position.set(0, 0, 0.05);

          frameMesh.geometry.dispose();
          frameMesh.geometry = new THREE.BoxGeometry(frameW, frameH, 0.07);
          frameMesh.position.set(0, frameOffsetY, 0);

          goldTrim.geometry.dispose();
          goldTrim.geometry = new THREE.BoxGeometry(frameW + 0.12, frameH + 0.12, 0.04);
          goldTrim.position.set(0, frameOffsetY, -0.02);

          const pm = photoMeshes[idx];
          if (pm) pm.halfH = (frameH + 0.12) * 0.5 - frameOffsetY;
        });

        const captionEl = document.querySelector(`.photo-float-caption[data-idx="${idx}"]`);
        photoMeshes.push({
          group,
          cfg: p,
          idx,
          halfH: 2.51,
          captionEl,
          state: "waiting",
          targetPos: new THREE.Vector3(initX, -24, 3),
          targetRot: new THREE.Euler(0, 0, 0),
          targetScale: 1
        });
      });

      const bubblesLayer = document.getElementById("bubbles-layer");
      CFG.cutouts.filter((c) => c.enabled).forEach((c, idx) => {
        const group = new THREE.Group();
        const mat = new THREE.MeshStandardMaterial({
          map: createCutoutTex(c.emoji || "✨"),
          transparent: true,
          alphaTest: 0.08,
          side: THREE.DoubleSide,
          roughness: 0.35
        });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0), mat);
        group.add(mesh);
        group.position.set((idx - 1) * 5, -26, 4);
        scene.add(group);

        loader.load(c.image, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          mat.map = tex;
          mat.needsUpdate = true;
          const asp = tex.image.width / tex.image.height || 1;
          mesh.geometry.dispose();
          mesh.geometry = new THREE.PlaneGeometry(3.1 * asp, 3.1);
        });

        const tag = document.createElement("div");
        tag.className = "cutout-bubble hidden";
        tag.textContent = c.message;
        bubblesLayer.appendChild(tag);

        cutoutMeshes.push({
          group,
          cfg: c,
          idx,
          state: "waiting",
          animProgress: 0,
          tag,
          targetPos: new THREE.Vector3((idx - 1) * 5, -26, 4),
          targetRot: new THREE.Euler(0, 0, 0),
          targetScale: 1
        });
      });

      window.addEventListener("resize", () => {
        const m = getResponsive3DMetrics();
        camera.fov = m.fov;
        camera.aspect = m.aspect;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(m.w, m.h);
        if (realMoonMesh) {
          realMoonMesh.position.set(m.moonPos.x, m.moonPos.y, m.moonPos.z);
          realMoonMesh.scale.setScalar(m.moonScale);
        }
        if (moonHaloSprite) {
          moonHaloSprite.position.set(m.moonPos.x, m.moonPos.y, m.moonPos.z - 1.2);
        }
        sync3DWithScroll();
      });

      animateScene();
    }

    function deepMerge(target, source) {
      if (!source || typeof source !== "object") return target;
      Object.keys(source).forEach((key) => {
        const val = source[key];
        if (Array.isArray(val)) {
          target[key] = val;
        } else if (val && typeof val === "object" && !Array.isArray(target[key])) {
          target[key] = deepMerge(target[key] || {}, val);
        } else if (val !== undefined) {
          target[key] = val;
        }
      });
      return target;
    }

    document.addEventListener("DOMContentLoaded", async () => {
      try {
        const res = await fetch("config.json", { cache: "no-store" });
        if (res.ok) {
          const externalCfg = await res.json();
          deepMerge(CFG, externalCfg);
        }
      } catch (_) {}

      applyTheme((CFG.meta && CFG.meta.defaultTheme) || "lunarRose");
      initCurtainStage();
      buildHUD();
      buildPrintKeepsake();
      initConstantGlowEmojis();
      initThemeSwitcher();
      initSealedEnvelope();
      initLuxuryGoldCursor();
      bindEvents();
      try {
        if (window.THREE) {
          init3DSpaceWorld();
          realisticCake3D = initRealistic3DCakeStage();
        }
      } catch (e) {
        console.warn("WebGL initialization notice:", e);
      }
    });

    // =========================================================================
    // ULTRA-REALISTIC 3D BIRTHDAY CAKE + DUAL MICROPHONE & CLICK CANDLE BLOWING
    // =========================================================================
    function initRealistic3DCakeStage() {
      const canvas = document.getElementById("cake-3d-canvas");
      const blowBtn = document.getElementById("blow-candles-btn");
      const tapHintBtn = document.getElementById("tap-candles-hint-btn");
      const micBadge = document.getElementById("mic-listening-badge");
      const statusEl = document.getElementById("cake-blow-status");
      const wishBox = document.getElementById("wish-box");
      const relightBtn = document.getElementById("relight-candles-btn");
      if (!canvas || !window.THREE) return null;

      const cakeRenderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      cakeRenderer.setClearColor(0x000000, 0);
      cakeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      cakeRenderer.shadowMap.enabled = true;
      cakeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
      cakeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      cakeRenderer.toneMappingExposure = 1.15;

      const cakeScene = new THREE.Scene();
      const cakeCam = new THREE.PerspectiveCamera(36, 1.5, 0.1, 60);
      cakeCam.position.set(0, 3.85, 7.2);
      cakeCam.lookAt(0, 1.25, 0);

      const cakeRaycaster = new THREE.Raycaster();
      const cakePointer = new THREE.Vector2();

      // Cinematic Lighting
      cakeScene.add(new THREE.AmbientLight(0xdce6ff, 0.42));

      const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.65);
      keyLight.position.set(4.5, 8.5, 5.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      cakeScene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x9bb8ff, 0.65);
      rimLight.position.set(-5.0, 4.0, -4.5);
      cakeScene.add(rimLight);

      const candleGlowLight = new THREE.PointLight(0xffb44c, 2.8, 12, 1.6);
      candleGlowLight.position.set(0, 3.35, 0.35);
      cakeScene.add(candleGlowLight);

      const createFrostingTextures = (baseHex, highlightHex, shadowHex) => {
        const c = document.createElement("canvas");
        c.width = 512; c.height = 512;
        const g = c.getContext("2d");
        g.fillStyle = baseHex;
        g.fillRect(0, 0, 512, 512);

        const b = document.createElement("canvas");
        b.width = 512; b.height = 512;
        const bg = b.getContext("2d");
        bg.fillStyle = "#808080";
        bg.fillRect(0, 0, 512, 512);

        for (let y = 0; y < 512; y += 8) {
          g.strokeStyle = y % 16 === 0 ? highlightHex : shadowHex;
          g.lineWidth = 3.5;
          g.beginPath();
          for (let x = 0; x <= 512; x += 32) {
            const wy = y + Math.sin(x * 0.045 + y * 0.1) * 2.2;
            if (x === 0) g.moveTo(x, wy);
            else g.lineTo(x, wy);
          }
          g.stroke();

          bg.strokeStyle = y % 16 === 0 ? "#9e9e9e" : "#646464";
          bg.lineWidth = 3.5;
          bg.beginPath();
          for (let x = 0; x <= 512; x += 32) {
            const wy = y + Math.sin(x * 0.045 + y * 0.1) * 2.2;
            if (x === 0) bg.moveTo(x, wy);
            else bg.lineTo(x, wy);
          }
          bg.stroke();
        }

        const map = new THREE.CanvasTexture(c);
        map.colorSpace = THREE.SRGBColorSpace;
        map.wrapS = map.wrapT = THREE.RepeatWrapping;
        const bump = new THREE.CanvasTexture(b);
        bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
        return { map, bump };
      };

      const chocoTex = createFrostingTextures("#3c1f16", "rgba(92,50,36,0.45)", "rgba(28,12,8,0.45)");
      const creamTex = createFrostingTextures("#f7ebd9", "rgba(255,252,246,0.6)", "rgba(220,198,168,0.45)");

      const cakeRoot = new THREE.Group();
      cakeScene.add(cakeRoot);

      // Porcelain & Gold-Rimmed Cake Stand
      const standMat = new THREE.MeshStandardMaterial({ color: 0xfcfaf7, roughness: 0.22, metalness: 0.08 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6c15a, roughness: 0.24, metalness: 0.88 });

      const platter = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.42, 0.14, 64), standMat);
      platter.position.y = 0.08;
      platter.receiveShadow = true;
      cakeRoot.add(platter);

      const platterGoldRim = new THREE.Mesh(new THREE.TorusGeometry(2.53, 0.035, 16, 64), goldMat);
      platterGoldRim.rotation.x = Math.PI / 2;
      platterGoldRim.position.y = 0.13;
      cakeRoot.add(platterGoldRim);

      // Bottom Tier (Rich Chocolate Ganache)
      const bottomMat = new THREE.MeshStandardMaterial({
        map: chocoTex.map,
        bumpMap: chocoTex.bump,
        bumpScale: 0.035,
        roughness: 0.56,
        metalness: 0.04
      });
      const bottomTier = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 1.96, 1.08, 64), bottomMat);
      bottomTier.position.y = 0.68;
      bottomTier.castShadow = true;
      bottomTier.receiveShadow = true;
      cakeRoot.add(bottomTier);

      for (let i = 0; i < 36; i++) {
        const a = (Math.PI * 2 * i) / 36;
        const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), goldMat);
        pearl.position.set(Math.cos(a) * 1.98, 0.2, Math.sin(a) * 1.98);
        cakeRoot.add(pearl);
      }

      // Top Tier (Velvety Vanilla Buttercream)
      const topMat = new THREE.MeshStandardMaterial({
        map: creamTex.map,
        bumpMap: creamTex.bump,
        bumpScale: 0.03,
        roughness: 0.5,
        metalness: 0.02
      });
      const topTier = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.4, 0.94, 64), topMat);
      topTier.position.y = 1.68;
      topTier.castShadow = true;
      topTier.receiveShadow = true;
      cakeRoot.add(topTier);

      for (let i = 0; i < 28; i++) {
        const a = (Math.PI * 2 * i) / 28;
        const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 16), goldMat);
        pearl.position.set(Math.cos(a) * 1.42, 1.24, Math.sin(a) * 1.42);
        cakeRoot.add(pearl);
      }

      const topGoldFiligree = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.026, 16, 64), goldMat);
      topGoldFiligree.rotation.x = Math.PI / 2;
      topGoldFiligree.position.y = 2.15;
      cakeRoot.add(topGoldFiligree);

      // Realistic Teardrop Flame Texture
      const createFlameTex = () => {
        const c = document.createElement("canvas");
        c.width = 128; c.height = 192;
        const g = c.getContext("2d");
        const grad = g.createRadialGradient(64, 132, 6, 64, 112, 62);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.28, "rgba(255, 244, 175, 0.96)");
        grad.addColorStop(0.62, "rgba(255, 164, 48, 0.72)");
        grad.addColorStop(0.88, "rgba(235, 72, 24, 0.25)");
        grad.addColorStop(1, "rgba(235, 72, 24, 0)");
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(64, 14);
        g.bezierCurveTo(106, 78, 108, 152, 64, 176);
        g.bezierCurveTo(20, 152, 22, 78, 64, 14);
        g.fill();
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };
      const flameTex = createFlameTex();

      const createSmokeTex = () => {
        const c = document.createElement("canvas");
        c.width = 96; c.height = 96;
        const g = c.getContext("2d");
        const grad = g.createRadialGradient(48, 48, 4, 48, 48, 44);
        grad.addColorStop(0, "rgba(232, 236, 246, 0.48)");
        grad.addColorStop(0.55, "rgba(205, 212, 226, 0.2)");
        grad.addColorStop(1, "rgba(205, 212, 226, 0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, 96, 96);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };
      const smokeTex = createSmokeTex();

      // 3 Lit Wax Candles with Individual Click Hitboxes & Independent Flame Physics
      const candleCoords = [
        { x: 0, z: 0.16, h: 0.8 },
        { x: -0.48, z: -0.18, h: 0.72 },
        { x: 0.48, z: -0.18, h: 0.72 }
      ];
      const candles = [];
      const hitboxes = [];
      const smokeParticles = [];
      const goldenStarParticles = [];
      const waxMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.36, metalness: 0.02 });
      const stripeMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.28, metalness: 0.85 });
      const wickMat = new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.9 });

      candleCoords.forEach((cc, idx) => {
        const cGroup = new THREE.Group();
        cGroup.position.set(cc.x, 2.15, cc.z);

        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.062, cc.h, 24), waxMat);
        body.position.y = cc.h / 2;
        body.castShadow = true;
        cGroup.add(body);

        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 10, 24), stripeMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = cc.h * 0.55;
        cGroup.add(ring);

        const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.11, 10), wickMat);
        wick.position.y = cc.h + 0.05;
        cGroup.add(wick);

        const flamePivot = new THREE.Group();
        flamePivot.position.y = cc.h + 0.095;
        const flameSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: flameTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 1
          })
        );
        flameSprite.position.y = 0.145;
        flameSprite.scale.set(0.24, 0.36, 1);
        flamePivot.add(flameSprite);
        cGroup.add(flamePivot);

        const hitMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.24, cc.h + 0.52, 12),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        hitMesh.position.y = (cc.h + 0.52) / 2;
        hitMesh.userData = { candleIdx: idx };
        cGroup.add(hitMesh);
        hitboxes.push(hitMesh);

        cakeRoot.add(cGroup);
        candles.push({
          idx,
          group: cGroup,
          flamePivot,
          flameSprite,
          wickTopY: 2.15 + cc.h + 0.1,
          x: cc.x,
          z: cc.z,
          phase: idx * 1.37,
          state: "lit",
          extinguishProgress: 0,
          bend: 0,
          smokeCooldown: 0
        });
      });

      let allExtinguished = false;
      let wishSequenceStarted = false;
      let micStream = null;
      let micAudioCtx = null;
      let micAnalyser = null;
      let micActive = false;
      let micBlowLevel = 0;

      function stopMicrophone() {
        micActive = false;
        micBlowLevel = 0;
        if (micBadge) micBadge.classList.add("hidden");
        if (micStream) {
          micStream.getTracks().forEach((tr) => tr.stop());
          micStream = null;
        }
        if (micAudioCtx) {
          micAudioCtx.close().catch(() => {});
          micAudioCtx = null;
        }
        micAnalyser = null;
      }

      function spawnWickSmoke(candle, burstCount = 14) {
        for (let i = 0; i < burstCount; i++) {
          const sp = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: smokeTex,
              transparent: true,
              opacity: 0.45,
              depthWrite: false
            })
          );
          sp.position.set(
            candle.x + (Math.random() - 0.5) * 0.04,
            candle.wickTopY + Math.random() * 0.08,
            candle.z + (Math.random() - 0.5) * 0.04
          );
          const initScale = 0.14 + Math.random() * 0.08;
          sp.scale.set(initScale, initScale, 1);
          cakeRoot.add(sp);
          smokeParticles.push({
            sprite: sp,
            vx: (Math.random() - 0.5) * 0.0045,
            vy: 0.009 + Math.random() * 0.006,
            vz: (Math.random() - 0.5) * 0.0045,
            curlPhase: Math.random() * Math.PI * 2,
            life: 0,
            maxLife: 115 + Math.floor(Math.random() * 45)
          });
        }
      }

      function launchWishToStars() {
        const starTex = createFlameTex();
        for (let i = 0; i < 56; i++) {
          const sp = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: starTex,
              color: i % 2 === 0 ? 0xffe4b5 : 0xf5d98b,
              transparent: true,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              opacity: 0.95
            })
          );
          const angle = (Math.PI * 2 * i) / 56;
          const rad = 0.25 + Math.random() * 0.95;
          sp.position.set(Math.cos(angle) * rad, 2.35 + Math.random() * 0.35, Math.sin(angle) * rad);
          const sc = 0.14 + Math.random() * 0.14;
          sp.scale.set(sc, sc, 1);
          cakeRoot.add(sp);
          goldenStarParticles.push({
            sprite: sp,
            angle,
            radius: rad,
            angularVel: 0.045 + Math.random() * 0.03,
            vy: 0.022 + Math.random() * 0.022,
            life: 0,
            maxLife: 135 + Math.floor(Math.random() * 35)
          });
        }

        setTimeout(() => {
          if (wishBox) {
            wishBox.classList.remove("hidden");
            requestAnimationFrame(() => wishBox.classList.add("is-visible"));
          }
        }, 550);
      }

      function checkAllCandlesCompletion() {
        if (allExtinguished) return;
        const done = candles.every((c) => c.state === "out");
        if (!done) return;

        allExtinguished = true;
        candlesLit = false;
        stopMicrophone();
        if (blowBtn) blowBtn.disabled = true;
        if (statusEl) statusEl.textContent = "All candles extinguished — sending your wish to the stars...";

        if (!wishSequenceStarted) {
          wishSequenceStarted = true;
          setTimeout(() => {
            if (statusEl) statusEl.textContent = "";
            launchWishToStars();
          }, 1500);
        }
      }

      function extinguishSingleCandle(idx) {
        const c = candles[idx];
        if (!c || c.state !== "lit") return;
        c.state = "extinguishing";
        c.extinguishProgress = 0;
        spawnWickSmoke(c, 16);

        const remaining = candles.filter((item) => item.state === "lit").length;
        if (remaining > 0 && statusEl) {
          statusEl.textContent = `${remaining} candle${remaining === 1 ? "" : "s"} left — keep blowing or tap the remaining flames!`;
        }
      }

      async function startMicrophoneBlowDetection() {
        if (allExtinguished) return;
        if (micActive) {
          stopMicrophone();
          if (statusEl) statusEl.textContent = "Microphone paused. Click 'Blow Candles' or tap any candle.";
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          if (statusEl) statusEl.textContent = "Microphone unavailable on this browser — tap each candle directly to blow it out!";
          return;
        }
        try {
          if (statusEl) statusEl.textContent = "Requesting microphone access...";
          micStream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false }
          });
          const AC = window.AudioContext || window.webkitAudioContext;
          micAudioCtx = new AC();
          const source = micAudioCtx.createMediaStreamSource(micStream);
          const lowpass = micAudioCtx.createBiquadFilter();
          lowpass.type = "lowpass";
          lowpass.frequency.value = 340;
          micAnalyser = micAudioCtx.createAnalyser();
          micAnalyser.fftSize = 512;
          source.connect(lowpass);
          lowpass.connect(micAnalyser);

          micActive = true;
          if (micBadge) micBadge.classList.remove("hidden");
          if (statusEl) statusEl.textContent = "";

          const dataArr = new Uint8Array(micAnalyser.frequencyBinCount);
          let blowAcc = 0;

          const monitorBlow = () => {
            if (!micActive || allExtinguished || !micAnalyser) return;
            micAnalyser.getByteTimeDomainData(dataArr);
            let sumSq = 0;
            for (let i = 0; i < dataArr.length; i++) {
              const norm = (dataArr[i] - 128) / 128;
              sumSq += norm * norm;
            }
            const rms = Math.sqrt(sumSq / dataArr.length);
            micBlowLevel = Math.min(1, Math.max(0, (rms - 0.03) * 8.5));

            if (rms > 0.055) {
              blowAcc += rms * 1.45;
              if (blowAcc > 0.72) {
                blowAcc = 0;
                const litCandles = candles.filter((c) => c.state === "lit");
                if (litCandles.length > 0) {
                  const pick = litCandles[Math.floor(Math.random() * litCandles.length)];
                  extinguishSingleCandle(pick.idx);
                }
              }
            } else {
              blowAcc = Math.max(0, blowAcc - 0.035);
            }
            requestAnimationFrame(monitorBlow);
          };
          requestAnimationFrame(monitorBlow);
        } catch (_) {
          stopMicrophone();
          if (statusEl) statusEl.textContent = "Microphone access denied — tap each candle directly to extinguish it!";
        }
      }

      if (blowBtn) blowBtn.addEventListener("click", startMicrophoneBlowDetection);
      if (tapHintBtn) {
        tapHintBtn.addEventListener("click", () => {
          if (allExtinguished) return;
          const litCandles = candles.filter((c) => c.state === "lit");
          if (litCandles.length > 0) {
            extinguishSingleCandle(litCandles[0].idx);
          }
        });
      }

      canvas.addEventListener("pointerdown", (e) => {
        if (allExtinguished) return;
        const rect = canvas.getBoundingClientRect();
        cakePointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        cakePointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        cakeRaycaster.setFromCamera(cakePointer, cakeCam);
        const hits = cakeRaycaster.intersectObjects(hitboxes, false);
        if (hits.length > 0) {
          extinguishSingleCandle(hits[0].object.userData.candleIdx);
        }
      });

      if (relightBtn) {
        relightBtn.addEventListener("click", () => {
          stopMicrophone();
          allExtinguished = false;
          wishSequenceStarted = false;
          candlesLit = true;
          if (blowBtn) blowBtn.disabled = false;
          if (statusEl) statusEl.textContent = "";
          if (wishBox) {
            wishBox.classList.remove("is-visible");
            wishBox.classList.add("hidden");
          }
          candles.forEach((c) => {
            c.state = "lit";
            c.extinguishProgress = 0;
            c.bend = 0;
            c.flamePivot.rotation.set(0, 0, 0);
            c.flameSprite.opacity = 1;
            c.flameSprite.scale.set(0.24, 0.36, 1);
          });
        });
      }

      function resize() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        cakeCam.aspect = rect.width / rect.height;
        cakeCam.updateProjectionMatrix();
        cakeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        cakeRenderer.setSize(rect.width, rect.height, false);
      }
      window.addEventListener("resize", resize);
      resize();

      function animateCake() {
        requestAnimationFrame(animateCake);
        const t = performance.now() * 0.001;
        cakeRoot.rotation.y = Math.sin(t * 0.38) * 0.14;

        let litRatioSum = 0;
        candles.forEach((c) => {
          if (c.state === "lit") {
            const targetBend = micBlowLevel * 0.62;
            c.bend += (targetBend - c.bend) * 0.18;
            const flickerSpeed = 9 + micBlowLevel * 22;
            const flicker = Math.sin(t * flickerSpeed + c.phase) * (0.04 + micBlowLevel * 0.08);
            const sway = Math.cos(t * (6.5 + micBlowLevel * 14) + c.phase) * (0.05 + micBlowLevel * 0.16);

            c.flamePivot.rotation.z = sway - c.bend * 0.85;
            c.flamePivot.rotation.x = -c.bend * 0.65;
            const shrink = 1 - micBlowLevel * 0.25;
            c.flameSprite.scale.set((0.24 + flicker * 0.35) * shrink, (0.36 + flicker) * shrink, 1);
            c.flameSprite.material.opacity = 0.95;
            litRatioSum += 1;
          } else if (c.state === "extinguishing") {
            c.extinguishProgress = Math.min(1, c.extinguishProgress + 0.045);
            const p = c.extinguishProgress;
            const rapidFlicker = Math.sin(t * 48 + c.phase) * 0.18 * (1 - p);
            c.flamePivot.rotation.z = -0.45 * p + rapidFlicker;
            c.flamePivot.rotation.x = -0.35 * p;
            const rem = Math.max(0.001, 1 - p);
            c.flameSprite.scale.set(0.24 * rem, 0.36 * rem, 1);
            c.flameSprite.material.opacity = rem;
            litRatioSum += rem;

            c.smokeCooldown++;
            if (c.smokeCooldown % 4 === 0) spawnWickSmoke(c, 2);

            if (p >= 1) {
              c.state = "out";
              c.flameSprite.material.opacity = 0;
              checkAllCandlesCompletion();
            }
          }
        });

        const litRatio = litRatioSum / candles.length;
        candleGlowLight.intensity = litRatio > 0
          ? (2.45 + Math.sin(t * 11) * 0.28) * litRatio
          : 0;

        for (let i = smokeParticles.length - 1; i >= 0; i--) {
          const sp = smokeParticles[i];
          sp.life++;
          const curl = Math.sin(sp.life * 0.07 + sp.curlPhase) * 0.005;
          sp.sprite.position.x += sp.vx + curl;
          sp.sprite.position.y += sp.vy;
          sp.sprite.position.z += sp.vz;
          const grow = 1 + (sp.life / sp.maxLife) * 2.1;
          sp.sprite.scale.set(0.16 * grow, 0.16 * grow, 1);
          sp.sprite.material.opacity = Math.max(0, 0.42 * (1 - sp.life / sp.maxLife));
          if (sp.life >= sp.maxLife) {
            cakeRoot.remove(sp.sprite);
            sp.sprite.material.dispose();
            smokeParticles.splice(i, 1);
          }
        }

        for (let i = goldenStarParticles.length - 1; i >= 0; i--) {
          const gp = goldenStarParticles[i];
          gp.life++;
          gp.angle += gp.angularVel;
          gp.radius *= 0.992;
          gp.sprite.position.x = Math.cos(gp.angle) * gp.radius;
          gp.sprite.position.z = Math.sin(gp.angle) * gp.radius;
          gp.sprite.position.y += gp.vy;
          gp.sprite.material.opacity = Math.max(0, 1 - gp.life / gp.maxLife);
          if (gp.life >= gp.maxLife) {
            cakeRoot.remove(gp.sprite);
            gp.sprite.material.dispose();
            goldenStarParticles.splice(i, 1);
          }
        }

        cakeRenderer.render(cakeScene, cakeCam);
      }
      requestAnimationFrame(animateCake);

      return { resize };
    }

    function animateScene() {
      requestAnimationFrame(animateScene);
      const t = performance.now() * 0.001;

      const m = getResponsive3DMetrics();
      const camX = Math.sin(camOrbit.yaw) * (m.isMobile ? 4.2 : 7.8);
      const camY = 0.8 + camOrbit.pitch * (m.isMobile ? 2.6 : 4.5);
      camera.position.x += (camX - camera.position.x) * 0.06;
      camera.position.y += (camY - camera.position.y) * 0.06;
      camera.position.z += (m.camZ - camera.position.z) * 0.08;
      camera.lookAt(0, 0, -12);

      if (realMoonMesh) {
        realMoonMesh.rotation.y = -0.55 + t * 0.035;
      }
      if (moonHaloSprite) {
        const pulse = m.moonHaloBase + Math.sin(t * 1.4) * (m.moonHaloBase * 0.032);
        moonHaloSprite.scale.set(pulse, pulse, 1);
      }

      deepStarLayers.forEach((layer) => {
        layer.rotation.y = -t * layer.userData.rotSpeed;
      });

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.line.position.x += st.vx;
        st.line.position.y += st.vy;
        st.life--;
        st.line.material.opacity = Math.max(0, st.life / 42);
        if (st.life <= 0) {
          scene.remove(st.line);
          st.line.geometry.dispose();
          st.line.material.dispose();
          shootingStars.splice(i, 1);
        }
      }

      photoMeshes.forEach((item) => {
        const hover = (item.state === "active" || item.state === "collage")
          ? Math.sin(t * 2.2 + item.idx * 1.15) * (item.state === "collage" ? 0.18 : 0.16)
          : 0;
        const swayZ = item.state === "collage"
          ? Math.sin(t * 1.5 + item.idx * 0.9) * 0.055
          : 0;

        item.group.position.x += (item.targetPos.x - item.group.position.x) * 0.075;
        item.group.position.y += ((item.targetPos.y + hover) - item.group.position.y) * 0.075;
        item.group.position.z += (item.targetPos.z - item.group.position.z) * 0.075;

        item.group.rotation.x += (item.targetRot.x - item.group.rotation.x) * 0.08;
        item.group.rotation.y += (item.targetRot.y - item.group.rotation.y) * 0.08;
        item.group.rotation.z += ((item.targetRot.z + swayZ) - item.group.rotation.z) * 0.08;

        const sc = item.group.scale.x + (item.targetScale - item.group.scale.x) * 0.08;
        item.group.scale.set(sc, sc, sc);

        if (item.captionEl) {
          if (item.state === "active") {
            const botPt = item.group.position.clone();
            botPt.y -= (item.halfH || 2.5) * sc;
            botPt.project(camera);
            const screenX = (botPt.x * 0.5 + 0.5) * m.w;
            const rawBottomY = (-botPt.y * 0.5 + 0.5) * m.h;
            const capH = item.captionEl.offsetHeight || 115;
            const maxTop = m.h - capH - (m.isMobile ? 76 : 86);
            const topY = Math.max(84, Math.min(maxTop, rawBottomY + 22));
            item.captionEl.style.left = `${screenX}px`;
            item.captionEl.style.transform = `translate3d(-50%, ${topY}px, 0)`;
            item.captionEl.classList.add("visible");
          } else {
            item.captionEl.classList.remove("visible");
          }
        }
      });

      cutoutMeshes.forEach((c) => {
        if (c.state === "entrance") {
          c.animProgress = Math.min(1, c.animProgress + 0.028);
          const p = c.animProgress;
          const anim = c.cfg.entranceAnim || "comet-tail";
          const sideX = m.isMobile ? (c.idx % 2 === 0 ? -1.45 : 1.45) : (c.idx % 2 === 0 ? -4.2 : 4.2);
          const restY = m.isMobile ? 2.6 : 1.8;
          const arcSpread = m.isMobile ? 2.4 : 5.5;

          if (anim === "comet-tail") {
            const arc = (1 - p) * Math.PI * 1.4;
            c.targetPos.set(sideX + Math.cos(arc) * (1 - p) * arcSpread, restY + Math.sin(arc) * (1 - p) * 1.8, 3.4);
            c.targetRot.set(0, (1 - p) * Math.PI * 2, Math.sin(t * 2.5) * 0.06);
          } else if (anim === "crown-drop") {
            c.targetPos.set(sideX, restY + (1 - p) * 5.2, 3.4);
            c.targetRot.set((1 - p) * -0.6, (1 - p) * Math.PI, 0);
          } else {
            c.targetPos.set(sideX + (1 - p) * arcSpread, restY + Math.sin(t * 2.3) * 0.2, 3.4);
            c.targetRot.set(0, (1 - p) * -Math.PI * 1.5, -0.05);
          }
          c.targetScale = m.cutoutActiveScale;
          c.tag.classList.remove("hidden");
        } else if (c.state === "docked") {
          const rp = c.cfg.ringPos || { x: (c.idx - 1) * 12, y: 8.5, z: -26, rot: 0.1 };
          c.targetPos.set(rp.x * m.ringSpreadX, rp.y * m.ringSpreadY, rp.z);
          c.targetRot.set(0, 0, rp.rot);
          c.targetScale = m.cutoutRingScale;
          c.tag.classList.add("hidden");
        } else {
          c.targetPos.set((c.idx - 1) * (m.isMobile ? 2.2 : 4.5), -34, 2);
          c.targetRot.set(0, 0, 0);
          c.targetScale = 0.65;
          c.tag.classList.add("hidden");
        }

        c.group.position.x += (c.targetPos.x - c.group.position.x) * 0.075;
        c.group.position.y += (c.targetPos.y - c.group.position.y) * 0.075;
        c.group.position.z += (c.targetPos.z - c.group.position.z) * 0.075;

        c.group.rotation.x += (c.targetRot.x - c.group.rotation.x) * 0.08;
        c.group.rotation.y += (c.targetRot.y - c.group.rotation.y) * 0.08;
        c.group.rotation.z += (c.targetRot.z - c.group.rotation.z) * 0.08;

        const sc = c.group.scale.x + (c.targetScale - c.group.scale.x) * 0.08;
        c.group.scale.set(sc, sc, sc);

        if (c.state === "entrance") {
          const topPt = c.group.position.clone();
          topPt.y += m.isMobile ? 1.3 : 1.75;
          topPt.project(camera);
          const rawLeft = (topPt.x * 0.5 + 0.5) * m.w;
          const rawTop = (-topPt.y * 0.5 + 0.5) * m.h;
          const clampedLeft = Math.max(95, Math.min(m.w - 95, rawLeft));
          const clampedTop = Math.max(58, Math.min(m.h - 90, rawTop));
          c.tag.style.left = `${clampedLeft}px`;
          c.tag.style.top = `${clampedTop}px`;
        }
      });

      renderer.render(scene, camera);
    }

    function sync3DWithScroll() {
      const m = getResponsive3DMetrics();
      const vh = m.h;

      const heroBlurEl = document.getElementById("hero-bg-blur");
      if (heroBlurEl && !heroBlurEl.classList.contains("hidden")) {
        const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, vh * 0.72)));
        const eased = 1 - Math.pow(progress, 1.35);
        heroBlurEl.style.opacity = String(eased);
        const blurPx = (22 * eased).toFixed(1);
        heroBlurEl.style.backdropFilter = `blur(${blurPx}px) saturate(${100 + Math.round(50 * eased)}%)`;
        heroBlurEl.style.webkitBackdropFilter = `blur(${blurPx}px) saturate(${100 + Math.round(50 * eased)}%)`;
      }

      if (!photoMeshes.length) return;

      const finaleEl = document.getElementById("queen-finale-stage");
      const finaleRect = finaleEl.getBoundingClientRect();
      const enteringFinale = finaleRect.top < vh * 0.65;

      const zoneNodes = Array.from(document.querySelectorAll(".photo-zone"));
      const screenCenterY = vh * 0.52;
      let activeIdx = -1;
      let bestDist = Infinity;

      const zoneMetrics = zoneNodes.map((z) => {
        const idx = Number(z.dataset.idx);
        const rect = z.getBoundingClientRect();
        const zoneMid = (rect.top + rect.bottom) * 0.5;
        const inBand = rect.top < vh * 0.68 && rect.bottom > vh * 0.28;
        const dist = Math.abs(zoneMid - screenCenterY);
        if (inBand && dist < bestDist) {
          bestDist = dist;
          activeIdx = idx;
        }
        return { idx, rect };
      });

      document.querySelectorAll(".cutout-zone").forEach((cz) => {
        const idx = Number(cz.dataset.cutoutIdx);
        const c = cutoutMeshes[idx];
        if (!c) return;
        const r = cz.getBoundingClientRect();

        if (enteringFinale || activeIdx !== -1) {
          if (r.top < vh * 0.5) c.state = "docked";
          else c.state = "waiting";
          c.tag.classList.add("hidden");
          return;
        }

        if (r.top < vh * 0.78 && r.bottom > vh * 0.22) {
          if (c.state !== "entrance") {
            c.state = "entrance";
            c.animProgress = 0;
          }
        } else if (r.bottom <= vh * 0.22) {
          c.state = "docked";
        } else {
          c.state = "waiting";
        }
      });

      if (enteringFinale) {
        finaleEl.classList.add("active");
        zoneNodes.forEach((zn) => zn.classList.remove("is-active"));
        cutoutMeshes.forEach((c) => { c.state = "docked"; });

        if (!isInFinale) {
          isInFinale = true;
          FireworksFestival.setFinaleMode(true);
          FireworksFestival.celebrateBurst(3);
        }

        const scrapbookSlots = m.isMobile ? [
          { x: -1.62, y:  3.45, z: 3.1, rx:  0.04, ry:  0.08, rz:  0.22 },
          { x:  0.02, y:  3.75, z: 3.5, rx:  0.03, ry: -0.04, rz: -0.11 },
          { x:  1.66, y:  3.40, z: 3.9, rx:  0.04, ry: -0.08, rz: -0.24 },
          { x: -1.66, y: -3.05, z: 3.3, rx: -0.04, ry:  0.08, rz: -0.20 },
          { x: -0.02, y: -3.35, z: 3.7, rx: -0.03, ry:  0.04, rz:  0.13 },
          { x:  1.64, y: -3.00, z: 4.1, rx: -0.04, ry: -0.08, rz:  0.23 }
        ] : [
          { x: -5.6, y:  2.55, z: 3.0, rx:  0.04, ry:  0.14, rz:  0.24 },
          { x:  5.5, y:  2.65, z: 3.2, rx:  0.04, ry: -0.14, rz: -0.22 },
          { x: -4.4, y:  0.25, z: 3.6, rx:  0.01, ry:  0.10, rz: -0.16 },
          { x:  4.5, y:  0.15, z: 3.8, rx:  0.01, ry: -0.10, rz:  0.18 },
          { x: -5.4, y: -2.25, z: 4.2, rx: -0.04, ry:  0.14, rz:  0.19 },
          { x:  5.6, y: -2.15, z: 4.4, rx: -0.04, ry: -0.14, rz: -0.25 }
        ];

        const sx = m.isTablet ? 0.78 : 1.0;
        const sy = m.isTablet ? 0.90 : 1.0;
        const cardScale = m.isMobile ? 0.76 : (m.isTablet ? 0.96 : 1.14);

        photoMeshes.forEach((item, idx) => {
          item.state = "collage";
          const s = scrapbookSlots[idx % scrapbookSlots.length];
          item.targetPos.set(s.x * sx, s.y * sy, s.z);
          item.targetRot.set(s.rx, s.ry, s.rz);
          item.targetScale = cardScale;
        });
        return;
      } else {
        isInFinale = false;
        FireworksFestival.setFinaleMode(false);
        finaleEl.classList.remove("active");
      }

      const verticalRingSlots = [
        { x: -16.5, y:  7.8, rot:  0.08 },
        { x:  16.5, y:  7.8, rot: -0.08 },
        { x: -17.2, y:  0.0, rot: -0.06 },
        { x:  17.2, y:  0.0, rot:  0.06 },
        { x: -16.5, y: -7.8, rot:  0.08 },
        { x:  16.5, y: -7.8, rot: -0.08 }
      ];

      zoneMetrics.forEach(({ idx, rect }) => {
        const item = photoMeshes[idx];
        const zoneEl = zoneNodes[idx];
        if (!item) return;

        if (idx === activeIdx) {
          if (zoneEl) zoneEl.classList.add("is-active");
          item.state = "active";
          item.targetPos.set(0, m.photoActiveY, m.photoActiveZ);
          item.targetRot.set(0.03, 0, 0);
          item.targetScale = m.photoActiveScale;
        } else if (rect.bottom <= vh * 0.52) {
          if (zoneEl) zoneEl.classList.remove("is-active");
          item.state = "docked";
          const vSlot = verticalRingSlots[idx % verticalRingSlots.length];
          item.targetPos.set(vSlot.x * m.ringSpreadX, vSlot.y * m.ringSpreadY, -28);
          item.targetRot.set(0, 0, vSlot.rot);
          item.targetScale = m.ringScale;
        } else {
          if (zoneEl) zoneEl.classList.remove("is-active");
          item.state = "waiting";
          item.targetPos.set(0, -24, m.photoActiveZ);
          item.targetRot.set(0, 0, 0);
          item.targetScale = m.photoActiveScale * 0.9;
        }
      });
    }

    function createPhotoFallbackTex(p) {
      const c = document.createElement("canvas");
      c.width = 400; c.height = 400;
      const g = c.getContext("2d");
      g.fillStyle = p.color || "#ff4d88";
      g.fillRect(0, 0, 400, 400);
      g.font = "120px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(p.emoji || "📸", 200, 175);
      g.fillStyle = "#ffffff"; g.font = "bold 24px sans-serif";
      g.fillText(p.era || "MEMORY", 200, 315);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function createCutoutTex(emoji) {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 256;
      const g = c.getContext("2d");
      g.fillStyle = "rgba(14, 18, 36, 0.94)";
      g.beginPath(); g.arc(128, 128, 110, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#e2c9a6"; g.lineWidth = 8; g.stroke();
      g.font = "110px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(emoji, 128, 134);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function bindEvents() {
      const form = document.getElementById("v-form");
      const input = document.getElementById("v-input");
      const err = document.getElementById("v-err");
      const box = document.getElementById("vault-box");
      const loadingScreen = document.getElementById("loading-screen");

      document.getElementById("v-hint-btn").addEventListener("click", () => {
        document.getElementById("v-hint").classList.toggle("hidden");
      });

      const unlockHandler = (e) => {
        if (e) e.preventDefault();
        const val = input.value.trim().toLowerCase();
        const ok = CFG.vault.passcodes.map((x) => x.trim().toLowerCase());
        if (ok.includes(val)) {
          const vaultScreen = document.getElementById("vault-overlay");
          vaultScreen.classList.add("unlocked");
          if (loadingScreen) loadingScreen.classList.remove("hidden");
          document.getElementById("theme-bar").classList.add("hidden");
          document.getElementById("dock").classList.add("hidden");

          setTimeout(() => {
            if (loadingScreen) loadingScreen.classList.add("hidden");
            vaultScreen.classList.add("hidden");
            document.getElementById("hero-bg-blur").classList.remove("hidden");
            document.getElementById("hud-layer").classList.remove("hidden");
            if (realisticCake3D && realisticCake3D.resize) realisticCake3D.resize();
            sync3DWithScroll();
            playHeroGoldenReveal();
            FireworksFestival.celebrateBurst(2);
          }, 1250);
        } else {
          err.textContent = CFG.vault.wrong;
          box.classList.remove("shake");
          void box.offsetWidth;
          box.classList.add("shake");
        }
      };

      form.addEventListener("submit", unlockHandler);
      document.getElementById("v-btn").addEventListener("click", unlockHandler);

      window.addEventListener("scroll", sync3DWithScroll, { passive: true });

      const spaceCanvas = document.getElementById("space-canvas");
      let startPt = { x: 0, y: 0 };

      window.addEventListener("pointerdown", (e) => {
        startPt = { x: e.clientX, y: e.clientY };
        if (e.target === spaceCanvas) {
          camOrbit.dragging = true;
          camOrbit.lastX = e.clientX;
          camOrbit.lastY = e.clientY;
        }
      });

      window.addEventListener("pointermove", (e) => {
        if (camOrbit.dragging) {
          const m = getResponsive3DMetrics();
          camOrbit.yaw = Math.max(-m.orbitYawMax, Math.min(m.orbitYawMax, camOrbit.yaw - (e.clientX - camOrbit.lastX) * 0.0045));
          camOrbit.pitch = Math.max(-m.orbitPitchMax, Math.min(m.orbitPitchMax, camOrbit.pitch + (e.clientY - camOrbit.lastY) * 0.0035));
          camOrbit.lastX = e.clientX;
          camOrbit.lastY = e.clientY;
        }
      });

      window.addEventListener("pointerup", (e) => {
        const dist = Math.hypot(e.clientX - startPt.x, e.clientY - startPt.y);
        camOrbit.dragging = false;
        if (dist > 10 || !raycaster || !camera) return;
        if (e.target && e.target.closest && e.target.closest("button, input, a, .photo-float-caption, .flip-card, .note-tile, .luxury-envelope, .sealed-letter-card, .modal-card, .dock, .theme-switcher-bar, .vault-medallion")) return;

        pointerVec.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointerVec.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(pointerVec, camera);
        const hits = raycaster.intersectObjects(clickable3D, false);

        if (hits.length > 0 && hits[0].object.userData.type === "photo") {
          openPhotoModal(hits[0].object.userData.data);
        }
      });

      document.getElementById("dock-play").addEventListener("click", () => {
        if (isPlaying) pauseMusic();
        else playMusic();
      });

      document.getElementById("dock-print").addEventListener("click", () => {
        buildPrintKeepsake();
        setTimeout(() => window.print(), 120);
      });

      const modal = document.getElementById("modal");
      document.getElementById("modal-close").addEventListener("click", () => modal.classList.add("hidden"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });
    }

    function startCounter(iso) {
      const t0 = new Date(iso).getTime();
      if (isNaN(t0)) return;
      const tick = () => {
        const d = Math.max(0, Date.now() - t0);
        document.getElementById("d-days").textContent = Math.floor(d / 86400000).toLocaleString();
        document.getElementById("d-hours").textContent = String(Math.floor((d / 3600000) % 24)).padStart(2, "0");
        document.getElementById("d-mins").textContent = String(Math.floor((d / 60000) % 60)).padStart(2, "0");
        document.getElementById("d-secs").textContent = String(Math.floor((d / 1000) % 60)).padStart(2, "0");
      };
      tick();
      setInterval(tick, 1000);
    }

    function playMusic() {
      const el = document.getElementById("bg-audio"), btn = document.getElementById("dock-play");
      el.play().then(() => { isPlaying = true; btn.textContent = CFG.music.pauseLabel; }).catch(() => {
        if (CFG.music.fallbackSynth) { startSynth(); isPlaying = true; btn.textContent = CFG.music.pauseLabel; }
      });
    }
    function pauseMusic() {
      document.getElementById("bg-audio").pause();
      if (synthTimer) { clearTimeout(synthTimer); synthTimer = null; }
      isPlaying = false;
      document.getElementById("dock-play").textContent = CFG.music.playLabel;
    }
    function startSynth() {
      if (synthTimer) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = audioCtx || new AC();
      const notes = [[261.63,0.35],[261.63,0.35],[293.66,0.7],[261.63,0.7],[349.23,0.7],[329.63,1.2],[261.63,0.35],[261.63,0.35],[293.66,0.7],[261.63,0.7],[392.00,0.7],[349.23,1.2]];
      let i = 0;
      const next = () => {
        const [f, d] = notes[i % notes.length], o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.frequency.value = f; g.gain.setValueAtTime(0.07, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + d);
        o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + d);
        i++; synthTimer = setTimeout(next, d * 650);
      };
      next();
    }

    function openPhotoModal(p) {
      document.getElementById("modal-body").innerHTML = `
        <span class="kicker">${esc(p.era)}</span>
        <div class="modal-photo-box">
          <img src="${esc(p.image)}" alt="${esc(p.caption)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="modal-photo-fallback" style="display:none;background:${esc(p.color || "#ff4d88")};">
            <div style="font-size:4rem;line-height:1;">${esc(p.emoji || "📸")}</div>
            <div style="font-weight:800;letter-spacing:0.14em;margin-top:0.65rem;">${esc(p.era)}</div>
          </div>
        </div>
        <h3 style="font-family:'Playfair Display',serif;font-style:italic;font-size:1.85rem;color:var(--gold);line-height:1.15;">${esc(p.caption)}</h3>
        <p style="margin-top:0.55rem;font-size:1rem;line-height:1.65;color:var(--pearl);">${esc(p.story)}</p>
      `;
      document.getElementById("modal").classList.remove("hidden");
    }
    function openNoteModal(n) {
      document.getElementById("modal-body").innerHTML = `<span class="kicker">${esc(n.tag)}</span><h3 style="font-family:'Playfair Display',serif;font-size:1.55rem;color:var(--gold);margin-bottom:0.6rem;">${esc(n.title)}</h3><p style="line-height:1.7;color:var(--muted);">${esc(n.message)}</p>`;
      document.getElementById("modal").classList.remove("hidden");
    }
    function esc(s) {
      return String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    }