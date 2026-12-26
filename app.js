/* KALEOS — Şafak Masaüstü Web Simülatörü
 * Saf HTML/CSS/JS arayüz ikizi (tescilli çekirdek/WASM kodu içermez).
 */
(() => {
  "use strict";

  // ------------------------------------------------------------------
  // Sabitler & Temalar
  // ------------------------------------------------------------------
  const THEMES = {
    obsidian: { name: "Obsidian", gem: ["#5eead4", "#10b981", "#064e3b"], wave: "#64748b", alpha: 0.28 },
    safak: { name: "Şafak", gem: ["#f59e7d", "#c4583c", "#7c2d12"], wave: "#8b7e74", alpha: 0.22 },
    hisar: { name: "Hisar", gem: ["#7dd3fc", "#2dd4bf", "#0c4a6e"], wave: "#60a5fa", alpha: 0.24 },
  };

  const WALLPAPERS = [
    { id: "obsidian-flow", name: "Obsidian Akış" },
    { id: "safak-ufku", name: "Şafak Ufku" },
    { id: "sisli-vadi", name: "Sisli Vadi" },
    { id: "harmonik-cam", name: "Harmonik Cam" },
  ];

  const MUSIC_TRACKS = [
    { title: "Şafak Rüzgârı", artist: "KALEOS Ambience" },
    { title: "Silikon Nabzı", artist: "BCM2711 Synth" },
    { title: "Hisar Gecesi", artist: "Citadel Lo-Fi" },
  ];

  const PID_TABLE = [
    { pid: 0, name: "kernel", role: "EL1 Supervisor", core: "All", status: "Running", mem: "18.4 MB" },
    { pid: 1, name: "service_registry", role: "Broker", core: "Core 0", status: "Running", mem: "1.2 MB" },
    { pid: 2, name: "watchdog", role: "Sentinel (5.0s)", core: "Core 0", status: "Running", mem: "0.8 MB" },
    { pid: 3, name: "audio_service", role: "PWM1 / HDMI0 Audio", core: "Core 1", status: "Running", mem: "2.4 MB" },
    { pid: 4, name: "storage_service", role: "VFS / FAT32 / Ext2", core: "Core 1", status: "Running", mem: "6.8 MB" },
    { pid: 5, name: "network_service", role: "GENET v5 / smoltcp", core: "Core 2", status: "Running", mem: "5.1 MB" },
    { pid: 6, name: "gpu_service", role: "VideoCore VI FB", core: "Core 0", status: "Running", mem: "16.0 MB" },
    { pid: 7, name: "wasm_executor", role: "WASM MVP Sandbox", core: "Core 3", status: "Running", mem: "4.0 MB" },
    { pid: 8, name: "animus_service", role: "Otonom Zihin", core: "Core 3", status: "Running", mem: "12.6 MB" },
    { pid: 10, name: "kale_shell", role: "Şafak Window Server", core: "Core 0", status: "Running", mem: "24.2 MB" },
    { pid: 11, name: "vlinux_service", role: "POSIX Pico Process", core: "Core 3", status: "Running", mem: "9.4 MB" },
    { pid: 14, name: "echo_server", role: "IPC Responder", core: "Core 3", status: "Running", mem: "0.5 MB" },
    { pid: 15, name: "ipc_bench", role: "SLA Client (p50)", core: "Core 3", status: "Idle", mem: "0.6 MB" },
  ];

  const DETAIL_TABS = [
    { id: 1, title: "Sistem", heading: "Sistem", subtitle: "Ses, işlemci, bellek ve depolama", icon: "system" },
    { id: 8, title: "Ekran", heading: "Ekran", subtitle: "Parlaklık, çözünürlük ve görüntü ayarları", icon: "display" },
    { id: 2, title: "Bluetooth ve Cihaz", heading: "Bluetooth ve Cihazlar", subtitle: "Kablosuz cihazlar, fare ve çevre birimleri", icon: "bluetooth" },
    { id: 3, title: "Ağ ve İnternet", heading: "Ağ ve İnternet", subtitle: "Wi-Fi, kablolu ağ ve uzak masaüstü (VNC)", icon: "network" },
    { id: 4, title: "Kişiselleştirme", heading: "Kişiselleştirme", subtitle: "Tema, duvar kâğıdı, kartlar ve yazı tipi", icon: "personalize" },
    { id: 5, title: "Saat ve Dil", heading: "Saat ve Dil", subtitle: "Masaüstü saati, NTP ve klavye düzeni", icon: "clock" },
    { id: 6, title: "Güç ve Soğutma", heading: "Güç ve Soğutma", subtitle: "Sıcaklık, soğutma fanı, GPIO ve güç", icon: "power" },
    { id: 7, title: "Güvenlik ve Bilgi", heading: "Güvenlik ve Bilgi", subtitle: "BCM2711 donanım, TRNG ve sürüm bilgisi", icon: "security" },
  ];

  const SEARCH_CATALOG = [
    { tab: 1, title: "Ses düzeyi ve ses kanalları", subtitle: "Müzik, video ve sistem sesleri", keywords: "ses muzik volume mikser hoparlor" },
    { tab: 1, title: "İşlemci, bellek ve depolama", subtitle: "4× Cortex-A72 yükü, RAM ve VFS", keywords: "cpu islemci ram bellek depolama vfs disk" },
    { tab: 8, title: "Parlaklık ve ekran", subtitle: "Ekran parlaklığı ve VSync", keywords: "parlaklik vsync hdmi ekran goruntu" },
    { tab: 8, title: "Ekran çözünürlüğü", subtitle: "1920×1080, 1600×900 veya 1280×720", keywords: "cozunurluk resolution 1920 1080 1280 720" },
    { tab: 2, title: "Bluetooth 5.0", subtitle: "Cihaz arama ve eşleştirme (CYW43455)", keywords: "bluetooth bt ble a2dp kulaklik" },
    { tab: 2, title: "İmleç hızı", subtitle: "USB xHCI işaretçi hızı", keywords: "fare mouse imlec hizi" },
    { tab: 3, title: "Wi-Fi", subtitle: "Açma, kapama ve bağlı ağ", keywords: "wifi ag internet ssid kablosuz" },
    { tab: 3, title: "Uzak masaüstü (VNC)", subtitle: "RFB 003.008 bağlantı noktası 5900", keywords: "vnc rfb 5900 uzak erisim" },
    { tab: 4, title: "Temalar", subtitle: "Obsidian, Şafak ve Hisar", keywords: "tema renk palet obsidian safak hisar kisisellestirme" },
    { tab: 4, title: "Duvar kâğıdı", subtitle: "Obsidian Akış, Şafak Ufku, Sisli Vadi, Harmonik Cam", keywords: "duvar kagidi wallpaper arka plan" },
    { tab: 4, title: "Masaüstü kartları", subtitle: "Takvim, sistem ve müzik kartlarını göster/gizle", keywords: "kart widget takvim muzik sistem goster gizle" },
    { tab: 4, title: "Yazı tipi", subtitle: "Kale Sans, Kale Mono ve Kale Kalem", keywords: "yazi tipi font mono sans kalem" },
    { tab: 5, title: "Klavye düzeni", subtitle: "TR-Q, TR-F ve EN", keywords: "klavye dil turkce layout tr-q tr-f" },
    { tab: 5, title: "İnternetten saat eşitle (NTP)", subtitle: "Otomatik saat senkronizasyonu", keywords: "saat clock ntp esitle" },
    { tab: 6, title: "Soğutma fanı", subtitle: "GPIO 14/18 aktif soğutma", keywords: "fan sogutma sicaklik termal gpio" },
    { tab: 6, title: "ACT LED ve GPIO çıkışları", subtitle: "Yeşil kart ışığı, GPIO 17 ve 27", keywords: "led act gpio 17 27 pin" },
    { tab: 6, title: "Yeniden başlat ve kapat", subtitle: "İki aşamalı güvenli güç denetimi", keywords: "guc reboot kapat shutdown" },
    { tab: 7, title: "Donanımsal TRNG testi", subtitle: "FIPS 140-3 rastgele sayı üreteci", keywords: "trng fips guvenlik watchdog" },
    { tab: 7, title: "Sürüm ve kısayollar", subtitle: "KALEOS v1.0-BETA · BCM2711 özeti", keywords: "hakkinda bilgi surum kisayol bcm2711" },
  ];

  const APP_DEFS = [
    { id: "settings", title: "Kontrol Merkezi", short: "Ayarlar", icon: "settings", w: 860, h: 560 },
    { id: "terminal", title: "vLinux Terminal (PID 11)", short: "Terminal", icon: "terminal", w: 660, h: 420 },
    { id: "files", title: "Dosya Yöneticisi (VFS)", short: "Dosyalar", icon: "files", w: 680, h: 440 },
    { id: "notepad", title: "Citadel Pro Not Defteri", short: "Not Defteri", icon: "notepad", w: 600, h: 420 },
    { id: "taskmgr", title: "Görev Yöneticisi & Telemetri", short: "Görevler", icon: "taskmgr", w: 680, h: 470 },
    { id: "animus", title: "Animus Otonom Zihin (PID 8)", short: "Animus AI", icon: "animus", w: 500, h: 490 },
    { id: "calc", title: "Hesap Makinesi", short: "Hesap", icon: "calc", w: 320, h: 430 },
  ];

  // ------------------------------------------------------------------
  // Uygulama Durumu (Tekillik Kaynağı — Reactive SSOT)
  // ------------------------------------------------------------------
  const state = {
    theme: "obsidian",
    wallpaper: "obsidian-flow",
    showCards: true,
    fontFamily: "Kale Sans",
    volume: 75,
    brightness: 90,
    resolution: "1920×1080",
    vsync: true,
    wifiEnabled: true,
    wifiSsid: "KALEOS-Lab-5G",
    btEnabled: true,
    vncEnabled: true,
    mouseSpeed: "Orta",
    keyboardLayout: "TR-Q",
    ntpEnabled: true,
    fanOn: true,
    actLed: true,
    gpio17: false,
    gpio27: true,
    rebootArmed: false,
    shutdownArmed: false,
    trngStatus: "OK",
    tempC: 47.0,
    tempHistory: [46.5, 46.8, 47.0, 47.2, 46.9, 47.0, 47.1, 46.8, 47.0, 47.0, 47.1, 47.0],
    cores: [26, 18, 22, 31],
    ramPct: 28,
    uptimeSec: 1842,
    musicPlaying: false,
    musicTrack: 0,
    musicProg: 28,
    settingsTab: 0, // 0 = Hub, 1..8 = Detail
    settingsQuery: "",
    filesPath: "/",
    filesView: "list",
    notepadPath: "/home/notlar.txt",
    termHistory: [],
    termHistIdx: -1,
    termLines: [
      { cls: "accent", text: "KALEOS vLinux Pico Process (PID 11 · Core 3)" },
      { cls: "muted", text: "Komut listesi için 'help', sistem özeti için 'neofetch', hız testi için 'ipc-bench' yazın." },
    ],
    animusMessages: [
      { role: "bot", text: "Merhaba! Ben Animus (PID 8). Tema değiştirebilir, fanı kontrol edebilir, pencere açabilir veya KALEOS hakkında bilgi verebilirim." },
    ],
    calcExpr: "0",
    calcAcc: null,
    calcOp: null,
    calcFresh: true,
    vfs: {
      "/etc/kaleos-release": "NAME=KALEOS\nVERSION=1.0-BETA\nARCH=aarch64-unknown-none\nTARGET=BCM2711 (Raspberry Pi 4B)\nIPC_P50=2056 cycles (~1.37 us)\n",
      "/etc/desktop.cfg": "theme=obsidian\nwallpaper=obsidian-flow\nfont=Kale Sans\nkeyboard=TR-Q\nshow_cards=true\n",
      "/home/notlar.txt": "KALEOS Web Masaüstü Simülatörü Notları\n\n- Kontrol Merkezi Hub'dan detay sekmelerine geçin.\n- Terminalde 'neofetch', 'ps' veya 'ipc-bench' deneyin.\n- Güç ve Soğutma sekmesinde fanı kapatıp Görev Yöneticisi'nde sıcaklığı izleyin!\n",
      "/home/mimari.md": "# KALEOS Mimari Özeti\n\n- Çekirdek: EL1 Rust #![no_std], 0-FPU, 0-panik\n- IPC: Kilitsiz SPSC + Fastpath V2 (p50: 1.37 us / 727k RPC/s)\n- Masaüstü: Şafak Compositor & kale_shell (PID 10)\n- Uyumluluk: vLinux Pico Process (PID 11, 90+ syscall)\n",
      "/bin/busybox": "[Simüle ELF64 ikili — Musl/Busybox applet paketi]\n",
      "/var/log/boot.log": "[0.000s] EL1 kernel8.img initialized (BCM2711 Cortex-A72 x4)\n[0.142s] service_registry (PID 1) online\n[0.198s] watchdog (PID 2) armed (5.0s heartbeat)\n[0.412s] gpu_service (PID 6) 1920x1080 ARGB8888 ready\n[0.684s] kale_shell (PID 10) Safak desktop mounted\n",
    },
    windows: {}, // id -> { el, z, minimized, maximized, x, y, w, h }
    topZ: 30,
    focusedId: null,
  };

  // ------------------------------------------------------------------
  // Yardımcılar
  // ------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function foldTr(str) {
    const map = { "ç": "c", "Ç": "c", "ğ": "g", "Ğ": "g", "ı": "i", "İ": "i", "ö": "o", "Ö": "o", "ş": "s", "Ş": "s", "ü": "u", "Ü": "u" };
    let out = "";
    for (const ch of String(str)) out += map[ch] || ch.toLowerCase();
    return out;
  }

  function toast(msg) {
    const area = $("toast-area");
    if (!area) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    area.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 220ms ease";
      setTimeout(() => el.remove(), 240);
    }, 2600);
  }

  function appIcon(kind, size = 22) {
    const base = `viewBox="0 0 32 32" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"`;
    switch (kind) {
      case "kale":
        return `<svg viewBox="0 0 32 32" width="${size}" height="${size}"><polygon points="16,3 27,8 25,22 16,29 7,22 5,8" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/><path d="M12.5,11 V21 M12.5,16 L20,11 M15,14.8 L20.5,21" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;
      case "settings":
      case "system":
        return `<svg ${base}><rect x="4" y="9" width="24" height="14" rx="7"></rect><circle cx="21" cy="16" r="3.6" fill="currentColor" fill-opacity="0.28"></circle><line x1="9" y1="16" x2="13" y2="16"></line></svg>`;
      case "terminal":
        return `<svg ${base}><rect x="4" y="6" width="24" height="20" rx="3.5"></rect><polyline points="9,13 13,16.5 9,20"></polyline><line x1="16" y1="20" x2="22" y2="20"></line></svg>`;
      case "files":
        return `<svg ${base}><path d="M4,25 V8 A2,2 0 0 1 6,6 H12 L15,10 H26 A2,2 0 0 1 28,12 V25 A2,2 0 0 1 26,27 H6 A2,2 0 0 1 4,25 Z"></path></svg>`;
      case "notepad":
        return `<svg ${base}><rect x="6" y="4" width="20" height="24" rx="3"></rect><line x1="10.5" y1="11" x2="21.5" y2="11"></line><line x1="10.5" y1="16" x2="21.5" y2="16"></line><line x1="10.5" y1="21" x2="17" y2="21"></line></svg>`;
      case "taskmgr":
      case "power":
        return `<svg ${base}><path d="M6 22 A11 11 0 1 1 26 22"></path><line x1="16" y1="18" x2="21.5" y2="11"></line><circle cx="16" cy="18" r="1.8" fill="currentColor"></circle></svg>`;
      case "animus":
        return `<svg ${base}><path d="M16,4 L19,13 L28,16 L19,19 L16,28 L13,19 L4,16 L13,13 Z" fill="currentColor" fill-opacity="0.16"></path></svg>`;
      case "calc":
        return `<svg ${base}><rect x="6" y="4" width="20" height="24" rx="3"></rect><line x1="10" y1="10" x2="22" y2="10"></line><circle cx="11.5" cy="16" r="1" fill="currentColor"></circle><circle cx="16" cy="16" r="1" fill="currentColor"></circle><circle cx="20.5" cy="16" r="1" fill="currentColor"></circle><circle cx="11.5" cy="21.5" r="1" fill="currentColor"></circle><circle cx="16" cy="21.5" r="1" fill="currentColor"></circle><circle cx="20.5" cy="21.5" r="1" fill="currentColor"></circle></svg>`;
      case "personalize":
        return `<svg ${base}><rect x="4" y="8" width="24" height="16" rx="3"></rect><circle cx="10" cy="14" r="1.3" fill="currentColor"></circle><circle cx="15" cy="14" r="1.3" fill="currentColor"></circle><circle cx="20" cy="14" r="1.3" fill="currentColor"></circle><line x1="9" y1="19" x2="23" y2="19"></line></svg>`;
      case "network":
        return `<svg ${base}><path d="M5 13 A16 16 0 0 1 27 13"></path><path d="M9 17.5 A10.5 10.5 0 0 1 23 17.5"></path><path d="M13 21.5 A5 5 0 0 1 19 21.5"></path><circle cx="16" cy="25" r="1.4" fill="currentColor"></circle></svg>`;
      case "display":
        return `<svg ${base}><rect x="3.5" y="6" width="25" height="17" rx="2.5"></rect><line x1="16" y1="23" x2="16" y2="27"></line><line x1="10" y1="27" x2="22" y2="27"></line></svg>`;
      case "security":
        return `<svg ${base}><path d="M16 4 L26 8 V16 C26 22 21.5 26 16 28 C10.5 26 6 22 6 16 V8 Z" fill="currentColor" fill-opacity="0.14"></path><path d="M12.5 16.5 L15 19 L20 13.5"></path></svg>`;
      case "bluetooth":
        return `<svg ${base}><polyline points="10,11 22,21 16,27 16,5 22,11 10,21"></polyline></svg>`;
      case "clock":
        return `<svg ${base}><circle cx="16" cy="16" r="11"></circle><polyline points="16,10 16,16 21,19"></polyline></svg>`;
      default:
        return `<svg ${base}><circle cx="16" cy="16" r="10"></circle></svg>`;
    }
  }

  function wavePathsSvg(color, baseAlpha, linesCount = 20) {
    const paths = [];
    for (let i = 0; i < linesCount; i++) {
      const yBase = 100 + i * 12;
      const amp1 = 34 + i * 1.1;
      const amp2 = 20 + i * 0.65;
      const phase = i * 0.14;
      const op = (baseAlpha * (0.3 + 0.7 * Math.sin((i / (linesCount - 1)) * Math.PI * 0.85))).toFixed(3);
      let d = "";
      for (let x = 0; x <= 1200; x += 28) {
        const xn = x / 1200;
        const y = yBase + Math.sin(xn * Math.PI * 2.4 - phase) * amp1 + Math.cos(xn * Math.PI * 4.1 + phase * 0.8) * amp2 * 0.42 - xn * 18;
        d += (x === 0 ? `M${x},${y.toFixed(1)}` : ` L${x},${y.toFixed(1)}`);
      }
      paths.push(`<path d="${d}" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="${i % 4 === 0 ? 1.5 : 1.1}" />`);
    }
    return `<svg viewBox="0 0 1200 360" preserveAspectRatio="none" class="w-full h-full block">${paths.join("")}</svg>`;
  }

  // ------------------------------------------------------------------
  // Tema, Duvar Kâğıdı & Global HUD Senkronizasyonu
  // ------------------------------------------------------------------
  function applyTheme(themeKey) {
    if (!THEMES[themeKey]) return;
    state.theme = themeKey;
    document.documentElement.setAttribute("data-theme", themeKey);
    renderWallpaperArt();
    renderQuickPanel();
    if (state.windows.settings) renderSettingsWindow();
    if (state.windows.taskmgr) renderTaskmgrWindow();
  }

  function applyWallpaper(wpId) {
    state.wallpaper = wpId;
    $("desktop").setAttribute("data-wallpaper", wpId);
    renderWallpaperArt();
    if (state.windows.settings && state.settingsTab === 4) renderSettingsWindow();
  }

  function applyFont(fontName) {
    state.fontFamily = fontName;
    document.body.classList.remove("font-kale-mono", "font-kale-kalem");
    if (fontName === "Kale Mono") document.body.classList.add("font-kale-mono");
    else if (fontName === "Kale Kalem") document.body.classList.add("font-kale-kalem");
  }

  function applyBrightness(val) {
    state.brightness = Math.max(30, Math.min(100, Number(val)));
    const opacity = ((100 - state.brightness) / 100) * 0.65;
    $("brightness-veil").style.opacity = opacity.toFixed(2);
    $("quick-bright-val").textContent = `%${state.brightness}`;
    $("quick-bright-slider").value = String(state.brightness);
  }

  function renderWallpaperArt() {
    const t = THEMES[state.theme];
    const art = $("wallpaper-art");
    if (state.wallpaper === "harmonik-cam") {
      art.innerHTML = `<svg viewBox="0 0 1440 900" preserveAspectRatio="none" class="w-full h-full opacity-45">
        <circle cx="280" cy="700" r="340" fill="none" stroke="${t.wave}" stroke-opacity="0.22" stroke-width="1.5"/>
        <circle cx="1160" cy="220" r="290" fill="none" stroke="${t.wave}" stroke-opacity="0.22" stroke-width="1.5"/>
        <circle cx="1160" cy="220" r="190" fill="none" stroke="${t.wave}" stroke-opacity="0.16" stroke-width="1.2"/>
      </svg>`;
    } else {
      art.innerHTML = `<div class="absolute inset-x-0 bottom-0 h-[48%]">${wavePathsSvg(t.wave, t.alpha * 0.65, 16)}</div>`;
    }
  }

  function syncHud() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const timeStr = `${hh}:${mm}`;
    $("pill-clock").textContent = timeStr;
    $("desk-clock").textContent = timeStr;
    const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    $("desk-date").textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]}`;
    $("cal-month-label").textContent = months[now.getMonth()];

    $("pill-wifi-dot").style.background = state.wifiEnabled ? "var(--k-ok)" : "var(--k-danger)";
    $("pill-wifi-txt").textContent = state.wifiEnabled ? "Wi-Fi" : "Kapalı";
    $("pill-vol-txt").textContent = `%${state.volume}`;
    $("pill-kb").textContent = state.keyboardLayout;
    $("desk-cards").classList.toggle("hidden-cards", !state.showCards);

    const avgCpu = Math.round(state.cores.reduce((a, b) => a + b, 0) / state.cores.length);
    $("desk-cpu-bar").style.width = `${avgCpu}%`;
    $("desk-cpu-val").textContent = `%${avgCpu}`;
    $("desk-ram-bar").style.width = `${state.ramPct}%`;
    $("desk-ram-val").textContent = `%${state.ramPct}`;
    const tempRounded = Math.round(state.tempC);
    $("desk-temp-label").textContent = `${tempRounded}°C`;
    $("desk-temp-label").style.color = tempRounded >= 54 ? "var(--k-warn)" : "var(--k-accent)";

    const trk = MUSIC_TRACKS[state.musicTrack];
    $("music-title").textContent = trk.title;
    $("music-artist").textContent = trk.artist;
    $("music-toggle").textContent = state.musicPlaying ? "⏸" : "▶";
    $("music-bar-fill").style.width = `${state.musicProg}%`;

    $("quick-vol-val").textContent = `%${state.volume}`;
    $("quick-vol-slider").value = String(state.volume);
    $("quick-bright-val").textContent = `%${state.brightness}`;
    $("quick-bright-slider").value = String(state.brightness);
  }

  function renderCalendar() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const today = now.getDate();
    const first = new Date(y, m, 1).getDay();
    const lead = (first + 6) % 7; // Pazartesi başlangıç
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const dows = ["P", "S", "Ç", "P", "C", "C", "P"];
    let html = dows.map((d) => `<div class="cal-dow">${d}</div>`).join("");
    for (let i = 0; i < lead; i++) html += `<div class="cal-day muted"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      html += `<div class="cal-day${d === today ? " today" : ""}">${d}</div>`;
    }
    $("cal-grid").innerHTML = html;
  }

  // ------------------------------------------------------------------
  // Dock & Launcher & Quick Settings
  // ------------------------------------------------------------------
  function renderDock() {
    const dock = $("dock");
    const items = APP_DEFS.map((app) => {
      const w = state.windows[app.id];
      const isOpen = !!w;
      const isFocused = state.focusedId === app.id && w && !w.minimized;
      return `
        <button type="button" class="dock-btn${isFocused ? " active" : ""}" data-dock-app="${app.id}" title="${esc(app.title)}">
          ${appIcon(app.icon, 22)}
          ${isOpen ? `<span class="dock-dot"></span>` : ""}
        </button>`;
    }).join("");
    dock.innerHTML = `
      <button type="button" class="dock-btn launcher" id="dock-launcher-btn" title="KALEOS Menüsü (Alt+Space)">
        ${appIcon("kale", 24)}
      </button>
      <div class="dock-sep"></div>
      ${items}`;
    $("dock-launcher-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleOverlay("launcher-menu");
      if (!$("launcher-menu").classList.contains("hidden")) {
        renderLauncher($("launcher-search").value);
        $("launcher-search").focus();
      }
    });
    dock.querySelectorAll("[data-dock-app]").forEach((btn) => {
      btn.addEventListener("click", () => openApp(btn.dataset.dockApp, true));
    });
  }

  function renderLauncher(rawQ = "") {
    const q = foldTr(rawQ.trim());
    const list = q ? APP_DEFS.filter((a) => foldTr(a.title).includes(q) || foldTr(a.short).includes(q)) : APP_DEFS;
    $("launcher-grid").innerHTML = list.map((a) => `
      <button type="button" class="launcher-item" data-launch-app="${a.id}">
        <span>${appIcon(a.icon, 26)}</span>
        <span>${esc(a.short)}</span>
      </button>`).join("") || `<div class="col-span-3 text-center text-xs py-4" style="color:var(--k-fg-muted)">Eşleşen uygulama yok</div>`;
    $("launcher-grid").querySelectorAll("[data-launch-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeOverlays();
        openApp(btn.dataset.launchApp);
      });
    });
  }

  function renderQuickPanel() {
    const toggles = [
      { key: "wifiEnabled", label: "Wi-Fi", val: state.wifiEnabled },
      { key: "btEnabled", label: "Bluetooth", val: state.btEnabled },
      { key: "fanOn", label: "Fan", val: state.fanOn },
      { key: "showCards", label: "Kartlar", val: state.showCards },
    ];
    $("quick-toggles").innerHTML = toggles.map((t) => `
      <button type="button" class="quick-tile${t.val ? " on" : ""}" data-quick-toggle="${t.key}">
        <span>${t.label}</span>
        <span>${t.val ? "Açık" : "Kapalı"}</span>
      </button>`).join("");
    $("quick-toggles").querySelectorAll("[data-quick-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.quickToggle;
        state[k] = !state[k];
        renderQuickPanel();
        syncHud();
        if (state.windows.settings) renderSettingsWindow();
      });
    });

    $("quick-theme-pills").innerHTML = Object.entries(THEMES).map(([k, v]) => `
      <button type="button" class="quick-theme-btn${state.theme === k ? " active" : ""}" data-quick-theme="${k}">${v.name}</button>`).join("");
    $("quick-theme-pills").querySelectorAll("[data-quick-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.quickTheme);
        toast(`Tema: ${THEMES[btn.dataset.quickTheme].name}`);
      });
    });
  }

  function closeOverlays() {
    $("launcher-menu").classList.add("hidden");
    $("quick-panel").classList.add("hidden");
    $("ctx-menu").classList.add("hidden");
  }

  function toggleOverlay(id) {
    const target = $(id);
    const willOpen = target.classList.contains("hidden");
    closeOverlays();
    if (willOpen) target.classList.remove("hidden");
  }

  // ------------------------------------------------------------------
  // Pencere Yöneticisi (Multi-Window Manager)
  // ------------------------------------------------------------------
  function openApp(appId, toggleIfFocused = false) {
    const def = APP_DEFS.find((a) => a.id === appId);
    if (!def) return;
    if (state.windows[appId]) {
      const w = state.windows[appId];
      if (toggleIfFocused && !w.minimized && state.focusedId === appId) {
        minimizeWin(appId);
        return;
      }
      w.minimized = false;
      w.el.classList.remove("minimized");
      focusWin(appId);
      return;
    }

    const el = document.createElement("section");
    el.className = "k-win";
    el.dataset.winId = appId;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const count = Object.keys(state.windows).length;
    const w = Math.min(def.w, Math.max(300, vw - 40));
    const h = Math.min(def.h, Math.max(320, vh - 160));
    let x = Math.round((vw - w) / 2 + (appId === "settings" ? 90 : (count % 4) * 28 - 20));
    let y = Math.round(Math.max(62, (vh - h - 76) / 2 + (count % 4) * 20));
    x = Math.max(12, Math.min(vw - w - 12, x));
    y = Math.max(58, Math.min(vh - h - 90, y));

    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    el.innerHTML = `
      <header class="k-win-titlebar" data-drag-handle="${appId}">
        <div class="k-win-title-left">
          <span class="k-win-title-icon">${appIcon(def.icon, 16)}</span>
          <span class="truncate">${esc(def.title)}</span>
        </div>
        <div class="k-win-controls">
          <button type="button" class="k-win-btn" data-win-min="${appId}" title="Küçült">—</button>
          <button type="button" class="k-win-btn" data-win-max="${appId}" title="Tam ekran">□</button>
          <button type="button" class="k-win-btn close" data-win-close="${appId}" title="Kapat">×</button>
        </div>
      </header>
      <div class="k-win-body" id="win-body-${appId}"></div>`;

    $("windows-layer").appendChild(el);
    state.windows[appId] = { el, z: ++state.topZ, minimized: false, maximized: false, x, y, w, h };

    el.addEventListener("pointerdown", () => focusWin(appId));
    el.querySelector("[data-win-min]").addEventListener("click", (e) => { e.stopPropagation(); minimizeWin(appId); });
    el.querySelector("[data-win-max]").addEventListener("click", (e) => { e.stopPropagation(); toggleMaxWin(appId); });
    el.querySelector("[data-win-close]").addEventListener("click", (e) => { e.stopPropagation(); closeWin(appId); });
    attachDrag(el.querySelector("[data-drag-handle]"), appId);

    renderAppContent(appId);
    focusWin(appId);
    renderDock();
  }

  function focusWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    Object.values(state.windows).forEach((item) => item.el.classList.remove("focused"));
    w.z = ++state.topZ;
    w.el.style.zIndex = String(w.z);
    w.el.classList.add("focused");
    state.focusedId = appId;
    renderDock();
  }

  function minimizeWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    w.minimized = true;
    w.el.classList.add("minimized");
    if (state.focusedId === appId) state.focusedId = null;
    renderDock();
  }

  function toggleMaxWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    w.maximized = !w.maximized;
    w.el.classList.toggle("maximized", w.maximized);
    focusWin(appId);
  }

  function closeWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    w.el.remove();
    delete state.windows[appId];
    if (state.focusedId === appId) state.focusedId = null;
    renderDock();
  }

  function attachDrag(handle, appId) {
    let dragging = false;
    let sx = 0, sy = 0, ox = 0, oy = 0;
    handle.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || window.innerWidth < 768) return;
      const w = state.windows[appId];
      if (!w || w.maximized) return;
      dragging = true;
      sx = e.clientX;
      sy = e.clientY;
      ox = w.el.offsetLeft;
      oy = w.el.offsetTop;
      handle.setPointerCapture(e.pointerId);
      focusWin(appId);
    });
    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const w = state.windows[appId];
      if (!w) return;
      const nx = Math.max(0, Math.min(window.innerWidth - 120, ox + e.clientX - sx));
      const ny = Math.max(48, Math.min(window.innerHeight - 100, oy + e.clientY - sy));
      w.el.style.left = `${nx}px`;
      w.el.style.top = `${ny}px`;
    });
    handle.addEventListener("pointerup", () => { dragging = false; });
    handle.addEventListener("pointercancel", () => { dragging = false; });
    handle.addEventListener("dblclick", (e) => {
      if (!e.target.closest("button") && window.innerWidth >= 768) toggleMaxWin(appId);
    });
  }

  function renderAppContent(appId) {
    if (appId === "settings") renderSettingsWindow();
    else if (appId === "terminal") renderTerminalWindow();
    else if (appId === "files") renderFilesWindow();
    else if (appId === "notepad") renderNotepadWindow();
    else if (appId === "taskmgr") renderTaskmgrWindow();
    else if (appId === "animus") renderAnimusWindow();
    else if (appId === "calc") renderCalcWindow();
  }

  // ------------------------------------------------------------------
  // APP 1: Kontrol Merkezi (Hub + 8 Detail Tabs)
  // ------------------------------------------------------------------
  function ccSearchResults(rawQ) {
    const q = foldTr(rawQ.trim());
    if (!q) return [];
    return SEARCH_CATALOG.filter((e) => foldTr(e.title).includes(q) || foldTr(e.subtitle).includes(q) || foldTr(e.keywords).includes(q)).slice(0, 6);
  }

  function renderSettingsWindow() {
    const body = $("win-body-settings");
    if (!body) return;
    const t = THEMES[state.theme];
    const hasQ = state.settingsQuery.trim().length > 0;

    if (state.settingsTab === 0) {
      const fanTxt = state.fanOn ? "Fan" : "Pasif";
      const cards = [
        { tab: 1, icon: "system", title: "Sistem & Ses", desc: "Ses mikseri, işlemci, bellek ve depolama", badge: `Ses %${state.volume}`, dot: "var(--k-accent)" },
        { tab: 6, icon: "power", title: "Performans & Güç", desc: "Sıcaklık, soğutma fanı, GPIO/LED ve güç", badge: `${Math.round(state.tempC)}°C • ${fanTxt}`, dot: state.fanOn ? "var(--k-ok)" : "var(--k-warn)" },
        { tab: 4, icon: "personalize", title: "Kişiselleştirme", desc: "Temalar, duvar kâğıdı, kartlar ve yazı tipi", badge: t.name, dot: "var(--k-accent)" },
        { tab: 3, icon: "network", title: "Ağ & Bağlantı", desc: "Wi-Fi, Ethernet, VNC ve Bluetooth", badge: state.wifiEnabled ? "Wi-Fi Bağlı" : "Çevrimdışı", dot: state.wifiEnabled ? "var(--k-ok)" : "var(--k-danger)" },
        { tab: 8, icon: "display", title: "Görüntü & Ekran", desc: "Parlaklık, çözünürlük ve V3D GPU", badge: state.resolution, dot: "var(--k-accent)" },
        { tab: 7, icon: "security", title: "Cihaz & Güvenlik", desc: "BCM2711 donanım, TRNG ve sürüm bilgisi", badge: state.trngStatus === "PASS" ? "FIPS PASS" : "TRNG OK", dot: "var(--k-ok)" },
      ];

      const lowerHtml = hasQ
        ? `<div class="space-y-2 max-w-2xl mx-auto w-full">${
            ccSearchResults(state.settingsQuery).map((r) => {
              const target = DETAIL_TABS.find((d) => d.id === r.tab) || DETAIL_TABS[0];
              return `<button type="button" data-cc-tab="${r.tab}" class="w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border cursor-pointer" style="background:var(--k-card-bg);border-color:var(--k-line);">
                <div class="min-w-0">
                  <div class="text-sm font-medium truncate">${esc(r.title)}</div>
                  <div class="text-xs truncate" style="color:var(--k-fg-muted)">${esc(r.subtitle)}</div>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-xs border shrink-0" style="color:var(--k-accent);border-color:var(--k-accent-border);background:var(--k-accent-soft)">${target.title}</span>
              </button>`;
            }).join("") || `<div class="text-center text-xs py-6" style="color:var(--k-fg-muted)">Eşleşen ayar bulunamadı.</div>`
          }</div>`
        : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-4xl mx-auto w-full">${
            cards.map((c) => `
              <button type="button" data-cc-tab="${c.tab}" class="cc-card">
                <div class="flex items-start justify-between gap-2 w-full">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style="background:var(--k-accent-soft);color:var(--k-accent);">
                    ${appIcon(c.icon, 24)}
                  </div>
                  <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap" style="background:var(--k-input-bg);border-color:var(--k-line);color:var(--k-fg-muted);">
                    <span class="w-1.5 h-1.5 rounded-full" style="background:${c.dot};"></span>${c.badge}
                  </span>
                </div>
                <div>
                  <div class="text-sm font-semibold">${c.title}</div>
                  <div class="text-xs mt-0.5 leading-snug" style="color:var(--k-fg-muted)">${c.desc}</div>
                </div>
              </button>`).join("")
          }</div>`;

      body.innerHTML = `
        <div class="cc-hub-wrap">
          <div class="cc-waves">${wavePathsSvg(t.wave, t.alpha, 18)}</div>
          <div class="relative z-10 flex flex-col items-center text-center gap-3 pt-2">
            <svg viewBox="0 0 96 96" class="w-16 h-16" style="filter:drop-shadow(0 0 18px var(--k-emblem-glow));">
              <defs>
                <linearGradient id="ccMetal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.95"/>
                  <stop offset="100%" stop-color="#334155" stop-opacity="0.95"/>
                </linearGradient>
                <linearGradient id="ccGem" x1="0.2" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stop-color="${t.gem[0]}"/>
                  <stop offset="55%" stop-color="${t.gem[1]}"/>
                  <stop offset="100%" stop-color="${t.gem[2]}"/>
                </linearGradient>
              </defs>
              <polygon points="48,6 82,22 76,66 48,90 20,66 14,22" fill="url(#ccMetal)" stroke="var(--k-accent)" stroke-width="1.5" stroke-opacity="0.65"/>
              <polygon points="48,13 74,26 69,62 48,82 27,62 22,26" fill="#090d12" fill-opacity="0.92"/>
              <polygon points="48,22 66,34 61,58 48,70 35,58 30,34" fill="url(#ccGem)"/>
              <path d="M40,34 L40,60 M40,47 L57,34 M45,44 L58,59" stroke="#f0fdfa" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div>
              <h2 class="text-xl sm:text-2xl font-semibold tracking-tight">Kontrol Merkezi</h2>
              <p class="text-xs mt-0.5" style="color:var(--k-fg-muted)">KALEOS · Raspberry Pi 4 Model B · 4× Cortex-A72</p>
            </div>
            <div class="cc-search-box flex items-center gap-2 px-3.5 h-10 rounded-full border w-full max-w-md" style="background:var(--k-input-bg);border-color:var(--k-accent-border);">
              <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="var(--k-accent)" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
              <input id="cc-hub-search" type="text" autocomplete="off" value="${esc(state.settingsQuery)}" placeholder="Ayar veya donanım ara…" class="flex-1 bg-transparent outline-none text-xs sm:text-sm min-w-0"/>
              ${hasQ ? `<button id="cc-clear-btn" type="button" class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer" style="border-color:var(--k-line);color:var(--k-fg-muted)">Temizle</button>` : ""}
            </div>
          </div>
          <div class="relative z-10 pt-6">${lowerHtml}</div>
        </div>`;

      const inp = $("cc-hub-search");
      inp.addEventListener("input", (e) => {
        state.settingsQuery = e.target.value;
        renderSettingsWindow();
        const ni = $("cc-hub-search");
        if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
      });
      if ($("cc-clear-btn")) $("cc-clear-btn").addEventListener("click", () => { state.settingsQuery = ""; renderSettingsWindow(); });
      body.querySelectorAll("[data-cc-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.settingsTab = Number(btn.dataset.ccTab);
          state.settingsQuery = "";
          renderSettingsWindow();
        });
      });
      return;
    }

    // Detail View (Sidebar + 8 tabs)
    const active = DETAIL_TABS.find((d) => d.id === state.settingsTab) || DETAIL_TABS[0];
    const row = (label, sub, right) => `
      <div class="flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 rounded-xl border" style="background:var(--k-surface);border-color:var(--k-line);">
        <div class="min-w-0 flex-1">
          <div class="text-sm font-medium">${label}</div>
          <div class="text-xs" style="color:var(--k-fg-muted)">${sub}</div>
        </div>
        <div class="shrink-0 flex items-center gap-2">${right}</div>
      </div>`;
    const sw = (k, v) => `<button type="button" data-st-toggle="${k}" class="k-switch${v ? " on" : ""}" aria-checked="${v}"><span class="k-switch-knob"></span></button>`;

    let paneHtml = "";
    if (hasQ) {
      paneHtml = ccSearchResults(state.settingsQuery).map((r) => {
        const tgt = DETAIL_TABS.find((d) => d.id === r.tab) || DETAIL_TABS[0];
        return `<button type="button" data-cc-tab="${r.tab}" class="w-full text-left flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border cursor-pointer" style="background:var(--k-surface);border-color:var(--k-line);">
          <div><div class="text-sm font-medium">${esc(r.title)}</div><div class="text-xs" style="color:var(--k-fg-muted)">${esc(r.subtitle)}</div></div>
          <span class="px-2 py-0.5 rounded-full text-xs border" style="color:var(--k-accent);border-color:var(--k-accent-border)">${tgt.title}</span>
        </button>`;
      }).join("") || `<div class="text-xs py-6 text-center" style="color:var(--k-fg-muted)">Sonuç bulunamadı.</div>`;
    } else if (active.id === 1) {
      const avg = Math.round(state.cores.reduce((a, b) => a + b, 0) / 4);
      paneHtml = `
        <div class="p-3.5 rounded-xl border space-y-2" style="background:var(--k-surface);border-color:var(--k-line);">
          <div class="flex justify-between text-sm"><span class="font-medium">Genel Ses Düzeyi</span><span id="st-vol-lbl" class="font-mono text-xs" style="color:var(--k-accent)">%${state.volume}</span></div>
          <input id="st-vol-slider" type="range" min="0" max="100" value="${state.volume}" class="kale-slider w-full"/>
        </div>
        ${row("İşlemci ve Bellek", `4× Cortex-A72 yükü: %${avg} · RAM: %${state.ramPct}`, `<button type="button" data-open-other="taskmgr" class="px-3 h-8 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-accent-border);color:var(--k-accent);background:var(--k-accent-soft)">Görev Yöneticisi</button>`)}`;
    } else if (active.id === 8) {
      const resBtns = ["1920×1080", "1600×900", "1280×720"].map((r) => `<button type="button" data-st-res="${r}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.resolution === r ? "var(--k-accent)" : "var(--k-input-bg)"};color:${state.resolution === r ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${state.resolution === r ? "var(--k-accent)" : "var(--k-line)"}">${r}</button>`).join("");
      paneHtml = `
        ${row("Ekran çözünürlüğü", "HDMI0 çıkış modu", `<div class="flex flex-wrap gap-1.5">${resBtns}</div>`)}
        <div class="p-3.5 rounded-xl border space-y-2" style="background:var(--k-surface);border-color:var(--k-line);">
          <div class="flex justify-between text-sm"><span class="font-medium">Ekran Parlaklığı</span><span id="st-br-lbl" class="font-mono text-xs" style="color:var(--k-accent)">%${state.brightness}</span></div>
          <input id="st-br-slider" type="range" min="30" max="100" value="${state.brightness}" class="kale-slider w-full"/>
        </div>
        ${row("Dikey Eşitleme (VSync)", "VideoCore VI yırtılma önleme", sw("vsync", state.vsync))}`;
    } else if (active.id === 2) {
      paneHtml = `
        ${row("Bluetooth 5.0 (CYW43455)", state.btEnabled ? "Etkin · A2DP/HFP hazır" : "Kapalı", sw("btEnabled", state.btEnabled))}
        ${row("İmleç hızı", "USB xHCI / TABL duyarlılığı", `<div class="flex gap-1">${["Yavaş", "Orta", "Hızlı"].map((s) => `<button type="button" data-st-mouse="${s}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.mouseSpeed === s ? "var(--k-accent)" : "var(--k-input-bg)"};color:${state.mouseSpeed === s ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${state.mouseSpeed === s ? "var(--k-accent)" : "var(--k-line)"}">${s}</button>`).join("")}</div>`)}`;
    } else if (active.id === 3) {
      paneHtml = `
        ${row("Wi-Fi", state.wifiEnabled ? `Bağlı: ${state.wifiSsid}` : "Kablosuz kapalı", sw("wifiEnabled", state.wifiEnabled))}
        ${row("Uzak masaüstü (VNC)", "RFB 003.008 · Port 5900", sw("vncEnabled", state.vncEnabled))}
        ${row("Kablolu ağ (GENET v5)", "1 Gbps Ethernet", `<span class="font-mono text-xs px-2.5 py-1 rounded-lg border" style="border-color:var(--k-line);color:var(--k-accent)">192.168.1.42</span>`)}`;
    } else if (active.id === 4) {
      const thCards = Object.entries(THEMES).map(([k, th]) => `
        <button type="button" data-st-theme="${k}" class="px-3 py-2.5 rounded-xl border text-left text-xs font-semibold cursor-pointer" style="background:${state.theme === k ? "var(--k-accent)" : "var(--k-input-bg)"};color:${state.theme === k ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${state.theme === k ? "var(--k-accent)" : "var(--k-line)"}">${th.name}</button>`).join("");
      const wpCards = WALLPAPERS.map((w) => `
        <button type="button" data-st-wp="${w.id}" class="px-2.5 py-2 rounded-lg border text-xs cursor-pointer" style="background:${state.wallpaper === w.id ? "var(--k-accent-soft)" : "var(--k-input-bg)"};color:${state.wallpaper === w.id ? "var(--k-accent)" : "var(--k-fg)"};border-color:${state.wallpaper === w.id ? "var(--k-accent)" : "var(--k-line)"}">${w.name}</button>`).join("");
      const fBtns = ["Kale Sans", "Kale Mono", "Kale Kalem"].map((f) => `
        <button type="button" data-st-font="${f}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.fontFamily === f ? "var(--k-accent)" : "var(--k-input-bg)"};color:${state.fontFamily === f ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${state.fontFamily === f ? "var(--k-accent)" : "var(--k-line)"}">${f}</button>`).join("");
      paneHtml = `
        <div class="space-y-1.5"><div class="text-xs font-medium" style="color:var(--k-fg-muted)">Masaüstü Teması</div><div class="grid grid-cols-3 gap-2">${thCards}</div></div>
        <div class="space-y-1.5"><div class="text-xs font-medium" style="color:var(--k-fg-muted)">Duvar Kâğıdı</div><div class="grid grid-cols-2 gap-2">${wpCards}</div></div>
        ${row("Masaüstü kartları", "Takvim, sistem telemetrisi ve müzik çalar", sw("showCards", state.showCards))}
        ${row("Yazı tipi", "Arayüz genel yazı ailesi", `<div class="flex flex-wrap gap-1.5">${fBtns}</div>`)}`;
    } else if (active.id === 5) {
      const kBtns = ["TR-Q", "TR-F", "EN"].map((k) => `<button type="button" data-st-kb="${k}" class="px-3 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.keyboardLayout === k ? "var(--k-accent)" : "var(--k-input-bg)"};color:${state.keyboardLayout === k ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${state.keyboardLayout === k ? "var(--k-accent)" : "var(--k-line)"}">${k}</button>`).join("");
      paneHtml = `
        ${row("İnternetten saat eşitle (NTP)", "Ağ zaman sunucusu senkronu", sw("ntpEnabled", state.ntpEnabled))}
        ${row("Klavye düzeni", "Sağ üst durum hapına anlık yansır", `<div class="flex gap-1.5">${kBtns}</div>`)}`;
    } else if (active.id === 6) {
      paneHtml = `
        ${row("İşlemci Sıcaklığı", state.fanOn ? "Aktif soğutma devrede (~46–48°C)" : "Pasif mod (~55–58°C yükseliyor)", `<span class="font-mono text-lg font-semibold" style="color:${state.tempC >= 54 ? "var(--k-warn)" : "var(--k-ok)"}">${Math.round(state.tempC)}°C</span>`)}
        ${row("Soğutma Fanı (GPIO 14/18)", "Kapatıp Görev Yöneticisi grafiğini izleyebilirsiniz", sw("fanOn", state.fanOn))}
        ${row("Yeşil kart ışığı (ACT LED)", "Raspberry Pi durum LED'i", sw("actLed", state.actLed))}
        ${row("GPIO Çıkışları", "GPIO 17 ve GPIO 27 dijital kontrol", `<div class="flex items-center gap-3 text-xs"><span class="flex items-center gap-1.5">17 ${sw("gpio17", state.gpio17)}</span><span class="flex items-center gap-1.5">27 ${sw("gpio27", state.gpio27)}</span></div>`)}
        ${row("Sistem Gücü", "İki aşamalı güvenlik onayı", `<div class="flex gap-2">
          <button type="button" data-st-arm="reboot" class="px-3 h-7 rounded-full text-xs border cursor-pointer" style="border-color:var(--k-warn);color:${state.rebootArmed ? "#0f172a" : "var(--k-warn)"};background:${state.rebootArmed ? "var(--k-warn)" : "transparent"}">${state.rebootArmed ? "Onayla: Yeniden Başlat" : "Yeniden Başlat"}</button>
          <button type="button" data-st-arm="shutdown" class="px-3 h-7 rounded-full text-xs border cursor-pointer" style="border-color:var(--k-danger);color:${state.shutdownArmed ? "#fff" : "var(--k-danger)"};background:${state.shutdownArmed ? "var(--k-danger)" : "transparent"}">${state.shutdownArmed ? "Onayla: Kapat" : "Kapat"}</button>
        </div>`)}`;
    } else if (active.id === 7) {
      paneHtml = `
        ${row("Donanımsal TRNG (0xFE10_4000)", "BCM2711 FIPS 140-3 rastgelelik testi", `<button type="button" id="st-trng-btn" class="px-3 h-7 rounded-full text-xs font-semibold border cursor-pointer" style="border-color:var(--k-ok);background:${state.trngStatus === "PASS" ? "var(--k-ok)" : "var(--k-accent-soft)"};color:${state.trngStatus === "PASS" ? "#042f2e" : "var(--k-ok)"}">${state.trngStatus === "PASS" ? "FIPS PASS" : "Testi Çalıştır"}</button>`)}
        ${row("Watchdog Bekçi", "PID 2 Sentinel · 5.0 sn nabız", `<span class="text-xs font-medium" style="color:var(--k-ok)">Etkin</span>`)}
        ${row("Donanım & Sürüm", "BCM2711 · 4× Cortex-A72 · KALEOS v1.0-BETA", `<span class="font-mono text-xs" style="color:var(--k-accent)">IPC 1.37 µs</span>`)}`;
    }

    body.innerHTML = `
      <div class="flex flex-col md:flex-row flex-1 min-h-0">
        <aside class="w-full md:w-52 shrink-0 border-b md:border-b-0 md:border-r p-2.5 flex flex-col gap-2" style="background:var(--k-sidebar);border-color:var(--k-line);">
          <button type="button" id="cc-back-hub" class="flex items-center gap-2 px-3 h-8 rounded-lg text-xs font-semibold border cursor-pointer" style="background:var(--k-accent-soft);border-color:var(--k-accent-border);color:var(--k-accent);">← Kontrol Merkezi</button>
          <input id="cc-sb-search" type="text" autocomplete="off" value="${esc(state.settingsQuery)}" placeholder="Ayar ara" class="px-2.5 h-8 rounded-lg text-xs border outline-none" style="background:var(--k-input-bg);border-color:var(--k-line);color:var(--k-fg);"/>
          <nav class="flex md:flex-col gap-1 overflow-x-auto whitespace-nowrap md:whitespace-normal">
            ${DETAIL_TABS.map((d) => {
              const act = !hasQ && d.id === active.id;
              return `<button type="button" data-cc-tab="${d.id}" class="flex items-center gap-2 px-2.5 h-8 rounded-lg text-xs text-left border cursor-pointer shrink-0 md:w-full" style="background:${act ? "var(--k-accent)" : "transparent"};color:${act ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${act ? "var(--k-accent)" : "transparent"}">
                ${appIcon(d.icon, 14)}<span class="truncate">${d.title}</span>
              </button>`;
            }).join("")}
          </nav>
        </aside>
        <div class="flex-1 p-4 overflow-y-auto space-y-3 min-w-0">
          <div class="pb-2 border-b" style="border-color:var(--k-line);">
            <h3 class="text-lg font-semibold">${hasQ ? "Arama Sonuçları" : active.heading}</h3>
            <p class="text-xs" style="color:var(--k-fg-muted)">${hasQ ? "İlgili bölüme atlamak için tıklayın" : active.subtitle}</p>
          </div>
          <div class="space-y-2.5">${paneHtml}</div>
        </div>
      </div>`;

    $("cc-back-hub").addEventListener("click", () => { state.settingsTab = 0; state.settingsQuery = ""; renderSettingsWindow(); });
    const sbInp = $("cc-sb-search");
    sbInp.addEventListener("input", (e) => {
      state.settingsQuery = e.target.value;
      renderSettingsWindow();
      const ni = $("cc-sb-search");
      if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
    });
    body.querySelectorAll("[data-cc-tab]").forEach((btn) => btn.addEventListener("click", () => { state.settingsTab = Number(btn.dataset.ccTab); state.settingsQuery = ""; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-toggle]").forEach((btn) => btn.addEventListener("click", () => {
      const k = btn.dataset.stToggle;
      state[k] = !state[k];
      syncHud(); renderQuickPanel(); renderSettingsWindow();
    }));
    body.querySelectorAll("[data-st-theme]").forEach((btn) => btn.addEventListener("click", () => { applyTheme(btn.dataset.stTheme); toast(`Tema: ${THEMES[state.theme].name}`); }));
    body.querySelectorAll("[data-st-wp]").forEach((btn) => btn.addEventListener("click", () => applyWallpaper(btn.dataset.stWp)));
    body.querySelectorAll("[data-st-font]").forEach((btn) => btn.addEventListener("click", () => { applyFont(btn.dataset.stFont); renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-res]").forEach((btn) => btn.addEventListener("click", () => { state.resolution = btn.dataset.stRes; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-mouse]").forEach((btn) => btn.addEventListener("click", () => { state.mouseSpeed = btn.dataset.stMouse; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-kb]").forEach((btn) => btn.addEventListener("click", () => { state.keyboardLayout = btn.dataset.stKb; syncHud(); renderSettingsWindow(); }));
    body.querySelectorAll("[data-open-other]").forEach((btn) => btn.addEventListener("click", () => openApp(btn.dataset.openOther)));
    body.querySelectorAll("[data-st-arm]").forEach((btn) => btn.addEventListener("click", () => {
      const which = btn.dataset.stArm;
      if (which === "reboot" && state.rebootArmed) { state.rebootArmed = false; runBootSplash(); return; }
      if (which === "shutdown" && state.shutdownArmed) { state.shutdownArmed = false; toast("Simüle sistem kapatma iptal edildi (demo modu)."); renderSettingsWindow(); return; }
      state.rebootArmed = which === "reboot";
      state.shutdownArmed = which === "shutdown";
      renderSettingsWindow();
    }));
    if ($("st-vol-slider")) $("st-vol-slider").addEventListener("input", (e) => { state.volume = Number(e.target.value); $("st-vol-lbl").textContent = `%${state.volume}`; syncHud(); });
    if ($("st-br-slider")) $("st-br-slider").addEventListener("input", (e) => { applyBrightness(e.target.value); $("st-br-lbl").textContent = `%${state.brightness}`; });
    if ($("st-trng-btn")) $("st-trng-btn").addEventListener("click", () => { state.trngStatus = "PASS"; toast("BCM2711 TRNG FIPS 140-3 doğrulaması geçti."); renderSettingsWindow(); });
  }

  // ------------------------------------------------------------------
  // APP 2: vLinux Terminal (PID 11)
  // ------------------------------------------------------------------
  function renderTerminalWindow() {
    const body = $("win-body-terminal");
    if (!body) return;
    body.innerHTML = `
      <div id="term-out" class="term-surface"></div>
      <div class="term-input-row">
        <span style="color:var(--k-accent)">kale@rpi4:~$</span>
        <input id="term-in" type="text" autocomplete="off" spellcheck="false" placeholder="komut yazın (ör. neofetch)" />
      </div>`;
    paintTermLines();
    const inp = $("term-in");
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = inp.value.trim();
        inp.value = "";
        if (cmd) { state.termHistory.unshift(cmd); state.termHistIdx = -1; }
        runTermCommand(cmd);
      } else if (e.key === "ArrowUp") {
        if (state.termHistIdx + 1 < state.termHistory.length) {
          state.termHistIdx++;
          inp.value = state.termHistory[state.termHistIdx];
        }
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        if (state.termHistIdx > 0) {
          state.termHistIdx--;
          inp.value = state.termHistory[state.termHistIdx];
        } else {
          state.termHistIdx = -1;
          inp.value = "";
        }
        e.preventDefault();
      }
    });
    setTimeout(() => inp.focus(), 30);
  }

  function paintTermLines() {
    const out = $("term-out");
    if (!out) return;
    out.innerHTML = state.termLines.map((l) => {
      const col = l.cls === "accent" ? "color:#2dd4bf" : l.cls === "err" ? "color:#f87171" : l.cls === "muted" ? "color:#94a3b8" : "color:#e2e8f0";
      return `<pre style="margin:0;white-space:pre-wrap;word-break:break-word;${col}">${esc(l.text)}</pre>`;
    }).join("");
    out.scrollTop = out.scrollHeight;
  }

  function runTermCommand(raw) {
    state.termLines.push({ cls: "accent", text: `kale@rpi4:~$ ${raw}` });
    const parts = raw.split(/\s+/).filter(Boolean);
    const cmd = (parts[0] || "").toLowerCase();
    const arg = parts.slice(1).join(" ");
    const push = (text, cls = "") => state.termLines.push({ cls, text });

    if (!cmd) { paintTermLines(); return; }
    if (cmd === "help") {
      push("Kullanılabilir komutlar:\n  help        Yardım listesi\n  neofetch    KALEOS sistem özeti\n  uname -a    Çekirdek bilgisi\n  ps          Aktif EL0 servis tablosu (PID 0..15)\n  ipc-bench   IPC SLA ölçüm özeti (RPi4 referansı)\n  ls [dizin]  VFS dizin listesi\n  cat <yol>   Dosya içeriğini göster\n  echo <yazi> Metin yazdır\n  date        Anlık tarih/saat\n  uptime      Çalışma süresi\n  theme <ad>  obsidian | safak | hisar\n  open <uyg>  ayarlar | dosyalar | not | gorev | animus | hesap\n  clear       Ekranı temizle");
    } else if (cmd === "clear") {
      state.termLines = [];
    } else if (cmd === "uname") {
      push("KALEOS kale-rpi4 1.0.0-BETA aarch64 BCM2711 Cortex-A72 (Web Simulator)");
    } else if (cmd === "neofetch") {
      push([
        "      /\\        kale@rpi4 (Web Simülatörü)",
        "     /  \\       -------------------------",
        "    / /\\ \\      OS:      KALEOS v1.0-BETA (Pure Microkernel)",
        "   / /__\\ \\     Target:  Raspberry Pi 4B (BCM2711, 4x A72)",
        "   \\  __  /     Shell:   kale_shell (Şafak Desktop, PID 10)",
        `    \\/__\\/      Theme:   ${THEMES[state.theme].name} | Res: ${state.resolution}`,
        `                Temp:    ${Math.round(state.tempC)}°C (Fan: ${state.fanOn ? "ON" : "OFF"})`,
        "                IPC p50: 2.056 cycles (~1.37 µs) | 727k RPC/s",
      ].join("\n"), "accent");
    } else if (cmd === "ps") {
      const hdr = "PID  NAME               ROLE                  CORE    STATUS   MEM";
      const rows = PID_TABLE.map((p) => `${String(p.pid).padEnd(4)} ${p.name.padEnd(18)} ${p.role.padEnd(21)} ${p.core.padEnd(7)} ${p.status.padEnd(8)} ${p.mem}`);
      push([hdr, ...rows].join("\n"));
    } else if (cmd === "ipc-bench") {
      push("KALEOS Fastpath V2 / Direct-Switch Referans (BCM2711):\n  Combined Call/Reply p50 : 2.056 cycles (~1.37 us)\n  Throughput              : 727,802 RPC/s\n  One-way latency         : 1.028 cycles (~685 ns)\n  Not: Bu değerler web simülatöründe referans telemetridir.", "accent");
    } else if (cmd === "ls") {
      const dir = arg ? (arg.startsWith("/") ? arg : `/${arg}`) : "/";
      const entries = listVfsDir(dir);
      push(entries.length ? entries.map((e) => (e.isDir ? `${e.name}/` : e.name)).join("  ") : `ls: '${dir}' bulunamadı`, entries.length ? "" : "err");
    } else if (cmd === "cat") {
      if (state.vfs[arg] != null) push(state.vfs[arg]);
      else push(`cat: '${arg}' bulunamadı`, "err");
    } else if (cmd === "echo") {
      push(arg);
    } else if (cmd === "date") {
      push(new Date().toLocaleString("tr-TR"));
    } else if (cmd === "uptime") {
      const m = Math.floor(state.uptimeSec / 60);
      const s = state.uptimeSec % 60;
      push(`up ${m} min, ${s} sec | load average: 0.24, 0.21, 0.19`);
    } else if (cmd === "theme") {
      const key = foldTr(arg);
      if (THEMES[key]) { applyTheme(key); push(`Tema '${THEMES[key].name}' olarak değiştirildi.`, "accent"); }
      else push("Kullanım: theme <obsidian|safak|hisar>", "err");
    } else if (cmd === "open") {
      const map = { ayarlar: "settings", kontrol: "settings", dosyalar: "files", not: "notepad", gorev: "taskmgr", animus: "animus", hesap: "calc" };
      const id = map[foldTr(arg)];
      if (id) { openApp(id); push(`Açıldı: ${id}`, "accent"); }
      else push("Kullanım: open <ayarlar|dosyalar|not|gorev|animus|hesap>", "err");
    } else {
      push(`Komut bulunamadı: ${cmd} (yardım için 'help' yazın)`, "err");
    }
    paintTermLines();
  }

  // ------------------------------------------------------------------
  // APP 3: Dosya Yöneticisi (In-Memory VFS)
  // ------------------------------------------------------------------
  function listVfsDir(dir) {
    const norm = dir.endsWith("/") ? dir : dir + "/";
    const seen = new Set();
    const out = [];
    for (const path of Object.keys(state.vfs)) {
      if (!path.startsWith(norm)) continue;
      const rest = path.slice(norm.length);
      if (!rest) continue;
      const slash = rest.indexOf("/");
      if (slash === -1) {
        if (!seen.has(rest)) { seen.add(rest); out.push({ name: rest, path, isDir: false }); }
      } else {
        const dname = rest.slice(0, slash);
        if (!seen.has(dname)) { seen.add(dname); out.push({ name: dname, path: norm + dname, isDir: true }); }
      }
    }
    return out.sort((a, b) => Number(b.isDir) - Number(a.isDir) || a.name.localeCompare(b.name));
  }

  function renderFilesWindow() {
    const body = $("win-body-files");
    if (!body) return;
    const entries = listVfsDir(state.filesPath);
    const parent = state.filesPath === "/" ? null : (state.filesPath.slice(0, state.filesPath.lastIndexOf("/")) || "/");
    const gridCls = state.filesView === "grid" ? "grid grid-cols-2 sm:grid-cols-3 gap-2.5" : "flex flex-col gap-1.5";
    body.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-line);">
        <div class="flex items-center gap-2 min-w-0">
          ${parent ? `<button id="fs-up" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-line);background:var(--k-surface)">↑ Üst</button>` : ""}
          <span class="font-mono text-xs px-2.5 py-1 rounded-lg border truncate" style="border-color:var(--k-line);background:var(--k-input-bg)">${esc(state.filesPath)}</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button id="fs-new" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-accent-border);color:var(--k-accent);background:var(--k-accent-soft)">+ Yeni Dosya</button>
          <button id="fs-view" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-line);background:var(--k-surface)">${state.filesView === "list" ? "Izgara" : "Liste"}</button>
        </div>
      </div>
      <div class="p-3 overflow-y-auto flex-1">
        <div class="${gridCls}">
          ${entries.map((e) => `
            <button type="button" data-fs-path="${esc(e.path)}" data-fs-dir="${e.isDir}" class="flex ${state.filesView === "grid" ? "flex-col items-center py-4" : "items-center justify-between px-3 py-2.5"} gap-2 rounded-xl border cursor-pointer text-left" style="background:var(--k-surface);border-color:var(--k-line);">
              <span class="flex items-center gap-2.5 min-w-0">
                <span style="color:${e.isDir ? "var(--k-accent)" : "var(--k-fg-muted)"}">${e.isDir ? "📁" : "📄"}</span>
                <span class="text-xs font-medium truncate">${esc(e.name)}</span>
              </span>
              ${state.filesView === "list" ? `<span class="text-[11px]" style="color:var(--k-fg-muted)">${e.isDir ? "Klasör" : `${state.vfs[e.path].length} B`}</span>` : ""}
            </button>`).join("")}
        </div>
      </div>`;
    if ($("fs-up")) $("fs-up").addEventListener("click", () => { state.filesPath = parent; renderFilesWindow(); });
    $("fs-view").addEventListener("click", () => { state.filesView = state.filesView === "list" ? "grid" : "list"; renderFilesWindow(); });
    $("fs-new").addEventListener("click", () => {
      const base = state.filesPath === "/" ? "/home" : state.filesPath;
      const path = `${base}/yeni_${Date.now() % 1000}.txt`;
      state.vfs[path] = "Yeni KALEOS notu.\n";
      state.filesPath = base;
      renderFilesWindow();
      toast(`Oluşturuldu: ${path}`);
    });
    body.querySelectorAll("[data-fs-path]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.fsPath;
        if (btn.dataset.fsDir === "true") {
          state.filesPath = p;
          renderFilesWindow();
        } else {
          state.notepadPath = p;
          openApp("notepad");
          renderNotepadWindow();
        }
      });
    });
  }

  // ------------------------------------------------------------------
  // APP 4: Citadel Pro Not Defteri
  // ------------------------------------------------------------------
  function renderNotepadWindow() {
    const body = $("win-body-notepad");
    if (!body) return;
    const text = state.vfs[state.notepadPath] ?? "";
    body.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-line);">
        <span class="font-mono text-xs truncate" style="color:var(--k-accent)">${esc(state.notepadPath)}</span>
        <div class="flex items-center gap-1.5">
          <button id="np-new" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-line);background:var(--k-surface)">Yeni</button>
          <button id="np-save" type="button" class="px-3 h-7 rounded-lg text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">Kaydet</button>
        </div>
      </div>
      <textarea id="np-area" class="flex-1 w-full p-3.5 resize-none outline-none font-mono text-xs leading-relaxed" style="background:var(--k-input-bg);color:var(--k-fg);user-select:text;">${esc(text)}</textarea>
      <div id="np-status" class="px-3 py-1.5 border-t text-[11px] flex justify-between" style="background:var(--k-sidebar);border-color:var(--k-line);color:var(--k-fg-muted);"></div>`;
    const area = $("np-area");
    const updateStats = () => {
      const v = area.value;
      const lines = v.split("\n").length;
      const words = v.trim() ? v.trim().split(/\s+/).length : 0;
      $("np-status").innerHTML = `<span>${lines} satır · ${words} kelime · ${v.length} karakter</span><span>VFS Bellek İçi</span>`;
    };
    updateStats();
    area.addEventListener("input", updateStats);
    $("np-save").addEventListener("click", () => {
      state.vfs[state.notepadPath] = area.value;
      if (state.windows.files) renderFilesWindow();
      toast(`Kaydedildi: ${state.notepadPath}`);
    });
    $("np-new").addEventListener("click", () => {
      state.notepadPath = `/home/not_${Date.now() % 1000}.txt`;
      state.vfs[state.notepadPath] = "";
      renderNotepadWindow();
    });
  }

  // ------------------------------------------------------------------
  // APP 5: Görev Yöneticisi & Telemetri
  // ------------------------------------------------------------------
  function renderTaskmgrWindow() {
    const body = $("win-body-taskmgr");
    if (!body) return;
    const pts = state.tempHistory.map((v, i) => {
      const x = (i / Math.max(1, state.tempHistory.length - 1)) * 280;
      const y = 58 - ((v - 40) / 24) * 50;
      return `${x.toFixed(1)},${Math.max(4, Math.min(56, y)).toFixed(1)}`;
    }).join(" ");
    const tempCol = state.tempC >= 54 ? "var(--k-warn)" : "var(--k-ok)";
    body.innerHTML = `
      <div class="p-3.5 space-y-3 overflow-y-auto flex-1">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3 rounded-xl border space-y-2" style="background:var(--k-surface);border-color:var(--k-line);">
            <div class="text-xs font-semibold">4× Cortex-A72 Çekirdekleri</div>
            ${state.cores.map((c, i) => `
              <div class="flex items-center gap-2 text-xs">
                <span class="w-12" style="color:var(--k-fg-muted)">Core ${i}</span>
                <div class="flex-1 h-2 rounded-full overflow-hidden" style="background:var(--k-line)"><div class="h-full rounded-full" style="width:${c}%;background:var(--k-accent);transition:width 400ms ease"></div></div>
                <span class="w-9 text-right font-mono">%${c}</span>
              </div>`).join("")}
          </div>
          <div class="p-3 rounded-xl border flex flex-col justify-between gap-2" style="background:var(--k-surface);border-color:var(--k-line);">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-xs font-semibold">SoC Sıcaklığı & Fan</div>
                <div class="text-[11px]" style="color:var(--k-fg-muted)">Fan: ${state.fanOn ? "Açık (soğutuyor)" : "Kapalı (ısınıyor)"}</div>
              </div>
              <span class="font-mono text-lg font-bold" style="color:${tempCol}">${Math.round(state.tempC)}°C</span>
            </div>
            <svg viewBox="0 0 280 60" class="w-full h-14 overflow-visible">
              <polyline points="${pts}" fill="none" stroke="${tempCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="flex justify-between text-[11px]" style="color:var(--k-fg-muted)">
              <span>IPC p50: <strong style="color:var(--k-accent)">1.37 µs</strong></span>
              <span>RAM: <strong>%${state.ramPct}</strong></span>
            </div>
          </div>
        </div>
        <div class="rounded-xl border overflow-x-auto" style="background:var(--k-surface);border-color:var(--k-line);">
          <table class="w-full text-left text-xs border-collapse">
            <thead><tr class="border-b" style="border-color:var(--k-line);color:var(--k-fg-muted)">
              <th class="px-3 py-2">PID</th><th class="px-3 py-2">Servis</th><th class="px-3 py-2 hidden sm:table-cell">Görev</th><th class="px-3 py-2">Çekirdek</th><th class="px-3 py-2">Durum</th>
            </tr></thead>
            <tbody>
              ${PID_TABLE.map((p) => `<tr class="border-b last:border-b-0" style="border-color:var(--k-line)">
                <td class="px-3 py-1.5 font-mono" style="color:var(--k-accent)">${p.pid}</td>
                <td class="px-3 py-1.5 font-medium">${p.name}</td>
                <td class="px-3 py-1.5 hidden sm:table-cell" style="color:var(--k-fg-muted)">${p.role}</td>
                <td class="px-3 py-1.5 font-mono text-[11px]">${p.core}</td>
                <td class="px-3 py-1.5"><span class="px-2 py-0.5 rounded-full text-[11px]" style="background:var(--k-accent-soft);color:${p.status === "Running" ? "var(--k-ok)" : "var(--k-fg-muted)"}">${p.status}</span></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // ------------------------------------------------------------------
  // APP 6: Animus Otonom Zihin (PID 8)
  // ------------------------------------------------------------------
  function renderAnimusWindow() {
    const body = $("win-body-animus");
    if (!body) return;
    const chips = ["Tema Şafak", "Tema Obsidian", "Fanı kapat", "Terminal aç", "IPC hızı ne?", "Sıcaklık kaç?"];
    body.innerHTML = `
      <div id="animus-log" class="flex-1 p-3.5 overflow-y-auto space-y-2.5">
        ${state.animusMessages.map((m) => `
          <div class="flex ${m.role === "user" ? "justify-end" : "justify-start"}">
            <div class="max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed border" style="background:${m.role === "user" ? "var(--k-accent)" : "var(--k-surface)"};color:${m.role === "user" ? "var(--k-on-accent)" : "var(--k-fg)"};border-color:${m.role === "user" ? "var(--k-accent)" : "var(--k-line)"}">${esc(m.text)}</div>
          </div>`).join("")}
      </div>
      <div class="px-3 pt-2 flex flex-wrap gap-1.5 border-t" style="border-color:var(--k-line);background:var(--k-sidebar)">
        ${chips.map((c) => `<button type="button" data-animus-chip="${c}" class="px-2.5 py-1 rounded-full text-[11px] border cursor-pointer" style="border-color:var(--k-line);background:var(--k-surface);color:var(--k-fg-muted)">${c}</button>`).join("")}
      </div>
      <div class="p-2.5 flex items-center gap-2" style="background:var(--k-sidebar)">
        <input id="animus-in" type="text" placeholder="Bir komut veya soru yazın…" class="flex-1 h-9 px-3 rounded-xl text-xs border outline-none" style="background:var(--k-input-bg);border-color:var(--k-line);color:var(--k-fg)"/>
        <button id="animus-send" type="button" class="px-3.5 h-9 rounded-xl text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">Gönder</button>
      </div>`;
    const log = $("animus-log");
    log.scrollTop = log.scrollHeight;
    const send = (val) => {
      const msg = val.trim();
      if (!msg) return;
      state.animusMessages.push({ role: "user", text: msg });
      const f = foldTr(msg);
      let reply = "Bunu tam anlayamadım. 'Tema Şafak', 'Fanı kapat', 'Terminal aç', 'Dosyaları aç', 'IPC hızı ne?' veya 'KALEOS nedir?' deneyebilirsin.";
      if (f.includes("safak")) { applyTheme("safak"); reply = "Tema Şafak olarak değiştirildi."; }
      else if (f.includes("obsidian")) { applyTheme("obsidian"); reply = "Tema Obsidian olarak değiştirildi."; }
      else if (f.includes("hisar")) { applyTheme("hisar"); reply = "Tema Hisar olarak değiştirildi."; }
      else if (f.includes("fani kapat") || f.includes("fan kapat")) { state.fanOn = false; syncHud(); renderQuickPanel(); if (state.windows.settings) renderSettingsWindow(); reply = "Soğutma fanı kapatıldı. Görev Yöneticisi'nde sıcaklığın kademeli yükselmesini izleyebilirsin."; }
      else if (f.includes("fani ac") || f.includes("fan ac")) { state.fanOn = true; syncHud(); renderQuickPanel(); if (state.windows.settings) renderSettingsWindow(); reply = "Soğutma fanı açıldı. Sıcaklık 46–48°C bandına inecek."; }
      else if (f.includes("terminal")) { openApp("terminal"); reply = "vLinux Terminal (PID 11) açıldı."; }
      else if (f.includes("dosya")) { openApp("files"); reply = "Dosya Yöneticisi açıldı."; }
      else if (f.includes("gorev")) { openApp("taskmgr"); reply = "Görev Yöneticisi açıldı."; }
      else if (f.includes("ipc") || f.includes("hiz")) { reply = "RPi4 BCM2711 canlı referansında Fastpath V2 senkron RPC p50 gecikmesi 2.056 çevrim (~1.37 µs), yani ~727.802 RPC/sn."; }
      else if (f.includes("sicak")) { reply = `Anlık simüle SoC sıcaklığı ${Math.round(state.tempC)}°C (Fan: ${state.fanOn ? "Açık" : "Kapalı"}).`; }
      else if (f.includes("kaleos nedir")) { reply = "KALEOS, AArch64 (Raspberry Pi 4B / BCM2711) için saf Rust (#![no_std]) ile geliştirilen sıfır-panik, sıfır-FPU mikroçekirdek ekosistemidir."; }
      state.animusMessages.push({ role: "bot", text: reply });
      renderAnimusWindow();
    };
    $("animus-send").addEventListener("click", () => send($("animus-in").value));
    $("animus-in").addEventListener("keydown", (e) => { if (e.key === "Enter") send($("animus-in").value); });
    body.querySelectorAll("[data-animus-chip]").forEach((btn) => btn.addEventListener("click", () => send(btn.dataset.animusChip)));
  }

  // ------------------------------------------------------------------
  // APP 7: Hesap Makinesi
  // ------------------------------------------------------------------
  function renderCalcWindow() {
    const body = $("win-body-calc");
    if (!body) return;
    const keys = ["C", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="];
    body.innerHTML = `
      <div class="flex-1 flex flex-col p-3 gap-2.5">
        <div class="px-3.5 py-4 rounded-xl border text-right font-mono text-2xl font-semibold truncate" style="background:var(--k-input-bg);border-color:var(--k-line);color:var(--k-fg);" id="calc-disp">${esc(state.calcExpr)}</div>
        <div class="grid grid-cols-4 gap-2 flex-1">
          ${keys.map((k) => {
            const isOp = ["÷", "×", "-", "+", "="].includes(k);
            const span = k === "0" ? "col-span-2" : "";
            return `<button type="button" data-calc-k="${k}" class="${span} rounded-xl text-sm font-semibold border cursor-pointer" style="background:${k === "=" ? "var(--k-accent)" : isOp ? "var(--k-accent-soft)" : "var(--k-surface)"};color:${k === "=" ? "var(--k-on-accent)" : isOp ? "var(--k-accent)" : "var(--k-fg)"};border-color:${isOp ? "var(--k-accent-border)" : "var(--k-line)"}">${k}</button>`;
          }).join("")}
        </div>
      </div>`;
    body.querySelectorAll("[data-calc-k]").forEach((btn) => btn.addEventListener("click", () => handleCalcKey(btn.dataset.calcK)));
  }

  function handleCalcKey(k) {
    const evalOp = (a, op, b) => op === "+" ? a + b : op === "-" ? a - b : op === "×" ? a * b : op === "÷" ? (b === 0 ? NaN : a / b) : b;
    if (k === "C") { state.calcExpr = "0"; state.calcAcc = null; state.calcOp = null; state.calcFresh = true; }
    else if (k === "±") { state.calcExpr = String(-Number(state.calcExpr)); }
    else if (k === "%") { state.calcExpr = String(Number(state.calcExpr) / 100); }
    else if (["+", "-", "×", "÷"].includes(k)) {
      const cur = Number(state.calcExpr);
      state.calcAcc = state.calcOp && !state.calcFresh ? evalOp(state.calcAcc, state.calcOp, cur) : cur;
      state.calcOp = k;
      state.calcFresh = true;
      state.calcExpr = Number.isFinite(state.calcAcc) ? String(+state.calcAcc.toPrecision(10)) : "Hata";
    } else if (k === "=") {
      if (state.calcOp) {
        const res = evalOp(state.calcAcc, state.calcOp, Number(state.calcExpr));
        state.calcExpr = Number.isFinite(res) ? String(+res.toPrecision(10)) : "Hata";
        state.calcAcc = null; state.calcOp = null; state.calcFresh = true;
      }
    } else if (k === ".") {
      if (state.calcFresh) { state.calcExpr = "0."; state.calcFresh = false; }
      else if (!state.calcExpr.includes(".")) state.calcExpr += ".";
    } else {
      if (state.calcFresh || state.calcExpr === "0") { state.calcExpr = k; state.calcFresh = false; }
      else if (state.calcExpr.length < 14) state.calcExpr += k;
    }
    const d = $("calc-disp");
    if (d) d.textContent = state.calcExpr;
  }

  // ------------------------------------------------------------------
  // Boot Splash & Global Tick & Events
  // ------------------------------------------------------------------
  function runBootSplash() {
    const splash = $("boot-splash");
    const fill = $("boot-bar-fill");
    const stage = $("boot-stage");
    splash.classList.remove("hidden-splash");
    fill.style.width = "10%";
    const steps = [
      [200, "32%", "service_registry (PID 1) hazır…"],
      [520, "64%", "gpu_service (PID 6) 1920×1080 ARGB8888…"],
      [850, "92%", "kale_shell (PID 10) Şafak masaüstü açılıyor…"],
      [1150, "100%", "Hazır."],
    ];
    const timers = steps.map(([ms, pct, txt]) => setTimeout(() => { fill.style.width = pct; stage.textContent = txt; }, ms));
    const doneTimer = setTimeout(() => splash.classList.add("hidden-splash"), 1280);
    $("boot-skip").onclick = () => {
      timers.forEach(clearTimeout);
      clearTimeout(doneTimer);
      splash.classList.add("hidden-splash");
    };
  }

  function startTelemetryTick() {
    setInterval(() => {
      state.uptimeSec++;
      state.cores = state.cores.map((c) => Math.max(8, Math.min(82, c + Math.floor(Math.random() * 7) - 3)));
      const targetTemp = state.fanOn ? 46.5 + Math.random() * 1.5 : 55.8 + Math.random() * 2.0;
      state.tempC += (targetTemp - state.tempC) * 0.22;
      state.tempHistory.push(state.tempC);
      if (state.tempHistory.length > 18) state.tempHistory.shift();
      if (state.musicPlaying) {
        state.musicProg = (state.musicProg + 3) % 100;
        if (state.musicProg < 3) state.musicTrack = (state.musicTrack + 1) % MUSIC_TRACKS.length;
      }
      syncHud();
      if (state.windows.taskmgr && !state.windows.taskmgr.minimized) renderTaskmgrWindow();
    }, 1000);
  }

  function init() {
    renderCalendar();
    renderWallpaperArt();
    renderQuickPanel();
    renderDock();
    syncHud();
    applyBrightness(state.brightness);

    // Status Pill -> Quick Settings
    $("status-pill").addEventListener("click", (e) => { e.stopPropagation(); toggleOverlay("quick-panel"); });
    $("quick-open-settings").addEventListener("click", () => { closeOverlays(); state.settingsTab = 0; openApp("settings"); });
    $("quick-vol-slider").addEventListener("input", (e) => { state.volume = Number(e.target.value); syncHud(); if (state.windows.settings && state.settingsTab === 0) renderSettingsWindow(); });
    $("quick-bright-slider").addEventListener("input", (e) => applyBrightness(e.target.value));

    // Launcher search
    $("launcher-search").addEventListener("input", (e) => renderLauncher(e.target.value));

    // Music widget
    $("music-toggle").addEventListener("click", () => { state.musicPlaying = !state.musicPlaying; syncHud(); });
    $("music-next").addEventListener("click", () => { state.musicTrack = (state.musicTrack + 1) % MUSIC_TRACKS.length; state.musicProg = 0; syncHud(); });

    // Context menu
    $("desktop").addEventListener("contextmenu", (e) => {
      if (e.target.closest(".k-win") || e.target.closest(".dock") || e.target.closest(".overlay-panel")) return;
      e.preventDefault();
      closeOverlays();
      const menu = $("ctx-menu");
      menu.style.left = `${Math.min(window.innerWidth - 230, e.clientX)}px`;
      menu.style.top = `${Math.min(window.innerHeight - 250, e.clientY)}px`;
      menu.classList.remove("hidden");
    });
    $("ctx-menu").querySelectorAll("[data-ctx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const a = btn.dataset.ctx;
        closeOverlays();
        if (a === "settings") { state.settingsTab = 0; openApp("settings"); }
        else if (a === "terminal") openApp("terminal");
        else if (a === "wallpaper") {
          const i = (WALLPAPERS.findIndex((w) => w.id === state.wallpaper) + 1) % WALLPAPERS.length;
          applyWallpaper(WALLPAPERS[i].id);
          toast(`Duvar kâğıdı: ${WALLPAPERS[i].name}`);
        } else if (a === "cards") { state.showCards = !state.showCards; syncHud(); renderQuickPanel(); }
        else if (a.startsWith("theme-")) { applyTheme(a.replace("theme-", "")); toast(`Tema: ${THEMES[state.theme].name}`); }
      });
    });

    // Global click & keyboard
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".overlay-panel") && !e.target.closest("#status-pill") && !e.target.closest("#dock-launcher-btn")) closeOverlays();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeOverlays();
        if (state.focusedId === "settings" && state.settingsQuery) { state.settingsQuery = ""; renderSettingsWindow(); }
      } else if (e.altKey && e.code === "Space") {
        e.preventDefault();
        toggleOverlay("launcher-menu");
        if (!$("launcher-menu").classList.contains("hidden")) { renderLauncher(""); $("launcher-search").focus(); }
      } else if (state.focusedId === "calc" && !e.target.closest("input, textarea")) {
        const map = { "/": "÷", "*": "×", "Enter": "=", "c": "C", "C": "C" };
        const k = map[e.key] || e.key;
        if (["0","1","2","3","4","5","6","7","8","9","+","-","×","÷",".","%","=","C"].includes(k)) handleCalcKey(k);
      }
    });

    // Açılışta Kontrol Merkezi penceresini masaüstünün üstünde açık getir
    openApp("settings");
    runBootSplash();
    startTelemetryTick();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
