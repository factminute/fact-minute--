/**
 * Fact Minute — Shared UI Components, Modals & Page Controllers
 * Pure Vanilla JS (ES6+), zero Node.js dependencies.
 */

window.FactMinuteUI = (() => {
  let activeReelTimer = null;
  let activeReelProgress = 0;
  let activeReelPaused = false;
  let activeReelPoints = [];

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderStars(rating, sizeClass = "w-4 h-4") {
    const r = Math.max(0, Math.min(5, Number(rating) || 0));
    let html = '<span class="inline-flex items-center gap-0.5 text-amber-400" aria-label="' + r + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      const filled = i <= r;
      html += `<svg class="${sizeClass} ${filled ? "text-amber-400 fill-amber-400" : "text-slate-600 fill-slate-700/40"}" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    }
    html += "</span>";
    return html;
  }

  function showToast(message, type = "success") {
    let toast = document.getElementById("fm-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "fm-toast";
      toast.className = "fm-toast fixed bottom-5 right-5 z-[110] max-w-sm px-4 py-3 rounded-xl fm-glass-strong shadow-2xl flex items-center gap-3 text-sm font-medium border";
      document.body.appendChild(toast);
    }
    const accent =
      type === "error"
        ? "border-rose-500/40 text-rose-200"
        : "border-amber-500/40 text-slate-100";
    const icon =
      type === "error"
        ? '<span class="w-2.5 h-2.5 rounded-full bg-rose-400 shrink-0"></span>'
        : '<span class="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0"></span>';

    toast.className = `fm-toast fixed bottom-5 right-5 z-[110] max-w-sm px-4 py-3 rounded-xl fm-glass-strong shadow-2xl flex items-center gap-3 text-sm font-medium border ${accent}`;
    toast.innerHTML = `${icon}<span>${escapeHtml(message)}</span>`;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  }

  /* -------------------- Animated Dark Backdrop -------------------- */
  function ensureAmbientBackdrop() {
    if (document.getElementById("fm-ambient-bg")) return;
    const bg = document.createElement("div");
    bg.id = "fm-ambient-bg";
    bg.className = "fm-ambient-bg";
    bg.innerHTML = `
      <img src="assets/images/hero-banner.jpg" alt="" class="fm-ambient-img" />
      <div class="fm-orb-amber"></div>
      <div class="fm-orb-cyan"></div>
      <div class="fm-orb-indigo"></div>
      <div class="fm-ambient-vignette"></div>
    `;
    document.body.prepend(bg);
  }

  /* -------------------- Live Sweeping Clock Engine -------------------- */
  let clockInterval = null;
  function startLiveClock() {
    function updateClocks() {
      const now = new Date();
      const sec = now.getSeconds();
      const min = now.getMinutes();
      const ms = now.getMilliseconds();
      const secDeg = (sec + ms / 1000) * 6;
      const minDeg = (min + sec / 60) * 6;

      // Update mini navbar clock
      const miniSec = document.getElementById("fm-mini-sec");
      const miniText = document.getElementById("fm-mini-clock-text");
      if (miniSec) miniSec.style.transform = `rotate(${secDeg}deg)`;
      if (miniText) miniText.textContent = `00:${String(sec).padStart(2, "0")}`;

      // Update hero & login large precision clocks
      document.querySelectorAll("[data-clock-sec]").forEach((el) => {
        el.style.transform = `rotate(${secDeg}deg)`;
      });
      document.querySelectorAll("[data-clock-min]").forEach((el) => {
        el.style.transform = `rotate(${minDeg}deg)`;
      });
      document.querySelectorAll("[data-clock-digital]").forEach((el) => {
        el.textContent = `00:${String(sec).padStart(2, "0")}s`;
      });
    }

    if (clockInterval) clearInterval(clockInterval);
    updateClocks();
    clockInterval = setInterval(updateClocks, 80);
  }

  /* -------------------- Advanced Tethered Login Gate -------------------- */
  function ensureLoginOverlay() {
    if (document.getElementById("fm-login-overlay")) return;
    const cfg = window.FACT_MINUTE_CONFIG;
    const overlay = document.createElement("div");
    overlay.id = "fm-login-overlay";
    overlay.className = "fm-login-overlay";
    overlay.innerHTML = `
      <div class="w-full max-w-md rounded-3xl fm-glass-strong border border-white/15 shadow-2xl p-6 sm:p-8 relative overflow-hidden">
        <button id="fm-login-close" type="button" class="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Close Login">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div class="flex flex-col items-center text-center mb-6">
          <div class="relative mb-3">
            <img src="${escapeHtml(cfg.profileImage)}" alt="දැනුම මිනිත්තුව" class="w-16 h-16 rounded-full object-cover ring-2 ring-amber-400/70 shadow-xl" />
            <span class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-950 border border-amber-400/60 flex items-center justify-center">
              <svg class="w-3.5 h-3.5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="12" cy="12" r="9" opacity="0.45"/>
                <line data-clock-sec x1="12" y1="12" x2="12" y2="5" stroke-linecap="round" style="transform-origin:12px 12px"/>
              </svg>
            </span>
          </div>
          <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-semibold mb-2">
            දැනුම මිනිත්තුව • Member Access
          </span>
          <h2 class="font-display font-extrabold text-2xl text-white">Welcome to Fact Minute</h2>
          <p class="text-xs text-slate-400 mt-1">
            නම සහ Email ඇතුළත් කරලා Continue ඔබන්න — Review දාන්නත් ලේසියි!
          </p>
        </div>

        <form id="fm-login-form" class="space-y-3.5" novalidate>
          <div>
            <label for="fm-login-name" class="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
            <input id="fm-login-name" type="text" required placeholder="e.g. Malith / Kasun" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition" />
          </div>
          <div>
            <label for="fm-login-email" class="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
            <input id="fm-login-email" type="email" required placeholder="you@gmail.com" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition" />
          </div>

          <p id="fm-login-hint" class="text-[11px] text-amber-300/90 text-center min-h-[16px]">
            Fill your Name &amp; Email to unlock the Continue button!
          </p>

          <!-- User's Tethered Magnetic Dock Pattern -->
          <div class="dock" id="dock">
            <span class="socket" id="socket"></span>
            <svg class="tether" id="tether">
              <line id="line" />
              <circle id="anchor" r="4" />
            </svg>
            <button class="cta" id="cta" type="submit">
              <span class="label" id="ctaLabel">Continue</span>
              <span class="spinner"></span>
            </button>
          </div>
        </form>

        <div class="mt-2 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <button id="fm-login-guest" type="button" class="text-slate-300 hover:text-amber-300 font-medium transition">
            Browse as Guest →
          </button>
          <a href="${escapeHtml(window.FactMinuteStore.getFacebookUrl())}" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:text-blue-300 font-medium">
            FB Page ↗
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const form = document.getElementById("fm-login-form");
    const nameInput = document.getElementById("fm-login-name");
    const emailInput = document.getElementById("fm-login-email");
    const hintEl = document.getElementById("fm-login-hint");
    const dock = document.getElementById("dock");
    const socket = document.getElementById("socket");
    const tetherLine = document.getElementById("line");
    const anchorCircle = document.getElementById("anchor");
    const cta = document.getElementById("cta");
    const ctaLabel = document.getElementById("ctaLabel");

    let offsetX = 0;
    let offsetY = 0;
    let dodgeStep = 0;
    const dodgeMessages = ["Fill details first!", "Catch me!", "Enter Name & Email!"];

    function isLoginValid() {
      const n = nameInput.value.trim();
      const e = emailInput.value.trim();
      return n.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
    }

    function updateTetherGeometry() {
      if (!dock || !socket || !tetherLine || !anchorCircle || !cta) return;
      const dockRect = dock.getBoundingClientRect();
      const socketRect = socket.getBoundingClientRect();
      const ctaRect = cta.getBoundingClientRect();

      const ax = socketRect.left - dockRect.left + socketRect.width / 2;
      const ay = socketRect.top - dockRect.top + socketRect.height / 2;
      const bx = ctaRect.left - dockRect.left + ctaRect.width / 2;
      const by = ctaRect.top - dockRect.top + ctaRect.height / 2;

      anchorCircle.setAttribute("cx", String(ax));
      anchorCircle.setAttribute("cy", String(ay));
      tetherLine.setAttribute("x1", String(ax));
      tetherLine.setAttribute("y1", String(ay));
      tetherLine.setAttribute("x2", String(bx));
      tetherLine.setAttribute("y2", String(by));
    }

    function animateTetherLoop() {
      if (overlay.classList.contains("is-open")) {
        updateTetherGeometry();
        requestAnimationFrame(animateTetherLoop);
      }
    }

    function syncValidationState() {
      const valid = isLoginValid();
      dock.classList.toggle("is-ready", valid);
      if (valid) {
        offsetX = 0;
        offsetY = 0;
        cta.style.transform = "translate3d(0px, 0px, 0)";
        ctaLabel.textContent = "Continue →";
        hintEl.textContent = "Ready! Click Continue to enter Fact Minute.";
        hintEl.className = "text-[11px] text-cyan-300 text-center min-h-[16px] font-medium";
      } else {
        ctaLabel.textContent = "Continue";
        hintEl.textContent = "Fill your Name & Email to snap the button into the dock.";
        hintEl.className = "text-[11px] text-amber-300/90 text-center min-h-[16px]";
      }
      requestAnimationFrame(updateTetherGeometry);
    }

    function evadeCta() {
      if (isLoginValid() || cta.classList.contains("is-loading")) return;
      const maxX = Math.max(60, (dock.clientWidth - cta.offsetWidth) / 2 - 8);
      const maxY = 28;
      const dirX = offsetX >= 0 ? -1 : 1;
      offsetX = dirX * (55 + Math.random() * Math.max(15, maxX - 55));
      offsetY = (Math.random() * 2 - 1) * maxY;
      cta.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
      ctaLabel.textContent = dodgeMessages[dodgeStep % dodgeMessages.length];
      dodgeStep++;
      requestAnimationFrame(updateTetherGeometry);
    }

    nameInput.addEventListener("input", syncValidationState);
    emailInput.addEventListener("input", syncValidationState);
    cta.addEventListener("mouseenter", evadeCta);
    cta.addEventListener("focus", evadeCta);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isLoginValid()) {
        evadeCta();
        nameInput.focus();
        showToast("Please enter a valid Name and Email first!", "error");
        return;
      }

      cta.classList.add("is-loading");
      ctaLabel.textContent = "Entering...";
      const visitor = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        mode: "member",
        loggedInAt: new Date().toISOString()
      };

      setTimeout(() => {
        window.FactMinuteStore.setVisitor(visitor);
        cta.classList.remove("is-loading");
        closeLoginModal();
        refreshUserBadge();
        prefillReviewerName();
        showToast(`Welcome to Fact Minute, ${visitor.name}!`);
      }, 650);
    });

    function enterAsGuest() {
      if (!window.FactMinuteStore.getVisitor()) {
        window.FactMinuteStore.setVisitor({ name: "Guest", email: "", mode: "guest", loggedInAt: new Date().toISOString() });
      }
      closeLoginModal();
      refreshUserBadge();
    }

    document.getElementById("fm-login-guest").addEventListener("click", enterAsGuest);
    document.getElementById("fm-login-close").addEventListener("click", enterAsGuest);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) enterAsGuest();
    });

    overlay._startLoop = () => {
      syncValidationState();
      requestAnimationFrame(animateTetherLoop);
    };
  }

  function openLoginModal() {
    ensureLoginOverlay();
    const overlay = document.getElementById("fm-login-overlay");
    if (!overlay) return;
    overlay.classList.add("is-open");
    if (typeof overlay._startLoop === "function") overlay._startLoop();
  }

  function closeLoginModal() {
    const overlay = document.getElementById("fm-login-overlay");
    if (overlay) overlay.classList.remove("is-open");
  }

  function refreshUserBadge() {
    const pill = document.getElementById("fm-user-pill");
    if (!pill) return;
    const visitor = window.FactMinuteStore.getVisitor();
    if (visitor && visitor.mode === "member" && visitor.name) {
      pill.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span><span class="max-w-[90px] truncate">${escapeHtml(visitor.name)}</span>`;
      pill.title = "Signed in as " + visitor.name + " (Click to switch)";
    } else {
      pill.innerHTML = `<span>Sign In</span>`;
      pill.title = "Open Fact Minute Login";
    }
  }

  function prefillReviewerName() {
    const visitor = window.FactMinuteStore.getVisitor();
    if (!visitor || visitor.mode !== "member" || !visitor.name) return;
    ["rev-name", "vm-rev-name", "pm-rev-name"].forEach((id) => {
      const input = document.getElementById(id);
      if (input && !input.value) input.value = visitor.name;
    });
  }

  /* -------------------- Shared Header & Footer -------------------- */
  function renderLayout(activePage) {
    ensureAmbientBackdrop();
    const cfg = window.FACT_MINUTE_CONFIG;
    const fbUrl = window.FactMinuteStore.getFacebookUrl();
    const savedCount = window.FactMinuteStore.getSavedIds().length;

    const navLinks = [
      { id: "home", label: "Home", href: "index.html" },
      { id: "videos", label: "Videos", href: "videos.html" },
      { id: "photos", label: "Photos", href: "photos.html" },
      { id: "reviews", label: "Reviews", href: "reviews.html" },
      { id: "about", label: "About & Contact", href: "about.html" }
    ];

    const desktopLinksHtml = navLinks
      .map((item) => {
        const isActive = item.id === activePage;
        return `<a href="${item.href}" class="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
            : "text-slate-300 hover:text-white hover:bg-white/5"
        }">${item.label}</a>`;
      })
      .join("");

    const mobileLinksHtml = navLinks
      .map((item) => {
        const isActive = item.id === activePage;
        return `<a href="${item.href}" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${
          isActive
            ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
        }">${item.label}</a>`;
      })
      .join("");

    const headerTarget = document.getElementById("fm-header");
    if (headerTarget) {
      headerTarget.innerHTML = `
        <header class="sticky top-0 z-50 fm-glass-strong border-b border-white/10">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16 sm:h-18">
              <a href="index.html" class="flex items-center gap-3 group">
                <img src="${escapeHtml(cfg.profileImage)}" alt="දැනුම මිනිත්තුව - Fact Minute" class="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400/50 shadow-lg group-hover:scale-105 transition-transform" />
                <div>
                  <span class="font-display font-bold text-base sm:text-lg tracking-tight text-white block leading-none">දැනුම මිනිත්තුව <span class="text-amber-400">Fact Minute</span></span>
                  <span class="text-[11px] text-slate-400 tracking-wide">16K+ Followers • Education</span>
                </div>
              </a>

              <nav class="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
                ${desktopLinksHtml}
              </nav>

              <div class="flex items-center gap-2">
                <!-- Live Ticking 60s Fact Clock Pill -->
                <div id="fm-nav-clock" class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-amber-300" title="Every Minute Counts — 60s Facts">
                  <svg class="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="9" opacity="0.4"/>
                    <line id="fm-mini-sec" x1="12" y1="12" x2="12" y2="5" stroke-linecap="round" style="transform-origin:12px 12px"/>
                    <circle cx="12" cy="12" r="1.2" fill="currentColor"/>
                  </svg>
                  <span id="fm-mini-clock-text">00:00</span>
                </div>

                <button id="fm-user-pill" type="button" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition">
                  <span>Sign In</span>
                </button>

                <a href="videos.html?saved=1" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition">
                  <svg class="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                  <span id="fm-saved-count" class="px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px]">${savedCount}</span>
                </a>

                <a href="${escapeHtml(fbUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-900/30 transition">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  <span class="hidden sm:inline">Follow Page</span>
                </a>

                <button id="fm-mobile-toggle" type="button" class="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-white" aria-label="Toggle Menu" aria-expanded="false">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
                </button>
              </div>
            </div>

            <div id="fm-mobile-menu" class="fm-mobile-menu md:hidden">
              <div class="pb-4 pt-2 space-y-1.5 border-t border-white/10">
                ${mobileLinksHtml}
              </div>
            </div>
          </div>
        </header>
      `;

      const toggleBtn = document.getElementById("fm-mobile-toggle");
      const mobileMenu = document.getElementById("fm-mobile-menu");
      if (toggleBtn && mobileMenu) {
        toggleBtn.addEventListener("click", () => {
          const isOpen = mobileMenu.classList.toggle("is-open");
          toggleBtn.setAttribute("aria-expanded", String(isOpen));
        });
      }
    }

    const footerTarget = document.getElementById("fm-footer");
    if (footerTarget) {
      footerTarget.innerHTML = `
        <footer class="border-t border-white/10 bg-[#050812]/80 backdrop-blur-md mt-20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div class="md:col-span-2">
                <a href="index.html" class="inline-flex items-center gap-3 mb-4">
                  <img src="${escapeHtml(cfg.profileImage)}" alt="දැනුම මිනිත්තුව - Fact Minute" class="w-11 h-11 rounded-full object-cover ring-2 ring-amber-400/40" />
                  <div>
                    <span class="font-display font-bold text-xl text-white">දැනුම මිනිත්තුව <span class="text-amber-400">Fact Minute</span></span>
                    <p class="text-xs text-slate-400">විනාඩියෙන් දැනුම බෙදා ගන්නා Facebook පිටුව</p>
                  </div>
                </a>
                <p class="text-sm text-slate-400 max-w-md leading-relaxed">
                  ${escapeHtml(cfg.bio)}
                </p>
                <div class="mt-4 flex flex-wrap gap-2 text-xs">
                  <span class="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">16K Followers</span>
                  <span class="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300">109K Reactions</span>
                  <span class="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">Education</span>
                </div>
              </div>

              <div>
                <h4 class="font-display font-semibold text-white mb-3 text-sm uppercase tracking-wider">Explore</h4>
                <ul class="space-y-2 text-sm text-slate-400">
                  <li><a href="index.html" class="hover:text-amber-400 transition">Home Showcase</a></li>
                  <li><a href="videos.html" class="hover:text-amber-400 transition">1-Minute Videos &amp; Reels</a></li>
                  <li><a href="photos.html" class="hover:text-amber-400 transition">Photo Fact Gallery</a></li>
                  <li><a href="reviews.html" class="hover:text-amber-400 transition">Community Reviews</a></li>
                  <li><a href="about.html" class="hover:text-amber-400 transition">About, Contact &amp; Studio</a></li>
                </ul>
              </div>

              <div>
                <h4 class="font-display font-semibold text-white mb-3 text-sm uppercase tracking-wider">Contact Info</h4>
                <ul class="space-y-2.5 text-sm text-slate-300 mb-4">
                  <li>
                    <a href="mailto:${escapeHtml(cfg.contact.email)}" class="flex items-center gap-2 hover:text-amber-400 transition">
                      <span class="text-amber-400">✉</span>
                      <span class="truncate">${escapeHtml(cfg.contact.email)}</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/${escapeHtml(cfg.contact.phoneRaw)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 hover:text-emerald-400 transition">
                      <span class="text-emerald-400">✆</span>
                      <span>${escapeHtml(cfg.contact.phoneDisplay)}</span>
                    </a>
                  </li>
                  <li class="flex items-center gap-2 text-slate-400 text-xs">
                    <span class="text-blue-400">💬</span>
                    <span>${escapeHtml(cfg.contact.messengerName)}</span>
                  </li>
                </ul>
                <div class="flex flex-wrap gap-2">
                  <a href="${escapeHtml(fbUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1877F2]/20 border border-[#1877F2]/40 text-blue-300 hover:bg-[#1877F2]/30 text-xs font-semibold transition">
                    Facebook Page
                  </a>
                  <a href="reviews.html#write-review" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 text-xs font-semibold transition">
                    Write a Review
                  </a>
                </div>
              </div>
            </div>

            <div class="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>© ${new Date().getFullYear()} දැනුම මිනිත්තුව - Fact Minute. All rights reserved.</p>
              <p>Pure HTML, Tailwind CSS &amp; Vanilla JavaScript</p>
            </div>
          </div>
        </footer>
      `;
    }

    ensureModalsExist();
    ensureLoginOverlay();
    startLiveClock();
    refreshUserBadge();
    prefillReviewerName();

    const userPill = document.getElementById("fm-user-pill");
    if (userPill) {
      userPill.addEventListener("click", openLoginModal);
    }

    // Show login welcome gate automatically on very first visit
    if (!window.FactMinuteStore.getVisitor()) {
      setTimeout(openLoginModal, 220);
    }
  }

  function refreshSavedBadge() {
    const badge = document.getElementById("fm-saved-count");
    if (badge) {
      badge.textContent = String(window.FactMinuteStore.getSavedIds().length);
    }
  }

  /* -------------------- Video & Photo Interactive Modals -------------------- */
  function ensureModalsExist() {
    if (!document.getElementById("fm-video-modal")) {
      const videoModal = document.createElement("div");
      videoModal.id = "fm-video-modal";
      videoModal.className = "fm-modal fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto";
      videoModal.innerHTML = `
        <div class="fm-modal-panel w-full max-w-5xl rounded-2xl fm-glass-strong border border-white/15 overflow-hidden shadow-2xl my-auto">
          <div class="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
            <div class="flex items-center gap-2.5 min-w-0">
              <span id="vm-category" class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-semibold shrink-0"></span>
              <h3 id="vm-title" class="font-display font-bold text-white text-base sm:text-lg truncate"></h3>
            </div>
            <button id="vm-close" type="button" class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Close Video Player">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12">
            <!-- Player Stage -->
            <div class="lg:col-span-7 bg-black relative flex flex-col">
              <div id="vm-stage" class="relative aspect-video w-full overflow-hidden bg-slate-950">
                <!-- Dynamic Reel or FB Iframe -->
              </div>

              <div class="p-4 sm:p-5 bg-[#0a0e18] border-t border-white/10">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div class="flex items-center gap-2">
                    <button id="vm-like-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"></button>
                    <button id="vm-save-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"></button>
                    <button id="vm-share-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition">
                      Share Link
                    </button>
                  </div>
                  <a id="vm-fb-link" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1877F2]/20 hover:bg-[#1877F2]/30 border border-[#1877F2]/40 text-xs font-semibold text-blue-300 transition">
                    Watch on Facebook ↗
                  </a>
                </div>
                <p id="vm-summary" class="text-sm text-slate-300 leading-relaxed"></p>
                <ul id="vm-points" class="mt-3 space-y-1.5 text-xs text-slate-400"></ul>
              </div>
            </div>

            <!-- Live Review & Comments Panel -->
            <div class="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0d121f] p-4 sm:p-5 flex flex-col max-h-[540px]">
              <div class="flex items-center justify-between mb-3">
                <h4 class="font-display font-bold text-white text-sm">Viewer Reviews</h4>
                <span id="vm-review-count" class="text-xs text-amber-400 font-semibold"></span>
              </div>

              <form id="vm-review-form" class="space-y-2.5 pb-4 border-b border-white/10">
                <div class="flex items-center justify-between gap-2">
                  <input id="vm-rev-name" type="text" required placeholder="Your name" class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400" />
                  <select id="vm-rev-rating" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs text-amber-300 focus:outline-none focus:border-amber-400">
                    <option value="5">★★★★★ 5</option>
                    <option value="4">★★★★☆ 4</option>
                    <option value="3">★★★☆☆ 3</option>
                    <option value="2">★★☆☆☆ 2</option>
                    <option value="1">★☆☆☆☆ 1</option>
                  </select>
                </div>
                <textarea id="vm-rev-comment" rows="2" required placeholder="Drop your review or reaction on this Fact Minute..." class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"></textarea>
                <button type="submit" class="w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition">
                  Post Review
                </button>
              </form>

              <div id="vm-reviews-list" class="mt-3 space-y-3 overflow-y-auto pr-1 flex-1"></div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(videoModal);

      videoModal.addEventListener("click", (e) => {
        if (e.target === videoModal) closeVideoModal();
      });
      document.getElementById("vm-close").addEventListener("click", closeVideoModal);
    }

    if (!document.getElementById("fm-photo-modal")) {
      const photoModal = document.createElement("div");
      photoModal.id = "fm-photo-modal";
      photoModal.className = "fm-modal fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto";
      photoModal.innerHTML = `
        <div class="fm-modal-panel w-full max-w-5xl rounded-2xl fm-glass-strong border border-white/15 overflow-hidden shadow-2xl my-auto">
          <div class="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
            <div class="flex items-center gap-2.5 min-w-0">
              <span id="pm-category" class="px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-semibold shrink-0"></span>
              <h3 id="pm-title" class="font-display font-bold text-white text-base sm:text-lg truncate"></h3>
            </div>
            <button id="pm-close" type="button" class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition" aria-label="Close Photo Viewer">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-7 bg-black flex flex-col">
              <div class="relative bg-slate-950 flex items-center justify-center max-h-[440px] overflow-hidden">
                <img id="pm-img" src="" alt="" class="w-full h-full max-h-[440px] object-cover" />
              </div>
              <div class="p-4 sm:p-5 bg-[#0a0e18] border-t border-white/10">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-2">
                    <button id="pm-like-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"></button>
                    <button id="pm-save-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"></button>
                    <button id="pm-share-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition">Share</button>
                  </div>
                  <span id="pm-meta" class="text-xs text-slate-400"></span>
                </div>
                <p id="pm-caption" class="text-sm text-slate-200 leading-relaxed"></p>
              </div>
            </div>

            <div class="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0d121f] p-4 sm:p-5 flex flex-col max-h-[540px]">
              <div class="flex items-center justify-between mb-3">
                <h4 class="font-display font-bold text-white text-sm">Photo Reviews</h4>
                <span id="pm-review-count" class="text-xs text-cyan-300 font-semibold"></span>
              </div>

              <form id="pm-review-form" class="space-y-2.5 pb-4 border-b border-white/10">
                <div class="flex items-center justify-between gap-2">
                  <input id="pm-rev-name" type="text" required placeholder="Your name" class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400" />
                  <select id="pm-rev-rating" class="px-2.5 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs text-amber-300 focus:outline-none focus:border-cyan-400">
                    <option value="5">★★★★★ 5</option>
                    <option value="4">★★★★☆ 4</option>
                    <option value="3">★★★☆☆ 3</option>
                    <option value="2">★★☆☆☆ 2</option>
                    <option value="1">★☆☆☆☆ 1</option>
                  </select>
                </div>
                <textarea id="pm-rev-comment" rows="2" required placeholder="Share what you think about this visual fact..." class="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"></textarea>
                <button type="submit" class="w-full py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition">
                  Post Photo Review
                </button>
              </form>

              <div id="pm-reviews-list" class="mt-3 space-y-3 overflow-y-auto pr-1 flex-1"></div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(photoModal);

      photoModal.addEventListener("click", (e) => {
        if (e.target === photoModal) closePhotoModal();
      });
      document.getElementById("pm-close").addEventListener("click", closePhotoModal);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeVideoModal();
        closePhotoModal();
      }
    });
  }

  function stopReelPlayback() {
    if (activeReelTimer) {
      clearInterval(activeReelTimer);
      activeReelTimer = null;
    }
  }

  function closeVideoModal() {
    stopReelPlayback();
    const modal = document.getElementById("fm-video-modal");
    if (modal) modal.classList.remove("is-open");
  }

  function closePhotoModal() {
    const modal = document.getElementById("fm-photo-modal");
    if (modal) modal.classList.remove("is-open");
  }

  function renderModalReviews(containerId, countId, targetTitle) {
    const all = window.FactMinuteStore.getReviews();
    const matched = all.filter((r) => r.targetTitle === targetTitle);
    const listEl = document.getElementById(containerId);
    const countEl = document.getElementById(countId);

    if (countEl) countEl.textContent = `${matched.length} ${matched.length === 1 ? "review" : "reviews"}`;
    if (!listEl) return;

    if (matched.length === 0) {
      listEl.innerHTML = `<div class="text-center py-8 text-xs text-slate-500">No reviews yet for this post. Be the first to share your thoughts!</div>`;
      return;
    }

    listEl.innerHTML = matched
      .map(
        (r) => `
      <div class="p-3 rounded-xl bg-white/5 border border-white/5">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="font-semibold text-xs text-white">${escapeHtml(r.name)}</span>
          ${renderStars(r.rating, "w-3 h-3")}
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(r.comment)}</p>
        <span class="block mt-1.5 text-[10px] text-slate-500">${escapeHtml(formatDate(r.date))}</span>
      </div>
    `
      )
      .join("");
  }

  function openVideoModal(videoId) {
    const videos = window.FactMinuteStore.getVideos();
    const video = videos.find((v) => v.id === videoId);
    if (!video) return;

    const modal = document.getElementById("fm-video-modal");
    document.getElementById("vm-category").textContent = video.category;
    document.getElementById("vm-title").textContent = video.title;
    document.getElementById("vm-summary").textContent = video.summary;
    document.getElementById("vm-fb-link").href = video.fbUrl || window.FactMinuteStore.getFacebookUrl();

    const pointsEl = document.getElementById("vm-points");
    pointsEl.innerHTML = (video.factPoints || [])
      .map((pt) => `<li class="flex items-start gap-2"><span class="text-amber-400 font-bold">•</span><span>${escapeHtml(pt)}</span></li>`)
      .join("");

    // Render Stage: Facebook Embed if provided, otherwise interactive 60-second Fact Minute Reel Player
    const stage = document.getElementById("vm-stage");
    stopReelPlayback();

    if (video.embedUrl && video.embedUrl.trim() !== "") {
      const encoded = encodeURIComponent(video.embedUrl.trim());
      stage.innerHTML = `
        <iframe
          src="https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&width=720"
          class="w-full h-full border-0"
          allowfullscreen="true"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share">
        </iframe>
      `;
    } else {
      activeReelProgress = 0;
      activeReelPaused = false;
      activeReelPoints = video.factPoints && video.factPoints.length ? video.factPoints : [video.summary];

      stage.innerHTML = `
        ${
          video.isReelPoster
            ? `<img src="${escapeHtml(video.thumbnail)}" alt="" class="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45" />
               <img id="vm-reel-img" src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" class="relative z-0 w-full h-full object-contain fm-reel-playing" />`
            : `<img id="vm-reel-img" src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" class="w-full h-full object-cover fm-reel-playing opacity-85" />`
        }
        <div class="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/30"></div>
        <div class="absolute top-3 left-3 flex items-center gap-2">
          <span class="px-2.5 py-1 rounded-full bg-red-500/90 text-white text-[11px] font-bold tracking-wide uppercase flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> Fact Reel Preview
          </span>
          <span class="px-2.5 py-1 rounded-full bg-black/60 text-slate-200 text-[11px] font-semibold">${escapeHtml(video.duration)}</span>
        </div>

        <div class="absolute bottom-4 left-4 right-4">
          <div class="p-3.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 mb-3">
            <p class="text-[11px] uppercase tracking-wider text-amber-400 font-bold mb-1">Minute Highlight</p>
            <p id="vm-reel-caption" class="text-sm sm:text-base font-medium text-white leading-snug">${escapeHtml(activeReelPoints[0])}</p>
          </div>
          <div class="flex items-center gap-3">
            <button id="vm-reel-toggle" type="button" class="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition">Pause</button>
            <div class="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div id="vm-reel-bar" class="h-full bg-gradient-to-r from-amber-400 to-cyan-400 w-0 transition-all duration-300"></div>
            </div>
            <span id="vm-reel-sec" class="text-xs font-mono text-slate-300">00:00 / ${escapeHtml(video.duration)}</span>
          </div>
        </div>
      `;

      const toggleBtn = document.getElementById("vm-reel-toggle");
      const reelImg = document.getElementById("vm-reel-img");
      toggleBtn.addEventListener("click", () => {
        activeReelPaused = !activeReelPaused;
        toggleBtn.textContent = activeReelPaused ? "Play" : "Pause";
        reelImg.style.animationPlayState = activeReelPaused ? "paused" : "running";
      });

      activeReelTimer = setInterval(() => {
        if (activeReelPaused) return;
        activeReelProgress = (activeReelProgress + 1) % 61;
        const pct = Math.round((activeReelProgress / 60) * 100);
        const bar = document.getElementById("vm-reel-bar");
        const sec = document.getElementById("vm-reel-sec");
        const cap = document.getElementById("vm-reel-caption");
        if (bar) bar.style.width = `${pct}%`;
        if (sec) sec.textContent = `00:${String(activeReelProgress).padStart(2, "0")} / ${video.duration}`;
        if (cap && activeReelPoints.length) {
          const idx = Math.min(activeReelPoints.length - 1, Math.floor((activeReelProgress / 60) * activeReelPoints.length));
          cap.textContent = activeReelPoints[idx];
        }
      }, 1000);
    }

    // Like / Save / Share buttons
    function updateActionButtons() {
      const liked = window.FactMinuteStore.getLikedIds().includes(video.id);
      const saved = window.FactMinuteStore.getSavedIds().includes(video.id);
      const likeCount = video.likes + (liked ? 1 : 0);

      const likeBtn = document.getElementById("vm-like-btn");
      likeBtn.innerHTML = `<span class="${liked ? "text-rose-400" : "text-slate-300"}">♥</span> <span>${likeCount.toLocaleString()}</span>`;
      likeBtn.className = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
        liked ? "bg-rose-500/20 border-rose-500/40 text-rose-200" : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-200"
      }`;

      const saveBtn = document.getElementById("vm-save-btn");
      saveBtn.innerHTML = `${saved ? "★ Saved" : "☆ Save"}`;
      saveBtn.className = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
        saved ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-200"
      }`;
    }
    updateActionButtons();

    document.getElementById("vm-like-btn").onclick = () => {
      const nowLiked = window.FactMinuteStore.toggleLike(video.id);
      updateActionButtons();
      showToast(nowLiked ? "Liked this Fact Minute video!" : "Like removed");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    document.getElementById("vm-save-btn").onclick = () => {
      const nowSaved = window.FactMinuteStore.toggleSave(video.id);
      updateActionButtons();
      refreshSavedBadge();
      showToast(nowSaved ? "Saved to your Watchlist!" : "Removed from Watchlist");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    document.getElementById("vm-share-btn").onclick = () => {
      const shareUrl = `${window.location.href.split("#")[0]}#${video.id}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
      showToast("Video link copied to clipboard!");
    };

    // Reviews inside modal
    renderModalReviews("vm-reviews-list", "vm-review-count", video.title);
    const form = document.getElementById("vm-review-form");
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("vm-rev-name").value.trim();
      const rating = Number(document.getElementById("vm-rev-rating").value);
      const comment = document.getElementById("vm-rev-comment").value.trim();
      if (!name || !comment) return;

      window.FactMinuteStore.addReview({
        id: "rev-" + Date.now(),
        name,
        handle: "@" + name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12),
        rating,
        targetType: "Videos",
        targetTitle: video.title,
        comment,
        date: new Date().toISOString().slice(0, 10),
        verified: false,
        helpfulCount: 0,
        userOwned: true
      });
      form.reset();
      renderModalReviews("vm-reviews-list", "vm-review-count", video.title);
      showToast("Thanks! Your video review is live.");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    modal.classList.add("is-open");
  }

  function openPhotoModal(photoId) {
    const photos = window.FactMinuteStore.getPhotos();
    const photo = photos.find((p) => p.id === photoId);
    if (!photo) return;

    const modal = document.getElementById("fm-photo-modal");
    document.getElementById("pm-category").textContent = photo.category;
    document.getElementById("pm-title").textContent = photo.title;
    const imgEl = document.getElementById("pm-img");
    imgEl.src = photo.image;
    imgEl.alt = photo.title;
    document.getElementById("pm-caption").textContent = photo.caption;
    document.getElementById("pm-meta").textContent = `${photo.source || "Fact Minute"} • ${formatDate(photo.date)}`;

    function updatePhotoButtons() {
      const liked = window.FactMinuteStore.getLikedIds().includes(photo.id);
      const saved = window.FactMinuteStore.getSavedIds().includes(photo.id);
      const likeCount = photo.likes + (liked ? 1 : 0);

      const likeBtn = document.getElementById("pm-like-btn");
      likeBtn.innerHTML = `<span class="${liked ? "text-rose-400" : "text-slate-300"}">♥</span> <span>${likeCount.toLocaleString()}</span>`;
      likeBtn.className = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
        liked ? "bg-rose-500/20 border-rose-500/40 text-rose-200" : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-200"
      }`;

      const saveBtn = document.getElementById("pm-save-btn");
      saveBtn.innerHTML = `${saved ? "★ Saved" : "☆ Save"}`;
      saveBtn.className = `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
        saved ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "bg-white/5 hover:bg-white/10 border-white/10 text-slate-200"
      }`;
    }
    updatePhotoButtons();

    document.getElementById("pm-like-btn").onclick = () => {
      const nowLiked = window.FactMinuteStore.toggleLike(photo.id);
      updatePhotoButtons();
      showToast(nowLiked ? "Liked this visual fact!" : "Like removed");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    document.getElementById("pm-save-btn").onclick = () => {
      const nowSaved = window.FactMinuteStore.toggleSave(photo.id);
      updatePhotoButtons();
      refreshSavedBadge();
      showToast(nowSaved ? "Photo saved to favorites!" : "Removed from favorites");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    document.getElementById("pm-share-btn").onclick = () => {
      const shareUrl = `${window.location.href.split("#")[0]}#${photo.id}`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
      showToast("Photo link copied!");
    };

    renderModalReviews("pm-reviews-list", "pm-review-count", photo.title);
    const form = document.getElementById("pm-review-form");
    form.onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("pm-rev-name").value.trim();
      const rating = Number(document.getElementById("pm-rev-rating").value);
      const comment = document.getElementById("pm-rev-comment").value.trim();
      if (!name || !comment) return;

      window.FactMinuteStore.addReview({
        id: "rev-" + Date.now(),
        name,
        handle: "@" + name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12),
        rating,
        targetType: "Photos",
        targetTitle: photo.title,
        comment,
        date: new Date().toISOString().slice(0, 10),
        verified: false,
        helpfulCount: 0,
        userOwned: true
      });
      form.reset();
      renderModalReviews("pm-reviews-list", "pm-review-count", photo.title);
      showToast("Thanks! Your photo review has been posted.");
      if (typeof window._fmOnStateChange === "function") window._fmOnStateChange();
    };

    modal.classList.add("is-open");
  }

  /* -------------------- Card Renderers -------------------- */
  function createVideoCardHtml(v) {
    const liked = window.FactMinuteStore.getLikedIds().includes(v.id);
    const likeCount = v.likes + (liked ? 1 : 0);
    const thumbMedia = v.isReelPoster
      ? `<img src="${escapeHtml(v.thumbnail)}" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-50" />
         <img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" class="relative z-0 w-full h-full object-contain" loading="lazy" />`
      : `<img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" class="w-full h-full object-cover" loading="lazy" />`;

    return `
      <article class="fm-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer" data-video-id="${escapeHtml(v.id)}">
        <div class="fm-thumb-wrap relative aspect-video overflow-hidden bg-slate-950">
          ${thumbMedia}
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"></div>
          <div class="absolute top-3 left-3 z-10">
            <span class="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-amber-300">${escapeHtml(v.category)}</span>
          </div>
          <div class="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded-md bg-black/80 text-white text-xs font-mono font-semibold border border-white/10">
            ${escapeHtml(v.duration)}
          </div>
          <div class="absolute inset-0 z-10 flex items-center justify-center">
            <span class="w-12 h-12 rounded-full bg-amber-500/90 group-hover:bg-amber-400 text-slate-950 flex items-center justify-center shadow-xl transition-transform group-hover:scale-110">
              <svg class="w-5 h-5 ml-0.5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <h3 class="font-display font-bold text-white text-base sm:text-lg leading-snug group-hover:text-amber-300 transition line-clamp-2">${escapeHtml(v.title)}</h3>
          <p class="mt-2 text-sm text-slate-400 line-clamp-2 leading-relaxed flex-1">${escapeHtml(v.summary)}</p>
          <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span class="flex items-center gap-3">
              <span>${escapeHtml(v.views)} views</span>
              <span class="${liked ? "text-rose-400 font-semibold" : ""}">♥ ${likeCount.toLocaleString()}</span>
            </span>
            <span class="text-amber-400 font-semibold group-hover:underline">Watch &amp; Review →</span>
          </div>
        </div>
      </article>
    `;
  }

  function createPhotoCardHtml(p) {
    const liked = window.FactMinuteStore.getLikedIds().includes(p.id);
    const likeCount = p.likes + (liked ? 1 : 0);
    return `
      <article class="fm-card rounded-2xl overflow-hidden flex flex-col group cursor-pointer" data-photo-id="${escapeHtml(p.id)}">
        <div class="fm-thumb-wrap relative aspect-[4/3] overflow-hidden bg-slate-900">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div class="absolute top-3 left-3">
            <span class="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-cyan-300">${escapeHtml(p.category)}</span>
          </div>
          <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
            <span class="font-medium truncate">${escapeHtml(p.source || "Fact Minute")}</span>
            <span class="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-sm border border-white/10 shrink-0">Zoom ↗</span>
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col">
          <h3 class="font-display font-bold text-white text-lg leading-snug group-hover:text-cyan-300 transition line-clamp-2">${escapeHtml(p.title)}</h3>
          <p class="mt-2 text-sm text-slate-400 line-clamp-3 leading-relaxed flex-1">${escapeHtml(p.caption)}</p>
          <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span class="${liked ? "text-rose-400 font-semibold" : ""}">♥ ${likeCount.toLocaleString()} likes</span>
            <span class="text-cyan-300 font-semibold group-hover:underline">Inspect &amp; Review →</span>
          </div>
        </div>
      </article>
    `;
  }

  /* -------------------- Page Initializers -------------------- */
  function initHomePage() {
    renderLayout("home");
    const videosContainer = document.getElementById("home-featured-videos");
    const photosContainer = document.getElementById("home-featured-photos");
    const reviewsContainer = document.getElementById("home-featured-reviews");
    const avgRatingEl = document.getElementById("home-avg-rating");
    const reviewCountEl = document.getElementById("home-review-count");

    function renderHomeContent() {
      const videos = window.FactMinuteStore.getVideos().slice(0, 3);
      const photos = window.FactMinuteStore.getPhotos().slice(0, 3);
      const reviews = window.FactMinuteStore.getReviews();

      if (reviews.length > 0) {
        const avg = (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length).toFixed(1);
        if (avgRatingEl) avgRatingEl.textContent = `${avg}★`;
        if (reviewCountEl) reviewCountEl.textContent = `${reviews.length}+`;
      }

      if (videosContainer) {
        videosContainer.innerHTML = videos.map(createVideoCardHtml).join("");
        videosContainer.querySelectorAll("[data-video-id]").forEach((el) => {
          el.addEventListener("click", () => openVideoModal(el.dataset.videoId));
        });
      }

      if (photosContainer) {
        photosContainer.innerHTML = photos.map(createPhotoCardHtml).join("");
        photosContainer.querySelectorAll("[data-photo-id]").forEach((el) => {
          el.addEventListener("click", () => openPhotoModal(el.dataset.photoId));
        });
      }

      if (reviewsContainer) {
        reviewsContainer.innerHTML = reviews
          .slice(0, 3)
          .map(
            (r) => `
          <div class="fm-glass rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                ${renderStars(r.rating)}
                <span class="px-2 py-0.5 rounded-full bg-white/5 text-[11px] text-slate-300 border border-white/10">${escapeHtml(r.targetType)}</span>
              </div>
              <p class="text-sm text-slate-200 leading-relaxed">"${escapeHtml(r.comment)}"</p>
            </div>
            <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <div>
                <p class="font-semibold text-white">${escapeHtml(r.name)}</p>
                <p class="text-slate-400 truncate max-w-[180px]">${escapeHtml(r.targetTitle)}</p>
              </div>
              <span class="text-slate-500">${escapeHtml(formatDate(r.date))}</span>
            </div>
          </div>
        `
          )
          .join("");
      }
    }

    window._fmOnStateChange = renderHomeContent;
    renderHomeContent();
  }

  function initVideosPage() {
    renderLayout("videos");
    const grid = document.getElementById("videos-grid");
    const searchInput = document.getElementById("videos-search");
    const sortSelect = document.getElementById("videos-sort");
    const pillsWrap = document.getElementById("videos-categories");
    const countLabel = document.getElementById("videos-count");

    const params = new URLSearchParams(window.location.search);
    let selectedCategory = params.get("saved") === "1" ? "Saved" : "All";
    let searchQuery = "";
    let sortMode = "latest";

    function renderCategories() {
      const videos = window.FactMinuteStore.getVideos();
      const cats = ["All", "Saved", ...new Set(videos.map((v) => v.category))];
      pillsWrap.innerHTML = cats
        .map(
          (cat) => `
        <button type="button" data-cat="${escapeHtml(cat)}" class="fm-pill px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm text-slate-300 hover:text-white ${
            selectedCategory === cat ? "active" : ""
          }">${escapeHtml(cat)}</button>
      `
        )
        .join("");

      pillsWrap.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedCategory = btn.dataset.cat;
          renderCategories();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const savedIds = window.FactMinuteStore.getSavedIds();
      let items = window.FactMinuteStore.getVideos();

      if (selectedCategory === "Saved") {
        items = items.filter((v) => savedIds.includes(v.id));
      } else if (selectedCategory !== "All") {
        items = items.filter((v) => v.category === selectedCategory);
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        items = items.filter(
          (v) =>
            v.title.toLowerCase().includes(q) ||
            v.summary.toLowerCase().includes(q) ||
            v.category.toLowerCase().includes(q)
        );
      }

      if (sortMode === "likes") {
        items.sort((a, b) => b.likes - a.likes);
      } else {
        items.sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
      }

      countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? "video" : "videos"}`;

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full text-center py-16 fm-glass rounded-2xl">
            <p class="text-lg font-display font-semibold text-white mb-2">No matching videos found</p>
            <p class="text-sm text-slate-400">Try clearing your search or switching category filters.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = items.map(createVideoCardHtml).join("");
      grid.querySelectorAll("[data-video-id]").forEach((el) => {
        el.addEventListener("click", () => openVideoModal(el.dataset.videoId));
      });
    }

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderGrid();
    });

    sortSelect.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderGrid();
    });

    window._fmOnStateChange = renderGrid;
    renderCategories();
    renderGrid();
  }

  function initPhotosPage() {
    renderLayout("photos");
    const grid = document.getElementById("photos-grid");
    const searchInput = document.getElementById("photos-search");
    const pillsWrap = document.getElementById("photos-categories");
    const countLabel = document.getElementById("photos-count");

    let selectedCategory = "All";
    let searchQuery = "";

    function renderCategories() {
      const photos = window.FactMinuteStore.getPhotos();
      const cats = ["All", "Saved", ...new Set(photos.map((p) => p.category))];
      pillsWrap.innerHTML = cats
        .map(
          (cat) => `
        <button type="button" data-cat="${escapeHtml(cat)}" class="fm-pill px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm text-slate-300 hover:text-white ${
            selectedCategory === cat ? "active" : ""
          }">${escapeHtml(cat)}</button>
      `
        )
        .join("");

      pillsWrap.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedCategory = btn.dataset.cat;
          renderCategories();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const savedIds = window.FactMinuteStore.getSavedIds();
      let items = window.FactMinuteStore.getPhotos();

      if (selectedCategory === "Saved") {
        items = items.filter((p) => savedIds.includes(p.id));
      } else if (selectedCategory !== "All") {
        items = items.filter((p) => p.category === selectedCategory);
      }

      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        items = items.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.caption.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }

      countLabel.textContent = `Showing ${items.length} visual ${items.length === 1 ? "fact" : "facts"}`;

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full text-center py-16 fm-glass rounded-2xl">
            <p class="text-lg font-display font-semibold text-white mb-2">No matching photos found</p>
            <p class="text-sm text-slate-400">Try another keyword or explore all visual facts.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = items.map(createPhotoCardHtml).join("");
      grid.querySelectorAll("[data-photo-id]").forEach((el) => {
        el.addEventListener("click", () => openPhotoModal(el.dataset.photoId));
      });
    }

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderGrid();
    });

    window._fmOnStateChange = renderGrid;
    renderCategories();
    renderGrid();
  }

  function initReviewsPage() {
    renderLayout("reviews");
    const listEl = document.getElementById("reviews-list");
    const summaryScore = document.getElementById("reviews-avg-score");
    const summaryStars = document.getElementById("reviews-avg-stars");
    const summaryTotal = document.getElementById("reviews-total-label");
    const breakdownEl = document.getElementById("reviews-breakdown");
    const filterPills = document.getElementById("reviews-filters");
    const targetSelect = document.getElementById("rev-target-title");
    const targetTypeSelect = document.getElementById("rev-target-type");
    const form = document.getElementById("rev-submit-form");
    const starPicker = document.getElementById("rev-star-picker");
    const ratingInput = document.getElementById("rev-rating-value");

    let activeFilter = "All";
    let pickedRating = 5;

    function populateTargets() {
      const type = targetTypeSelect.value;
      const videos = window.FactMinuteStore.getVideos();
      const photos = window.FactMinuteStore.getPhotos();
      let options = ['<option value="දැනුම මිනිත්තුව - Fact Minute">දැනුම මිනිත්තුව - Fact Minute (Overall Page)</option>'];

      if (type === "Videos") {
        options = videos.map((v) => `<option value="${escapeHtml(v.title)}">${escapeHtml(v.title)}</option>`);
      } else if (type === "Photos") {
        options = photos.map((p) => `<option value="${escapeHtml(p.title)}">${escapeHtml(p.title)}</option>`);
      }
      targetSelect.innerHTML = options.join("");
    }
    targetTypeSelect.addEventListener("change", populateTargets);
    populateTargets();

    // Interactive Star Picker
    function renderStarPicker() {
      starPicker.innerHTML = [1, 2, 3, 4, 5]
        .map(
          (n) => `
        <button type="button" data-star="${n}" class="fm-star-btn p-1 focus:outline-none" aria-label="Rate ${n} stars">
          <svg class="w-7 h-7 ${n <= pickedRating ? "text-amber-400 fill-amber-400" : "text-slate-600 fill-slate-700/30"}" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        </button>
      `
        )
        .join("");

      starPicker.querySelectorAll("[data-star]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pickedRating = Number(btn.dataset.star);
          ratingInput.value = String(pickedRating);
          renderStarPicker();
        });
      });
    }
    renderStarPicker();

    function renderReviewsView() {
      const all = window.FactMinuteStore.getReviews();
      const helpfulIds = window.FactMinuteStore.getHelpfulIds();

      // Summary & Breakdown
      const total = all.length;
      const avg = total ? (all.reduce((s, r) => s + Number(r.rating || 5), 0) / total).toFixed(1) : "5.0";
      summaryScore.textContent = avg;
      summaryStars.innerHTML = renderStars(Math.round(Number(avg)), "w-5 h-5");
      summaryTotal.textContent = `Based on ${total} community ${total === 1 ? "review" : "reviews"}`;

      breakdownEl.innerHTML = [5, 4, 3, 2, 1]
        .map((star) => {
          const count = all.filter((r) => Number(r.rating) === star).length;
          const pct = total ? Math.round((count / total) * 100) : 0;
          return `
          <div class="flex items-center gap-3 text-xs">
            <span class="w-8 text-slate-300 font-semibold">${star} ★</span>
            <div class="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" style="width: ${pct}%"></div>
            </div>
            <span class="w-8 text-right text-slate-400">${count}</span>
          </div>
        `;
        })
        .join("");

      // Filters
      const filters = ["All", "Videos", "Photos", "Overall Page", "5 Stars"];
      filterPills.innerHTML = filters
        .map(
          (f) => `
        <button type="button" data-filter="${escapeHtml(f)}" class="fm-pill px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-slate-300 hover:text-white ${
            activeFilter === f ? "active" : ""
          }">${escapeHtml(f)}</button>
      `
        )
        .join("");

      filterPills.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.filter;
          renderReviewsView();
        });
      });

      let filtered = all;
      if (activeFilter === "5 Stars") {
        filtered = all.filter((r) => Number(r.rating) === 5);
      } else if (activeFilter !== "All") {
        filtered = all.filter((r) => r.targetType === activeFilter);
      }

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="fm-glass rounded-2xl p-10 text-center text-slate-400 text-sm">No reviews match this filter yet.</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((r) => {
          const isHelpful = helpfulIds.includes(r.id);
          return `
          <article class="fm-card rounded-2xl p-5 sm:p-6">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400/25 to-cyan-400/25 border border-white/15 flex items-center justify-center font-display font-bold text-amber-300">
                  ${escapeHtml(r.name.charAt(0).toUpperCase())}
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <h4 class="font-display font-bold text-white text-sm sm:text-base">${escapeHtml(r.name)}</h4>
                    ${
                      r.verified
                        ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold border border-emerald-500/30">FB Follower</span>'
                        : '<span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-semibold border border-amber-500/30">Community</span>'
                    }
                  </div>
                  <p class="text-xs text-slate-400">${escapeHtml(r.handle || "")} • ${escapeHtml(formatDate(r.date))}</p>
                </div>
              </div>
              <div class="flex flex-col items-end gap-1">
                ${renderStars(r.rating)}
                <span class="text-[11px] text-slate-400">${escapeHtml(r.targetType)}: <strong class="text-slate-200">${escapeHtml(r.targetTitle)}</strong></span>
              </div>
            </div>

            <p class="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">${escapeHtml(r.comment)}</p>

            <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <button type="button" data-helpful="${escapeHtml(r.id)}" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border transition ${
                isHelpful
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
              }">
                👍 Helpful (${r.helpfulCount || 0})
              </button>

              ${
                r.userOwned
                  ? `<button type="button" data-delete-rev="${escapeHtml(r.id)}" class="text-xs text-rose-400 hover:text-rose-300 font-medium">Delete Review</button>`
                  : ""
              }
            </div>
          </article>
        `;
        })
        .join("");

      listEl.querySelectorAll("[data-helpful]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.FactMinuteStore.toggleHelpful(btn.dataset.helpful);
          renderReviewsView();
        });
      });

      listEl.querySelectorAll("[data-delete-rev]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.FactMinuteStore.deleteReview(btn.dataset.deleteRev);
          showToast("Your review was removed.");
          renderReviewsView();
        });
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rev-name").value.trim();
      const handle = document.getElementById("rev-handle").value.trim();
      const comment = document.getElementById("rev-comment").value.trim();
      const targetType = targetTypeSelect.value;
      const targetTitle = targetSelect.value;
      const rating = Number(ratingInput.value) || 5;

      if (!name || !comment) return;

      window.FactMinuteStore.addReview({
        id: "rev-" + Date.now(),
        name,
        handle: handle || "@" + name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 14),
        rating,
        targetType,
        targetTitle,
        comment,
        date: new Date().toISOString().slice(0, 10),
        verified: false,
        helpfulCount: 0,
        userOwned: true
      });

      form.reset();
      pickedRating = 5;
      ratingInput.value = "5";
      populateTargets();
      renderStarPicker();
      renderReviewsView();
      showToast("Review published! Thank you for supporting Fact Minute.");
    });

    renderReviewsView();
  }

  function initAboutPage() {
    renderLayout("about");

    // FAQ Accordion
    document.querySelectorAll("[data-faq-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = btn.nextElementSibling;
        const icon = btn.querySelector("[data-faq-icon]");
        const isHidden = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !isHidden);
        if (icon) icon.style.transform = isHidden ? "rotate(45deg)" : "rotate(0deg)";
      });
    });

    // Facebook Page URL Updater
    const fbForm = document.getElementById("studio-fb-form");
    const fbInput = document.getElementById("studio-fb-url");
    if (fbForm && fbInput) {
      fbInput.value = window.FactMinuteStore.getFacebookUrl();
      fbForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const url = fbInput.value.trim();
        if (!url) return;
        window.FactMinuteStore.setFacebookUrl(url);
        renderLayout("about");
        showToast("Facebook Page link updated across all pages!");
      });
    }

    // Add New Video Form
    const addVideoForm = document.getElementById("studio-video-form");
    if (addVideoForm) {
      addVideoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("sv-title").value.trim();
        const category = document.getElementById("sv-category").value;
        const duration = document.getElementById("sv-duration").value.trim() || "0:58";
        const fbUrl = document.getElementById("sv-fb-url").value.trim();
        const thumb = document.getElementById("sv-thumb").value;
        const summary = document.getElementById("sv-summary").value.trim();
        if (!title || !summary) return;

        window.FactMinuteStore.addVideo({
          id: "vid-" + Date.now(),
          title,
          category,
          duration,
          views: "New",
          likes: 1,
          publishedAt: new Date().toISOString().slice(0, 10),
          thumbnail: thumb,
          fbUrl: fbUrl || window.FactMinuteStore.getFacebookUrl(),
          embedUrl: fbUrl,
          summary,
          factPoints: [summary]
        });

        addVideoForm.reset();
        showToast("New Video added! Check the Videos page.");
      });
    }

    // Add New Photo Form
    const addPhotoForm = document.getElementById("studio-photo-form");
    if (addPhotoForm) {
      addPhotoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("sp-title").value.trim();
        const category = document.getElementById("sp-category").value;
        const imageUrl = document.getElementById("sp-image-url").value.trim() || "assets/images/photo-fact-aurora.jpg";
        const caption = document.getElementById("sp-caption").value.trim();
        if (!title || !caption) return;

        window.FactMinuteStore.addPhoto({
          id: "pho-" + Date.now(),
          title,
          category,
          image: imageUrl,
          likes: 1,
          date: new Date().toISOString().slice(0, 10),
          source: "Fact Minute FB",
          caption,
          fbUrl: window.FactMinuteStore.getFacebookUrl()
        });

        addPhotoForm.reset();
        showToast("New Photo Fact added! Check the Photos page.");
      });
    }
  }

  return {
    initHomePage,
    initVideosPage,
    initPhotosPage,
    initReviewsPage,
    initAboutPage,
    openVideoModal,
    openPhotoModal,
    openLoginModal,
    showToast
  };
})();
