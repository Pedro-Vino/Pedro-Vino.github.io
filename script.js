(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");
  const themeLabel = document.querySelector(".theme-label");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  const startButton = document.querySelector(".start-button");
  const startMenu = document.getElementById("start-menu");

  const progressBar = document.querySelector(".reading-progress");
  const clockEl = document.getElementById("system-clock");
  const trayStatus = document.querySelector(".tray-status");

  const copyButton = document.querySelector(".copy-button");
  const copyFeedback = document.querySelector(".copy-feedback");
  const dialog = document.getElementById("feedback-dialog");
  const dialogMessage = document.getElementById("dialog-message");

  // --- Áudio retrô (sempre mutado por padrão) ---
  let sfxEnabled = false;
  let audioCtx = null;

  const ensureAudio = () => {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const playTone = (freq, duration = 0.06, type = "square", gainVal = 0.03) => {
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const playDialupEasterEgg = () => {
    const ctx = ensureAudio();
    if (!ctx) return;

    const tones = [980, 1420, 760, 1850, 1180, 2100, 640, 1560];
    tones.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sawtooth" : "square";
      const start = ctx.currentTime + idx * 0.085;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.035, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.08);
    });
  };

  const syncSfxButtons = () => {
    const label = sfxEnabled ? "SFX: ON" : "SFX: OFF";
    const trayLabel = sfxEnabled ? "Som: ON" : "Som: OFF";
    document.querySelectorAll(".nav-sfx-toggle").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(sfxEnabled));
      const span = btn.querySelector(".nav-sfx-label");
      if (span) span.textContent = label;
    });
    document.querySelectorAll(".sfx-toggle").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(sfxEnabled));
      btn.textContent = trayLabel;
    });
  };

  document.querySelectorAll(".nav-sfx-toggle, .sfx-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) ensureAudio();
      syncSfxButtons();
      playTone(sfxEnabled ? 740 : 420, 0.07);
    });
  });

  document.querySelector(".dialup-toggle")?.addEventListener("click", () => {
    if (trayStatus) trayStatus.textContent = "Discando 56k...";
    if (sfxEnabled) {
      playDialupEasterEgg();
    } else {
      showMessage("Ative 'Som: OFF/ON' para ouvir o som de conexão discada 56k.");
    }
    window.setTimeout(() => {
      if (trayStatus) trayStatus.textContent = "Sistema pronto";
    }, 900);
  });

  // --- Tema Claro / Escuro ---
  const applyTheme = (tema) => {
    const isLight = tema === "claro";
    root.setAttribute("data-tema", isLight ? "claro" : "escuro");
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#dce5ff" : "#0a0047");
    }
    if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
    if (themeLabel) themeLabel.textContent = isLight ? "Tema escuro" : "Tema claro";
    themeToggle?.setAttribute("aria-label", isLight ? "Mudar para tema escuro" : "Mudar para tema claro");
    try {
      localStorage.setItem("pedro-dev-tema", tema);
    } catch (_) {}
  };

  const savedTheme = (() => {
    try {
      return localStorage.getItem("pedro-dev-tema");
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "claro" ? "claro" : "escuro");

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-tema");
    applyTheme(current === "claro" ? "escuro" : "claro");
    playTone(620, 0.06);
  });

  // --- Menu Mobile & Menu Iniciar ---
  menuToggle?.addEventListener("click", () => {
    const open = primaryNav?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(open)));
    playTone(520, 0.05);
  });

  primaryNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const setStartOpen = (open) => {
    if (!startMenu || !startButton) return;
    startMenu.hidden = !open;
    startButton.setAttribute("aria-expanded", String(open));
  };

  startButton?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !startMenu?.hidden;
    setStartOpen(!isOpen);
    playTone(580, 0.06);
  });

  startMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setStartOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (startMenu && !startMenu.hidden && !startMenu.contains(e.target) && !startButton?.contains(e.target)) {
      setStartOpen(false);
    }
  });

  // --- Controles de Janela & Abas da Taskbar ---
  const windows = Array.from(document.querySelectorAll(".os-window"));
  const taskTabs = Array.from(document.querySelectorAll(".task-tab"));

  document.querySelectorAll("[data-window-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-window-action");
      const win = btn.closest(".os-window");
      const stateEl = win?.querySelector(".window-state");
      if (!win) return;

      if (action === "minimize") {
        const min = win.classList.toggle("is-minimized");
        if (stateEl) stateEl.textContent = min ? "[MIN]" : "";
        playTone(440, 0.05);
      } else if (action === "maximize") {
        const max = win.classList.toggle("is-maximized");
        btn.setAttribute("aria-pressed", String(max));
        if (stateEl) stateEl.textContent = max ? "[MAX]" : "";
        playTone(680, 0.05);
      } else if (action === "close") {
        win.classList.add("is-closed");
        if (trayStatus) trayStatus.textContent = `Janela ocultada (${win.id})`;
        playTone(340, 0.07);
      }
    });
  });

  taskTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-window-target");
      const targetWin = targetId ? document.getElementById(targetId) : null;
      if (!targetWin) return;
      targetWin.classList.remove("is-closed", "is-minimized");
      const stateEl = targetWin.querySelector(".window-state");
      if (stateEl && stateEl.textContent === "[MIN]") stateEl.textContent = "";
      targetWin.scrollIntoView({ behavior: "smooth", block: "start" });
      playTone(640, 0.05);
    });
  });

  const updateActiveTab = () => {
    const scrollPos = window.scrollY + 180;
    let currentId = windows[0]?.id || "";
    windows.forEach((win) => {
      if (!win.classList.contains("is-closed") && win.offsetTop <= scrollPos) {
        currentId = win.id;
      }
    });
    taskTabs.forEach((tab) => {
      tab.classList.toggle("is-active", tab.getAttribute("data-window-target") === currentId);
    });
  };

  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (progressBar) {
      progressBar.style.setProperty("--progress", `${pct.toFixed(1)}%`);
    }
    updateActiveTab();
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // --- Relógio da Taskbar ---
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hh}:${mm}`;
  };
  updateClock();
  window.setInterval(updateClock, 15000);

  // --- Copiar E-mail & Dialog ---
  const showMessage = (msg) => {
    if (dialog && typeof dialog.showModal === "function" && dialogMessage) {
      dialogMessage.textContent = msg;
      dialog.showModal();
    }
  };

  document.querySelectorAll("[data-dialog-close]").forEach((btn) => {
    btn.addEventListener("click", () => dialog?.close());
  });

  copyButton?.addEventListener("click", async () => {
    const email = "pedro.vinisillva@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    if (copyFeedback) copyFeedback.textContent = "Copiado!";
    playTone(880, 0.07);
    showMessage(`E-mail ${email} copiado para a área de transferência.`);
  });
})();
