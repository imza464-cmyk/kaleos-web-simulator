/* KALEOS — Gerçek RPi4 Şafak Masaüstü Web Simülatörü
 * Gerçek safak/simge.qoi ve duvar kâğıdı görselleriyle birebir Şafak düzeni.
 * Saf HTML/CSS/JS arayüz simülatörüdür (tescilli çekirdek/WASM kodu içermez).
 */
(() => {
  "use strict";

  const THEMES = {
    paper: { name: "Paper Light", full: "KALEOS Paper Light" },
    safak: { name: "Şafak", full: "KALEOS Şafak" },
    obsidian: { name: "Obsidian Dark", full: "KALEOS Obsidian Dark" },
    arctic: { name: "Arctic Glacier", full: "KALEOS Arctic Glacier" },
    emerald: { name: "Emerald Matrix", full: "KALEOS Emerald Matrix" },
  };

  const WALLPAPERS = [
    { id: "zemin", name: "Şafak (Varsayılan)", src: "assets/zemin.jpg" },
    { id: "mountain_twilight", name: "Sisli Vadi", src: "assets/mountain_twilight.jpg" },
    { id: "lake_night", name: "Gece Gölü", src: "assets/lake_night.jpg" },
    { id: "wallpaper", name: "Klasik", src: "assets/wallpaper.jpg" },
  ];

  const MUSIC_TRACKS = [
    { title: "broken_angel", artist: "Müzik", dur: 214 },
    { title: "Şafak Rüzgârı", artist: "KALEOS Ambience", dur: 225 },
    { title: "Silikon Nabzı", artist: "BCM2711 Synth", dur: 198 },
    { title: "Hisar Gecesi", artist: "Citadel Lo-Fi", dur: 254 },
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

  // safak/icerik.rs::Simge atlas index mapping
  const APP_DEFS = [
    { id: "files", title: "Dosyalar", sprite: 1, w: 680, h: 440, pinned: true },
    { id: "browser", title: "Tarayıcı", sprite: 2, w: 720, h: 480, pinned: true },
    { id: "terminal", title: "Terminal", sprite: 3, w: 680, h: 420, pinned: true },
    { id: "notepad", title: "Not Defteri", sprite: 4, w: 600, h: 430, pinned: true },
    { id: "images", title: "Resimler", sprite: 5, w: 720, h: 480, pinned: true },
    { id: "music", title: "Müzik", sprite: 6, w: 500, h: 430, pinned: true },
    { id: "video", title: "Video", sprite: 7, w: 640, h: 430, pinned: true },
    { id: "camera", title: "Kamera", sprite: 8, w: 600, h: 450, pinned: true },
    { id: "calc", title: "Hesap Makinesi", sprite: 9, w: 320, h: 430, pinned: true },
    { id: "v3d", title: "3B Stüdyo", sprite: 10, w: 600, h: 460, pinned: true },
    { id: "animus", title: "Animus", sprite: 11, w: 500, h: 490, pinned: true },
    { id: "settings", title: "Ayarlar", sprite: 12, w: 860, h: 560, pinned: true },
    { id: "taskmgr", title: "Görev Yöneticisi", sprite: 13, w: 680, h: 470, pinned: false },
    { id: "paint", title: "Paint", sprite: 20, w: 660, h: 480, pinned: false },
  ];

  const DETAIL_TABS = [
    { id: 1, title: "Sistem", heading: "Sistem", subtitle: "Ses, işlemci, bellek ve depolama", sprite: 14 },
    { id: 8, title: "Ekran", heading: "Ekran", subtitle: "Parlaklık, çözünürlük ve görüntü ayarları", sprite: 7 },
    { id: 2, title: "Bluetooth ve Cihaz", heading: "Bluetooth ve Cihazlar", subtitle: "Kablosuz cihazlar, fare ve kamera", sprite: 8 },
    { id: 3, title: "Ağ ve İnternet", heading: "Ağ ve İnternet", subtitle: "Wi-Fi, kablolu ağ ve uzak masaüstü (VNC)", sprite: 15 },
    { id: 4, title: "Kişiselleştirme", heading: "Kişiselleştirme", subtitle: "Tema, duvar kâğıdı, kartlar ve yazı tipi", sprite: 20 },
    { id: 5, title: "Saat ve Dil", heading: "Saat ve Dil", subtitle: "Masaüstü saati, saniyeler ve klavye düzeni", sprite: 16 },
    { id: 6, title: "Güç ve Soğutma", heading: "Güç ve Soğutma", subtitle: "Sıcaklık, soğutma fanı, GPIO ve güç", sprite: 13 },
    { id: 7, title: "Güvenlik ve Bilgi", heading: "Güvenlik ve Bilgi", subtitle: "BCM2711 donanım, TRNG ve sürüm bilgisi", sprite: 11 },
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
    { tab: 4, title: "Temalar", subtitle: "Şafak, Obsidian Dark, Arctic Glacier, Emerald Matrix", keywords: "tema renk palet safak obsidian arctic emerald kisisellestirme" },
    { tab: 4, title: "Duvar kâğıdı", subtitle: "Şafak, Sisli Vadi, Gece Gölü, Klasik", keywords: "duvar kagidi wallpaper arka plan" },
    { tab: 4, title: "Masaüstü kartları", subtitle: "Takvim, sistem ve müzik kartlarını aç/kapat", keywords: "kart widget takvim muzik sistem goster gizle" },
    { tab: 4, title: "Yazı tipi", subtitle: "Kale Sans, Kale Mono ve Kale Kalem", keywords: "yazi tipi font mono sans kalem" },
    { tab: 5, title: "Saat saniyeleri ve NTP", subtitle: "Büyük saatte saniye gösterimi", keywords: "saat clock saniye ntp esitle" },
    { tab: 5, title: "Klavye düzeni", subtitle: "TR, TR-F ve EN", keywords: "klavye dil turkce layout tr" },
    { tab: 6, title: "Soğutma fanı", subtitle: "GPIO 14/18 aktif soğutma", keywords: "fan sogutma sicaklik termal gpio" },
    { tab: 6, title: "ACT LED ve GPIO çıkışları", subtitle: "Yeşil kart ışığı, GPIO 17 ve 27", keywords: "led act gpio 17 27 pin" },
    { tab: 6, title: "Yeniden başlat ve kapat", subtitle: "İki aşamalı güvenli güç denetimi", keywords: "guc reboot kapat shutdown" },
    { tab: 7, title: "Donanımsal TRNG testi", subtitle: "FIPS 140-3 rastgele sayı üreteci", keywords: "trng fips guvenlik watchdog" },
    { tab: 7, title: "Sürüm ve kısayollar", subtitle: "KALEOS v1.0-BETA · BCM2711 özeti", keywords: "hakkinda bilgi surum kisayol bcm2711" },
  ];

  // ------------------------------------------------------------------
  // Durum (Reactive SSOT)
  // ------------------------------------------------------------------
  const state = {
    theme: "paper",
    wallpaper: "zemin",
    showClockSeconds: false,
    cards: { calendar: true, system: false, music: true },
    calOffset: 0,
    fontFamily: "Kale Sans",
    volume: 75,
    brightness: 100,
    resolution: "1920×1080",
    vsync: true,
    wifiEnabled: true,
    wifiSsid: "KALEOS-Lab-5G",
    btEnabled: true,
    vncEnabled: true,
    mouseSpeed: "Orta",
    keyboardLayout: "TR",
    ntpEnabled: true,
    fanOn: true,
    actLed: true,
    gpio17: false,
    gpio27: true,
    rebootArmed: false,
    shutdownArmed: false,
    pillConfirm: false,
    trngStatus: "OK",
    tempC: 47.0,
    tempHistory: [46.6, 46.8, 47.0, 47.1, 46.9, 47.0, 47.2, 46.9, 47.0, 47.1, 47.0, 47.0],
    cores: [24, 18, 22, 29],
    ramMb: 1126,
    ramTotalMb: 4096,
    uptimeSec: 2145,
    musicPlaying: false,
    musicTrack: 0,
    musicPos: 0,
    settingsTab: 0,
    settingsQuery: "",
    filesPath: "/",
    filesView: "list",
    notepadPath: "/home/notlar.txt",
    browserUrl: "kaleos://hakkinda",
    videoPlaying: true,
    videoProg: 18,
    camFilter: "normal",
    v3dShape: "cube",
    v3dSpeed: 1.0,
    paintColor: "#24459c",
    paintSize: 4,
    termActiveTab: 0,
    termNextId: 2,
    termTabs: [
      {
        id: 1,
        name: "Oturum 1",
        history: [],
        histIdx: -1,
        lines: [
          { cls: "", text: "kaleos$ app install zorla_deneme.kale" },
          { cls: "ok", text: "zorla 1.0.0 kuruldu. Açmak için: app run zorla" },
        ],
      },
    ],
    animusMessages: [
      { role: "bot", text: "Merhaba! Ben Animus (PID 8). Tema değiştirebilir, fanı kontrol edebilir, pencere açabilir veya KALEOS hakkında bilgi verebilirim." },
    ],
    calcExpr: "0",
    calcAcc: null,
    calcOp: null,
    calcFresh: true,
    vfs: {
      "/etc/kaleos-release": "NAME=KALEOS\nVERSION=1.0-BETA\nDESKTOP=Şafak (kale_shell)\nARCH=aarch64-unknown-none\nTARGET=BCM2711 (Raspberry Pi 4B)\nIPC_P50=2056 cycles (~1.37 us)\n",
      "/etc/desktop.cfg": "theme=safak\nwallpaper=zemin\nfont=Kale Sans\nkeyboard=TR\n",
      "/home/notlar.txt": "KALEOS Şafak Masaüstü Web Simülatörü\n\n- Sağ sütunda gerçek RPi4 halkalı sistem kartı, takvim ve müzik kartı yer alır.\n- Alt dock gerçek safak/simge.qoi simgelerini kullanır.\n- Ayarlar -> Kişiselleştirme bölümünden Obsidian Dark, Arctic Glacier ve Emerald Matrix temalarına geçebilirsiniz.\n",
      "/home/mimari.md": "# KALEOS Mimari Özeti\n\n- Çekirdek: EL1 Rust #![no_std], 0-FPU, 0-panik\n- IPC: Kilitsiz SPSC + Fastpath V2 (p50: 1.37 us / 727k RPC/s)\n- Masaüstü: Şafak Compositor & kale_shell (PID 10)\n- Uyumluluk: vLinux Pico Process (PID 11, 90+ syscall)\n",
      "/bin/busybox": "[Simüle ELF64 ikili — Musl/Busybox applet paketi]\n",
      "/var/log/boot.log": "[0.000s] EL1 kernel8.img initialized (BCM2711 Cortex-A72 x4)\n[0.142s] service_registry (PID 1) online\n[0.198s] watchdog (PID 2) armed (5.0s heartbeat)\n[0.412s] gpu_service (PID 6) 1920x1080 ARGB8888 ready\n[0.684s] kale_shell (PID 10) Safak desktop mounted\n",
    },
    windows: {},
    topZ: 30,
    focusedId: null,
  };

  let pillTimer = null;
  let animTimers = {};

  // ------------------------------------------------------------------
  // Yardımcılar & Gerçek Sprite Üretici
  // ------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function foldTr(str) {
    const map = { "ç": "c", "Ç": "c", "ğ": "g", "Ğ": "g", "ı": "i", "İ": "i", "ö": "o", "Ö": "o", "ş": "s", "Ş": "s", "ü": "u", "Ü": "u" };
    let out = "";
    for (const ch of String(str)) out += map[ch] || ch.toLowerCase();
    return out;
  }

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function spriteHtml(idx, targetPx) {
    let sx, sy;
    if (idx === 20) { sx = 193; sy = 161; }
    else { sx = (idx % 10) * 64 + 1; sy = Math.floor(idx / 10) * 64 + 1; }
    const sc = targetPx / 62;
    const bw = (640 * sc).toFixed(2);
    const bh = (252 * sc).toFixed(2);
    const px = -(sx * sc).toFixed(2);
    const py = -(sy * sc).toFixed(2);
    return `<span class="kale-icon-sprite" style="width:${targetPx}px;height:${targetPx}px;background-size:${bw}px ${bh}px;background-position:${px}px ${py}px;"></span>`;
  }

  function logoHtml(targetPx) {
    const sc = targetPx / 92;
    const bw = (640 * sc).toFixed(2);
    const bh = (252 * sc).toFixed(2);
    return `<span class="kale-icon-sprite" style="width:${targetPx}px;height:${targetPx}px;background-size:${bw}px ${bh}px;background-position:${-(96 * sc).toFixed(2)}px ${-(160 * sc).toFixed(2)}px;"></span>`;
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
      el.style.transition = "opacity 200ms ease";
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  // ------------------------------------------------------------------
  // Tema, Duvar Kâğıdı, Saat, Hap, Sağ Sütun Kartları
  // ------------------------------------------------------------------
  function applyTheme(key) {
    if (!THEMES[key]) return;
    state.theme = key;
    document.documentElement.setAttribute("data-theme", key);
    renderSystemRings();
    renderQuickPanel();
    if (state.windows.settings) renderSettingsWindow();
    if (state.windows.taskmgr) renderTaskmgrWindow();
  }

  function applyWallpaper(wpId) {
    if (!WALLPAPERS.some((w) => w.id === wpId)) return;
    state.wallpaper = wpId;
    $("desktop").setAttribute("data-wallpaper", wpId);
    if (state.windows.settings && state.settingsTab === 4) renderSettingsWindow();
    if (state.windows.images) renderImagesWindow();
  }

  function applyFont(fontName) {
    state.fontFamily = fontName;
    document.body.classList.remove("font-kale-mono", "font-kale-kalem");
    if (fontName === "Kale Mono") document.body.classList.add("font-kale-mono");
    else if (fontName === "Kale Kalem") document.body.classList.add("font-kale-kalem");
  }

  function applyBrightness(val) {
    state.brightness = Math.max(35, Math.min(100, Number(val)));
    $("brightness-veil").style.opacity = (((100 - state.brightness) / 100) * 0.6).toFixed(2);
    $("quick-bright-val").textContent = `%${state.brightness}`;
    $("quick-bright-slider").value = String(state.brightness);
  }

  function syncHud() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    $("desk-clock").textContent = `${hh}:${mm}`;
    $("desk-sec").textContent = ss;
    $("desk-sec").classList.toggle("hidden", !state.showClockSeconds);

    const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    $("desk-date").textContent = `${now.getDate()} ${months[now.getMonth()]} ${days[now.getDay()]}`;

    // Status pill SVGs matching vnc_20261224_124133.png (Wi-Fi | Speaker | TR | Power)
    $("pill-wifi").innerHTML = state.wifiEnabled
      ? `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M5 10.5a12 12 0 0 1 14 0"/><path d="M8.5 14a7 7 0 0 1 7 0"/><circle cx="12" cy="17.5" r="1.2" fill="currentColor" stroke="none"/></svg>`
      : `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="var(--k-sub)" stroke-width="2.1" stroke-linecap="round"><path d="M5 10.5a12 12 0 0 1 14 0"/><path d="M8.5 14a7 7 0 0 1 7 0"/><line x1="5" y1="19" x2="19" y2="5" stroke="var(--k-accent)"/></svg>`;
    $("pill-vol").innerHTML = state.volume === 0
      ? `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="16" y1="9" x2="21" y2="15" stroke="var(--k-accent)"/><line x1="21" y1="9" x2="16" y2="15" stroke="var(--k-accent)"/></svg>`
      : `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>${state.volume > 50 ? `<path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/>` : ""}</svg>`;
    $("pill-kb").textContent = state.keyboardLayout;
    $("pill-power-btn").innerHTML = `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="11"/></svg>`;
    $("pill-main-btn").classList.toggle("hidden", state.pillConfirm);
    $("pill-confirm-btn").classList.toggle("hidden", !state.pillConfirm);

    // Card visibility
    $("card-calendar").classList.toggle("card-hidden", !state.cards.calendar);
    $("card-system").classList.toggle("card-hidden", !state.cards.system);
    $("card-music").classList.toggle("card-hidden", !state.cards.music);

    // Music card (matches vnc_20261224_124133.png: "Müzik · duruyor" when paused)
    const trk = MUSIC_TRACKS[state.musicTrack];
    $("music-title").textContent = trk.title;
    $("music-sub").textContent = state.musicPlaying
      ? `Müzik · ${fmtMMSS(state.musicPos)} / ${fmtMMSS(trk.dur)}`
      : "Müzik · duruyor";
    $("music-bar-fill").style.width = `${state.musicPos > 0 ? Math.min(100, (state.musicPos / trk.dur) * 100) : 0}%`;
    $("music-toggle").innerHTML = state.musicPlaying
      ? `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`
      : `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`;

    $("quick-vol-val").textContent = `%${state.volume}`;
    $("quick-vol-slider").value = String(state.volume);
    renderSystemRings();
    updatePillPosition();
  }

  function renderSystemRings() {
    const cpu = Math.round(state.cores.reduce((a, b) => a + b, 0) / 4);
    const ramPct = Math.round((state.ramMb / state.ramTotalMb) * 100);
    const ramLabel = state.ramMb >= 1000
      ? `${Math.floor(state.ramMb / 1024)},${Math.floor(((state.ramMb % 1024) * 10) / 1024)} GB`
      : `${state.ramMb} MB`;
    const isi = Math.round(state.tempC);
    const isiPct = Math.max(0, Math.min(100, Math.round(((isi - 30) * 100) / 55)));
    const r = 34;
    const circ = 2 * Math.PI * r;
    const items = [
      { lbl: "İşlemci", val: `%${cpu}`, pct: cpu, col: "var(--k-turkuaz)" },
      { lbl: "Bellek", val: ramLabel, pct: ramPct, col: "var(--k-mavi)" },
      { lbl: "Sıcaklık", val: `${isi} °C`, pct: isiPct, col: "var(--k-accent)" },
    ];
    $("rings-row").innerHTML = items.map((it) => {
      const off = circ * (1 - Math.max(0, Math.min(100, it.pct)) / 100);
      return `
        <div class="ring-box">
          <div class="ring-wrap">
            <svg viewBox="0 0 82 82">
              <circle cx="41" cy="41" r="${r}" fill="none" stroke="var(--k-track)" stroke-width="8"/>
              <circle cx="41" cy="41" r="${r}" fill="none" stroke="${it.col}" stroke-width="8"
                      stroke-linecap="round" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/>
            </svg>
            <span class="ring-val">${it.val}</span>
          </div>
          <span class="ring-lbl">${it.lbl}</span>
        </div>`;
    }).join("");
  }

  function renderCalendar() {
    const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const now = new Date();
    const view = new Date(now.getFullYear(), now.getMonth() + state.calOffset, 1);
    const y = view.getFullYear();
    const m = view.getMonth();
    $("cal-title").textContent = `${months[m]} ${y}`;
    const lead = (view.getDay() + 6) % 7;
    const nDays = new Date(y, m + 1, 0).getDate();
    const isThisMonth = y === now.getFullYear() && m === now.getMonth();
    const dows = ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"];
    let html = dows.map((d, i) => `<div class="cal-dow${i >= 5 ? " wknd" : ""}">${d}</div>`).join("");
    for (let i = 0; i < lead; i++) html += `<div></div>`;
    for (let d = 1; d <= nDays; d++) {
      const col = (lead + d - 1) % 7;
      const today = isThisMonth && d === now.getDate();
      html += `<div class="cal-day${today ? " today" : col >= 5 ? " wknd" : ""}">${d}</div>`;
    }
    $("cal-grid").innerHTML = html;
  }

  // Smart hap_kose reposition: if any visible window enters top-right corner, slide pill to bottom-right
  function updatePillPosition() {
    const wrap = $("status-pill-wrap");
    const qp = $("quick-panel");
    if (window.innerWidth < 768) {
      wrap.classList.remove("at-bottom");
      qp.classList.remove("at-bottom");
      return;
    }
    const cornerLeft = window.innerWidth - 360;
    const cornerBottom = 92;
    let overlaps = false;
    for (const w of Object.values(state.windows)) {
      if (w.minimized) continue;
      if (w.maximized) { overlaps = true; break; }
      const r = w.el.getBoundingClientRect();
      if (r.right > cornerLeft && r.top < cornerBottom) { overlaps = true; break; }
    }
    wrap.classList.toggle("at-bottom", overlaps);
    qp.classList.toggle("at-bottom", overlaps);
  }

  // ------------------------------------------------------------------
  // Dock, Ad Balonu, Launcher, Hızlı Ayarlar
  // ------------------------------------------------------------------
  function renderDesktopShortcuts() {
    const el = $("desk-shortcuts");
    if (!el) return;
    const shortcuts = [
      { app: "calc", sprite: 9, label: "Sayaç" },
      { app: "settings", sprite: 12, label: "Kontrol" },
      { app: "terminal", sprite: 3, label: "Terminal" },
    ];
    el.innerHTML = shortcuts.map((s) => `
      <button type="button" class="desk-shortcut" data-sc-app="${s.app}" title="${s.label}">
        ${spriteHtml(s.sprite, 46)}
        <span class="desk-shortcut-label">${s.label}</span>
      </button>`).join("");
    el.querySelectorAll("[data-sc-app]").forEach((b) => b.addEventListener("click", () => openApp(b.dataset.scApp)));
  }

  function renderDock() {
    const dock = $("dock");
    const iconPx = window.innerWidth < 768 ? 36 : 44;
    const pinned = APP_DEFS.filter((a) => a.pinned);
    const extras = APP_DEFS.filter((a) => !a.pinned && state.windows[a.id]);

    const makeBtn = (app) => {
      const w = state.windows[app.id];
      const open = !!w;
      const focused = state.focusedId === app.id && w && !w.minimized;
      return `<button type="button" class="dock-btn" data-dock-app="${app.id}" data-dock-label="${esc(app.title)}" aria-label="${esc(app.title)}">
        ${spriteHtml(app.sprite, iconPx)}
        ${open ? `<span class="dock-indicator${focused ? " focused" : ""}"></span>` : ""}
      </button>`;
    };

    dock.innerHTML = `
      <button type="button" class="dock-btn" id="dock-launcher-btn" data-dock-label="Uygulamalar" aria-label="Uygulamalar">
        ${spriteHtml(0, iconPx)}
      </button>
      <div class="dock-sep"></div>
      ${pinned.map(makeBtn).join("")}
      ${extras.length ? `<div class="dock-sep"></div>${extras.map(makeBtn).join("")}` : ""}`;

    const balon = $("dock-balon");
    dock.querySelectorAll("[data-dock-label]").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        if (window.innerWidth < 768) return;
        const r = btn.getBoundingClientRect();
        balon.textContent = btn.dataset.dockLabel;
        balon.style.left = `${r.left + r.width / 2}px`;
        balon.classList.remove("hidden");
      });
      btn.addEventListener("mouseleave", () => balon.classList.add("hidden"));
    });

    $("dock-launcher-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      balon.classList.add("hidden");
      toggleOverlay("launcher-menu");
      if (!$("launcher-menu").classList.contains("hidden")) {
        renderLauncher($("launcher-search").value);
        $("launcher-search").focus();
      }
    });
    dock.querySelectorAll("[data-dock-app]").forEach((btn) => {
      btn.addEventListener("click", () => { balon.classList.add("hidden"); openApp(btn.dataset.dockApp, true); });
    });
  }

  function renderLauncher(rawQ = "") {
    const q = foldTr(rawQ.trim());
    const list = q ? APP_DEFS.filter((a) => foldTr(a.title).includes(q)) : APP_DEFS;
    $("launcher-grid").innerHTML = list.map((a) => `
      <button type="button" class="launcher-item" data-launch-app="${a.id}">
        ${spriteHtml(a.sprite, 42)}
        <span class="truncate max-w-full">${esc(a.title)}</span>
      </button>`).join("") || `<div class="col-span-4 text-center text-xs py-5" style="color:var(--k-sub)">Eşleşen uygulama yok</div>`;
    $("launcher-grid").querySelectorAll("[data-launch-app]").forEach((btn) => {
      btn.addEventListener("click", () => { closeOverlays(); openApp(btn.dataset.launchApp); });
    });
  }

  function renderQuickPanel() {
    const toggles = [
      { key: "wifiEnabled", label: "Wi-Fi", val: state.wifiEnabled },
      { key: "btEnabled", label: "Bluetooth", val: state.btEnabled },
      { key: "fanOn", label: "Fan", val: state.fanOn },
      { key: "sysCard", label: "Sistem Kartı", val: state.cards.system },
    ];
    $("quick-toggles").innerHTML = toggles.map((t) => `
      <button type="button" class="quick-tile${t.val ? " on" : ""}" data-q-toggle="${t.key}">
        <span>${t.label}</span><span>${t.val ? "Açık" : "Kapalı"}</span>
      </button>`).join("");
    $("quick-toggles").querySelectorAll("[data-q-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.qToggle;
        if (k === "sysCard") state.cards.system = !state.cards.system;
        else state[k] = !state[k];
        renderQuickPanel(); syncHud();
        if (state.windows.settings) renderSettingsWindow();
      });
    });
    $("quick-theme-pills").innerHTML = Object.entries(THEMES).map(([k, th]) => `
      <button type="button" class="quick-theme-btn${state.theme === k ? " active" : ""}" data-q-theme="${k}">${th.name.split(" ")[0]}</button>`).join("");
    $("quick-theme-pills").querySelectorAll("[data-q-theme]").forEach((btn) => {
      btn.addEventListener("click", () => { applyTheme(btn.dataset.qTheme); toast(`Tema: ${THEMES[state.theme].full}`); });
    });
  }

  function closeOverlays() {
    $("launcher-menu").classList.add("hidden");
    $("quick-panel").classList.add("hidden");
    $("ctx-menu").classList.add("hidden");
  }

  function toggleOverlay(id) {
    const el = $(id);
    const open = el.classList.contains("hidden");
    closeOverlays();
    if (open) el.classList.remove("hidden");
  }

  // ------------------------------------------------------------------
  // Pencere Yöneticisi
  // ------------------------------------------------------------------
  function stopAppAnim(appId) {
    if (animTimers[appId]) {
      cancelAnimationFrame(animTimers[appId]);
      delete animTimers[appId];
    }
  }

  function openApp(appId, toggleIfFocused = false) {
    const def = APP_DEFS.find((a) => a.id === appId);
    if (!def) return;
    if (state.windows[appId]) {
      const w = state.windows[appId];
      if (toggleIfFocused && !w.minimized && state.focusedId === appId) {
        minimizeWin(appId); return;
      }
      w.minimized = false;
      w.el.classList.remove("minimized");
      focusWin(appId);
      updatePillPosition();
      return;
    }

    const el = document.createElement("section");
    el.className = "k-win";
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const count = Object.keys(state.windows).length;
    const w = Math.min(def.w, Math.max(300, vw - 48));
    const h = Math.min(def.h, Math.max(320, vh - 160));
    let x = Math.round(Math.max(40, (vw - w) / 2 - 40 + (count % 4) * 24));
    let y = Math.round(Math.max(38, (vh - h - 90) / 2 + (count % 4) * 20));
    x = Math.max(12, Math.min(vw - w - 12, x));
    y = Math.max(16, Math.min(vh - h - 106, y));
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    el.innerHTML = `
      <header class="k-win-titlebar" data-drag="${appId}">
        <div class="k-win-title-left">
          ${spriteHtml(def.sprite, 22)}
          <span class="truncate">${esc(def.title)}</span>
        </div>
        <div class="k-win-controls">
          <button type="button" class="k-win-btn" data-wmin="${appId}" title="Küçült">—</button>
          <button type="button" class="k-win-btn" data-wmax="${appId}" title="Büyüt">□</button>
          <button type="button" class="k-win-btn close" data-wclose="${appId}" title="Kapat">×</button>
        </div>
      </header>
      <div class="k-win-body" id="win-body-${appId}"></div>`;

    $("windows-layer").appendChild(el);
    state.windows[appId] = { el, minimized: false, maximized: false };

    el.addEventListener("pointerdown", () => focusWin(appId));
    el.querySelector("[data-wmin]").addEventListener("click", (e) => { e.stopPropagation(); minimizeWin(appId); });
    el.querySelector("[data-wmax]").addEventListener("click", (e) => { e.stopPropagation(); toggleMaxWin(appId); });
    el.querySelector("[data-wclose]").addEventListener("click", (e) => { e.stopPropagation(); closeWin(appId); });
    attachDrag(el.querySelector("[data-drag]"), appId);

    renderApp(appId);
    focusWin(appId);
    renderDock();
    updatePillPosition();
  }

  function focusWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    w.el.style.zIndex = String(++state.topZ);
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
    updatePillPosition();
  }

  function toggleMaxWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    w.maximized = !w.maximized;
    w.el.classList.toggle("maximized", w.maximized);
    focusWin(appId);
    updatePillPosition();
  }

  function closeWin(appId) {
    const w = state.windows[appId];
    if (!w) return;
    stopAppAnim(appId);
    w.el.remove();
    delete state.windows[appId];
    if (state.focusedId === appId) state.focusedId = null;
    renderDock();
    updatePillPosition();
  }

  function attachDrag(handle, appId) {
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
    handle.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || window.innerWidth < 768) return;
      const w = state.windows[appId];
      if (!w || w.maximized) return;
      dragging = true; sx = e.clientX; sy = e.clientY;
      ox = w.el.offsetLeft; oy = w.el.offsetTop;
      handle.setPointerCapture(e.pointerId);
      focusWin(appId);
    });
    handle.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const w = state.windows[appId];
      if (!w) return;
      w.el.style.left = `${Math.max(0, Math.min(window.innerWidth - 100, ox + e.clientX - sx))}px`;
      w.el.style.top = `${Math.max(0, Math.min(window.innerHeight - 100, oy + e.clientY - sy))}px`;
      updatePillPosition();
    });
    handle.addEventListener("pointerup", () => { dragging = false; });
    handle.addEventListener("pointercancel", () => { dragging = false; });
    handle.addEventListener("dblclick", (e) => { if (!e.target.closest("button") && window.innerWidth >= 768) toggleMaxWin(appId); });
  }

  function renderApp(id) {
    const map = {
      settings: renderSettingsWindow,
      terminal: renderTerminalWindow,
      files: renderFilesWindow,
      notepad: renderNotepadWindow,
      taskmgr: renderTaskmgrWindow,
      animus: renderAnimusWindow,
      calc: renderCalcWindow,
      browser: renderBrowserWindow,
      images: renderImagesWindow,
      music: renderMusicWindow,
      video: renderVideoWindow,
      camera: renderCameraWindow,
      v3d: renderV3dWindow,
      paint: renderPaintWindow,
    };
    if (map[id]) map[id]();
  }

  // ------------------------------------------------------------------
  // 1. Ayarlar / Kontrol Merkezi (Gerçek KALEOS logosu + Hub + 8 Sekme)
  // ------------------------------------------------------------------
  function ccSearch(q) {
    const f = foldTr(q.trim());
    if (!f) return [];
    return SEARCH_CATALOG.filter((e) => foldTr(e.title).includes(f) || foldTr(e.subtitle).includes(f) || foldTr(e.keywords).includes(f)).slice(0, 6);
  }

  function renderSettingsWindow() {
    const body = $("win-body-settings");
    if (!body) return;
    const hasQ = state.settingsQuery.trim().length > 0;

    if (state.settingsTab === 0) {
      const cards = [
        { tab: 1, sprite: 14, title: "Sistem & Ses", desc: "Ses mikseri, işlemci, bellek ve depolama", badge: `Ses %${state.volume}` },
        { tab: 6, sprite: 13, title: "Performans & Güç", desc: "Sıcaklık, soğutma fanı, GPIO ve güç", badge: `${Math.round(state.tempC)}°C • ${state.fanOn ? "Fan" : "Pasif"}` },
        { tab: 4, sprite: 20, title: "Kişiselleştirme", desc: "Tema, duvar kâğıdı, kartlar ve yazı tipi", badge: THEMES[state.theme].name },
        { tab: 3, sprite: 15, title: "Ağ & Bağlantı", desc: "Wi-Fi, Ethernet, VNC ve Bluetooth", badge: state.wifiEnabled ? "Wi-Fi Bağlı" : "Çevrimdışı" },
        { tab: 8, sprite: 7, title: "Görüntü & Ekran", desc: "Parlaklık, çözünürlük ve V3D GPU", badge: state.resolution },
        { tab: 7, sprite: 11, title: "Cihaz & Güvenlik", desc: "BCM2711 donanım, TRNG ve sürüm bilgisi", badge: state.trngStatus === "PASS" ? "FIPS PASS" : "TRNG OK" },
      ];
      const lower = hasQ
        ? `<div class="space-y-2 max-w-2xl mx-auto w-full">${
            ccSearch(state.settingsQuery).map((r) => {
              const t = DETAIL_TABS.find((d) => d.id === r.tab) || DETAIL_TABS[0];
              return `<button type="button" data-cc-tab="${r.tab}" class="w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border cursor-pointer" style="background:var(--k-field);border-color:var(--k-border);">
                <div class="min-w-0"><div class="text-sm font-semibold truncate">${esc(r.title)}</div><div class="text-xs truncate" style="color:var(--k-sub)">${esc(r.subtitle)}</div></div>
                <span class="px-2.5 py-0.5 rounded-full text-xs border shrink-0" style="color:var(--k-accent);border-color:var(--k-accent-border);background:var(--k-accent-soft)">${t.title}</span>
              </button>`;
            }).join("") || `<div class="text-center text-xs py-6" style="color:var(--k-sub)">Eşleşen ayar bulunamadı.</div>`
          }</div>`
        : `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto w-full">${
            cards.map((c) => `
              <button type="button" data-cc-tab="${c.tab}" class="cc-card">
                <div class="flex items-start justify-between gap-2 w-full">
                  ${spriteHtml(c.sprite, 36)}
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap" style="background:var(--k-panel);border-color:var(--k-border);color:var(--k-sub)">${c.badge}</span>
                </div>
                <div>
                  <div class="text-sm font-bold">${c.title}</div>
                  <div class="text-xs mt-0.5 leading-snug" style="color:var(--k-sub)">${c.desc}</div>
                </div>
              </button>`).join("")
          }</div>`;

      body.innerHTML = `
        <div class="flex-1 flex flex-col justify-between p-5 sm:p-7 gap-6 overflow-y-auto">
          <div class="flex flex-col items-center text-center gap-3">
            ${logoHtml(74)}
            <div>
              <h2 class="text-2xl font-bold tracking-tight">Kontrol Merkezi</h2>
              <p class="text-xs mt-0.5" style="color:var(--k-sub)">KALEOS · Raspberry Pi 4 Model B · 4× Cortex-A72</p>
            </div>
            <div class="flex items-center gap-2 px-4 h-10 rounded-full border w-full max-w-md" style="background:var(--k-field);border-color:var(--k-accent-border);">
              <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="var(--k-accent)" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
              <input id="cc-hub-search" type="text" autocomplete="off" value="${esc(state.settingsQuery)}" placeholder="Ayar veya donanım ara…" class="flex-1 bg-transparent outline-none text-xs sm:text-sm min-w-0"/>
              ${hasQ ? `<button id="cc-clr" type="button" class="text-[11px] px-2 py-0.5 rounded-full border cursor-pointer" style="border-color:var(--k-border);color:var(--k-sub)">Temizle</button>` : ""}
            </div>
          </div>
          ${lower}
        </div>`;
      const inp = $("cc-hub-search");
      inp.addEventListener("input", (e) => {
        state.settingsQuery = e.target.value;
        renderSettingsWindow();
        const ni = $("cc-hub-search");
        if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
      });
      if ($("cc-clr")) $("cc-clr").addEventListener("click", () => { state.settingsQuery = ""; renderSettingsWindow(); });
      body.querySelectorAll("[data-cc-tab]").forEach((b) => b.addEventListener("click", () => { state.settingsTab = Number(b.dataset.ccTab); state.settingsQuery = ""; renderSettingsWindow(); }));
      return;
    }

    const active = DETAIL_TABS.find((d) => d.id === state.settingsTab) || DETAIL_TABS[0];
    const row = (l, s, r) => `<div class="flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 rounded-xl border" style="background:var(--k-field);border-color:var(--k-border);"><div class="min-w-0 flex-1"><div class="text-sm font-semibold">${l}</div><div class="text-xs" style="color:var(--k-sub)">${s}</div></div><div class="flex items-center gap-2 shrink-0">${r}</div></div>`;
    const sw = (k, v) => `<button type="button" data-st-toggle="${k}" class="k-switch${v ? " on" : ""}" aria-checked="${v}"><span class="k-switch-knob"></span></button>`;

    let pane = "";
    if (hasQ) {
      pane = ccSearch(state.settingsQuery).map((r) => {
        const t = DETAIL_TABS.find((d) => d.id === r.tab) || DETAIL_TABS[0];
        return `<button type="button" data-cc-tab="${r.tab}" class="w-full text-left flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border cursor-pointer" style="background:var(--k-field);border-color:var(--k-border);"><div><div class="text-sm font-semibold">${esc(r.title)}</div><div class="text-xs" style="color:var(--k-sub)">${esc(r.subtitle)}</div></div><span class="px-2 py-0.5 rounded-full text-xs border" style="color:var(--k-accent);border-color:var(--k-accent-border)">${t.title}</span></button>`;
      }).join("") || `<div class="text-xs py-6 text-center" style="color:var(--k-sub)">Sonuç bulunamadı.</div>`;
    } else if (active.id === 1) {
      const avg = Math.round(state.cores.reduce((a, b) => a + b, 0) / 4);
      pane = `<div class="p-3.5 rounded-xl border space-y-2" style="background:var(--k-field);border-color:var(--k-border);"><div class="flex justify-between text-sm"><span class="font-semibold">Genel Ses Düzeyi</span><span id="st-vol-lbl" class="font-mono text-xs" style="color:var(--k-accent)">%${state.volume}</span></div><input id="st-vol-slider" type="range" min="0" max="100" value="${state.volume}" class="kale-slider w-full"/></div>
        ${row("İşlemci ve Bellek", `4× Cortex-A72 yükü: %${avg} · RAM: ${state.ramMb} MB`, `<button type="button" data-open-other="taskmgr" class="px-3 h-8 rounded-lg text-xs font-semibold border cursor-pointer" style="border-color:var(--k-accent-border);color:var(--k-accent);background:var(--k-accent-soft)">Görev Yöneticisi</button>`)}`;
    } else if (active.id === 8) {
      pane = `${row("Ekran çözünürlüğü", "HDMI0 çıkış modu", `<div class="flex flex-wrap gap-1.5">${["1920×1080", "1600×900", "1280×720"].map((r) => `<button type="button" data-st-res="${r}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.resolution === r ? "var(--k-accent)" : "var(--k-panel)"};color:${state.resolution === r ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${state.resolution === r ? "var(--k-accent)" : "var(--k-border)"}">${r}</button>`).join("")}</div>`)}
        <div class="p-3.5 rounded-xl border space-y-2" style="background:var(--k-field);border-color:var(--k-border);"><div class="flex justify-between text-sm"><span class="font-semibold">Parlaklık</span><span id="st-br-lbl" class="font-mono text-xs" style="color:var(--k-accent)">%${state.brightness}</span></div><input id="st-br-slider" type="range" min="35" max="100" value="${state.brightness}" class="kale-slider w-full"/></div>
        ${row("Dikey Eşitleme (VSync)", "VideoCore VI yırtılma önleme", sw("vsync", state.vsync))}`;
    } else if (active.id === 2) {
      pane = `${row("Bluetooth 5.0 (CYW43455)", state.btEnabled ? "Etkin · A2DP/HFP hazır" : "Kapalı", sw("btEnabled", state.btEnabled))}
        ${row("İmleç hızı", "USB xHCI / TABL duyarlılığı", `<div class="flex gap-1">${["Yavaş", "Orta", "Hızlı"].map((s) => `<button type="button" data-st-mouse="${s}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.mouseSpeed === s ? "var(--k-accent)" : "var(--k-panel)"};color:${state.mouseSpeed === s ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${state.mouseSpeed === s ? "var(--k-accent)" : "var(--k-border)"}">${s}</button>`).join("")}</div>`)}`;
    } else if (active.id === 3) {
      pane = `${row("Wi-Fi", state.wifiEnabled ? `Bağlı: ${state.wifiSsid}` : "Kapalı", sw("wifiEnabled", state.wifiEnabled))}
        ${row("Uzak masaüstü (VNC)", "RFB 003.008 · Port 5900", sw("vncEnabled", state.vncEnabled))}
        ${row("Kablolu ağ (GENET v5)", "1 Gbps Ethernet", `<span class="font-mono text-xs px-2.5 py-1 rounded-lg border" style="border-color:var(--k-border);color:var(--k-accent)">192.168.1.42</span>`)}`;
    } else if (active.id === 4) {
      pane = `<div class="space-y-1.5"><div class="text-xs font-semibold" style="color:var(--k-sub)">Temalar</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${Object.entries(THEMES).map(([k, th]) => `<button type="button" data-st-theme="${k}" class="px-2.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer" style="background:${state.theme === k ? "var(--k-accent)" : "var(--k-field)"};color:${state.theme === k ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${state.theme === k ? "var(--k-accent)" : "var(--k-border)"}">${th.name}</button>`).join("")}</div></div>
        <div class="space-y-1.5"><div class="text-xs font-semibold" style="color:var(--k-sub)">Duvar Kâğıtları (gerçek RPi4 QOI)</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${WALLPAPERS.map((w) => `<button type="button" data-st-wp="${w.id}" class="p-1 rounded-xl border cursor-pointer overflow-hidden" style="border-color:${state.wallpaper === w.id ? "var(--k-accent)" : "var(--k-border)"};background:var(--k-field)"><img src="${w.src}" alt="${esc(w.name)}" class="w-full h-14 object-cover rounded-lg"/><div class="text-[11px] font-medium mt-1 truncate">${w.name}</div></button>`).join("")}</div></div>
        ${row("Takvim kartı", "Sağ sütunda aylık takvim", `<button type="button" data-st-card="calendar" class="k-switch${state.cards.calendar ? " on" : ""}"><span class="k-switch-knob"></span></button>`)}
        ${row("Sistem kartı", "3 halkalı İşlemci / Bellek / Sıcaklık", `<button type="button" data-st-card="system" class="k-switch${state.cards.system ? " on" : ""}"><span class="k-switch-knob"></span></button>`)}
        ${row("Müzik kartı", "Albüm kapaklı masaüstü oynatıcı", `<button type="button" data-st-card="music" class="k-switch${state.cards.music ? " on" : ""}"><span class="k-switch-knob"></span></button>`)}
        ${row("Yazı tipi", "Arayüz yazı ailesi", `<div class="flex flex-wrap gap-1.5">${["Kale Sans", "Kale Mono", "Kale Kalem"].map((f) => `<button type="button" data-st-font="${f}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.fontFamily === f ? "var(--k-accent)" : "var(--k-panel)"};color:${state.fontFamily === f ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${state.fontFamily === f ? "var(--k-accent)" : "var(--k-border)"}">${f}</button>`).join("")}</div>`)}`;
    } else if (active.id === 5) {
      pane = `${row("Büyük saatte saniyeler", "Sol üstteki masaüstü saatinde saniye göster", sw("showClockSeconds", state.showClockSeconds))}
        ${row("İnternetten saat eşitle (NTP)", "Ağ zaman sunucusu senkronu", sw("ntpEnabled", state.ntpEnabled))}
        ${row("Klavye düzeni", "Sağ üst durum hapına yansır", `<div class="flex gap-1.5">${["TR", "TR-F", "EN"].map((k) => `<button type="button" data-st-kb="${k}" class="px-3 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.keyboardLayout === k ? "var(--k-accent)" : "var(--k-panel)"};color:${state.keyboardLayout === k ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${state.keyboardLayout === k ? "var(--k-accent)" : "var(--k-border)"}">${k}</button>`).join("")}</div>`)}`;
    } else if (active.id === 6) {
      pane = `${row("İşlemci Sıcaklığı", state.fanOn ? "Aktif soğutma (~46–48°C)" : "Pasif mod (~55–58°C yükseliyor)", `<span class="font-mono text-lg font-bold" style="color:${state.tempC >= 54 ? "var(--k-accent)" : "var(--k-turkuaz)"}">${Math.round(state.tempC)}°C</span>`)}
        ${row("Soğutma Fanı (GPIO 14/18)", "Masaüstü sıcaklık halkasına ve Görev Yöneticisi'ne yansır", sw("fanOn", state.fanOn))}
        ${row("ACT LED & GPIO", "GPIO 17 / 27 kontrolü", `<div class="flex items-center gap-2 text-xs">LED ${sw("actLed", state.actLed)} 17 ${sw("gpio17", state.gpio17)} 27 ${sw("gpio27", state.gpio27)}</div>`)}
        ${row("Sistem Gücü", "İki aşamalı onay", `<div class="flex gap-2">
          <button type="button" data-st-arm="reboot" class="px-3 h-7 rounded-full text-xs font-semibold border cursor-pointer" style="border-color:var(--k-accent);color:${state.rebootArmed ? "var(--k-on-accent)" : "var(--k-accent)"};background:${state.rebootArmed ? "var(--k-accent)" : "transparent"}">${state.rebootArmed ? "Onayla: Yeniden Başlat" : "Yeniden Başlat"}</button>
          <button type="button" data-st-arm="shutdown" class="px-3 h-7 rounded-full text-xs font-semibold border cursor-pointer" style="border-color:var(--k-danger);color:${state.shutdownArmed ? "#fff" : "var(--k-danger)"};background:${state.shutdownArmed ? "var(--k-danger)" : "transparent"}">${state.shutdownArmed ? "Onayla: Kapat" : "Kapat"}</button>
        </div>`)}`;
    } else if (active.id === 7) {
      pane = `${row("Donanımsal TRNG (0xFE10_4000)", "BCM2711 FIPS 140-3 testi", `<button type="button" id="st-trng-btn" class="px-3 h-7 rounded-full text-xs font-semibold border cursor-pointer" style="border-color:var(--k-turkuaz);background:${state.trngStatus === "PASS" ? "var(--k-turkuaz)" : "transparent"};color:${state.trngStatus === "PASS" ? "#fff" : "var(--k-turkuaz)"}">${state.trngStatus === "PASS" ? "FIPS PASS" : "Testi Çalıştır"}</button>`)}
        ${row("Watchdog Bekçi", "PID 2 Sentinel · 5.0 sn nabız", `<span class="text-xs font-bold" style="color:var(--k-turkuaz)">Etkin</span>`)}
        ${row("Donanım & Sürüm", "BCM2711 · 4× Cortex-A72 · KALEOS v1.0-BETA", `<span class="font-mono text-xs font-semibold" style="color:var(--k-accent)">IPC 1.37 µs</span>`)}`;
    }

    body.innerHTML = `
      <div class="flex flex-col md:flex-row flex-1 min-h-0">
        <aside class="w-full md:w-52 shrink-0 border-b md:border-b-0 md:border-r p-2.5 flex flex-col gap-2" style="background:var(--k-sidebar);border-color:var(--k-border);">
          <button type="button" id="cc-back" class="flex items-center gap-2 px-3 h-8 rounded-lg text-xs font-bold border cursor-pointer" style="background:var(--k-accent-soft);border-color:var(--k-accent-border);color:var(--k-accent);">← Kontrol Merkezi</button>
          <input id="cc-sb-search" type="text" autocomplete="off" value="${esc(state.settingsQuery)}" placeholder="Ayar ara" class="px-2.5 h-8 rounded-lg text-xs border outline-none" style="background:var(--k-panel);border-color:var(--k-border);color:var(--k-text);"/>
          <nav class="flex md:flex-col gap-1 overflow-x-auto whitespace-nowrap md:whitespace-normal">
            ${DETAIL_TABS.map((d) => {
              const act = !hasQ && d.id === active.id;
              return `<button type="button" data-cc-tab="${d.id}" class="flex items-center gap-2 px-2.5 h-8 rounded-lg text-xs font-medium text-left border cursor-pointer shrink-0 md:w-full" style="background:${act ? "var(--k-accent)" : "transparent"};color:${act ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${act ? "var(--k-accent)" : "transparent"}">
                ${spriteHtml(d.sprite, 18)}<span class="truncate">${d.title}</span>
              </button>`;
            }).join("")}
          </nav>
        </aside>
        <div class="flex-1 p-4 overflow-y-auto space-y-3 min-w-0">
          <div class="pb-2 border-b" style="border-color:var(--k-border);">
            <h3 class="text-lg font-bold">${hasQ ? "Arama Sonuçları" : active.heading}</h3>
            <p class="text-xs" style="color:var(--k-sub)">${hasQ ? "İlgili bölüme atlamak için tıklayın" : active.subtitle}</p>
          </div>
          <div class="space-y-2">${pane}</div>
        </div>
      </div>`;

    $("cc-back").addEventListener("click", () => { state.settingsTab = 0; state.settingsQuery = ""; renderSettingsWindow(); });
    $("cc-sb-search").addEventListener("input", (e) => {
      state.settingsQuery = e.target.value;
      renderSettingsWindow();
      const ni = $("cc-sb-search");
      if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
    });
    body.querySelectorAll("[data-cc-tab]").forEach((b) => b.addEventListener("click", () => { state.settingsTab = Number(b.dataset.ccTab); state.settingsQuery = ""; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-toggle]").forEach((b) => b.addEventListener("click", () => { state[b.dataset.stToggle] = !state[b.dataset.stToggle]; syncHud(); renderQuickPanel(); renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-card]").forEach((b) => b.addEventListener("click", () => { const c = b.dataset.stCard; state.cards[c] = !state.cards[c]; syncHud(); renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-theme]").forEach((b) => b.addEventListener("click", () => { applyTheme(b.dataset.stTheme); toast(`Tema: ${THEMES[state.theme].full}`); }));
    body.querySelectorAll("[data-st-wp]").forEach((b) => b.addEventListener("click", () => { applyWallpaper(b.dataset.stWp); toast("Duvar kâğıdı değiştirildi"); }));
    body.querySelectorAll("[data-st-font]").forEach((b) => b.addEventListener("click", () => { applyFont(b.dataset.stFont); renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-res]").forEach((b) => b.addEventListener("click", () => { state.resolution = b.dataset.stRes; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-mouse]").forEach((b) => b.addEventListener("click", () => { state.mouseSpeed = b.dataset.stMouse; renderSettingsWindow(); }));
    body.querySelectorAll("[data-st-kb]").forEach((b) => b.addEventListener("click", () => { state.keyboardLayout = b.dataset.stKb; syncHud(); renderSettingsWindow(); }));
    body.querySelectorAll("[data-open-other]").forEach((b) => b.addEventListener("click", () => openApp(b.dataset.openOther)));
    body.querySelectorAll("[data-st-arm]").forEach((b) => b.addEventListener("click", () => {
      const which = b.dataset.stArm;
      if (which === "reboot" && state.rebootArmed) { state.rebootArmed = false; runBootSplash(); return; }
      if (which === "shutdown" && state.shutdownArmed) { state.shutdownArmed = false; toast("Demo modunda sistem kapatma simüle edildi."); renderSettingsWindow(); return; }
      state.rebootArmed = which === "reboot";
      state.shutdownArmed = which === "shutdown";
      renderSettingsWindow();
    }));
    if ($("st-vol-slider")) $("st-vol-slider").addEventListener("input", (e) => { state.volume = Number(e.target.value); $("st-vol-lbl").textContent = `%${state.volume}`; syncHud(); });
    if ($("st-br-slider")) $("st-br-slider").addEventListener("input", (e) => { applyBrightness(e.target.value); $("st-br-lbl").textContent = `%${state.brightness}`; });
    if ($("st-trng-btn")) $("st-trng-btn").addEventListener("click", () => { state.trngStatus = "PASS"; toast("BCM2711 TRNG FIPS 140-3 geçti."); renderSettingsWindow(); });
  }

  // ------------------------------------------------------------------
  // 2. Terminal (PID 11 — exact vnc_20261224_190715.png parity)
  // ------------------------------------------------------------------
  function curTerm() {
    if (!state.termTabs[state.termActiveTab]) state.termActiveTab = 0;
    return state.termTabs[state.termActiveTab];
  }

  function renderTerminalWindow() {
    const body = $("win-body-terminal");
    if (!body) return;
    const active = curTerm();
    body.innerHTML = `
      <div class="term-toolbar">
        <div class="term-tabs">
          ${state.termTabs.map((tab, i) => `
            <div class="term-tab${i === state.termActiveTab ? " active" : ""}" data-term-tab="${i}">
              <span>&gt;_ ${esc(tab.name)}</span>
              ${state.termTabs.length > 1 ? `<button type="button" class="term-tab-close" data-term-close="${i}" title="Sekmeyi kapat">×</button>` : ""}
            </div>`).join("")}
          <button type="button" class="term-tool-btn" id="term-add-tab" title="Yeni oturum">+</button>
        </div>
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="term-user-badge"><span class="term-user-dot"></span>Kullanıcı</span>
          <button type="button" class="term-tool-btn" id="term-clear-btn" title="Temizle">Temizle</button>
          <button type="button" class="term-tool-btn" id="term-new-win-btn" title="Yeni oturum aç">Yeni pencere</button>
        </div>
      </div>
      <div id="term-out" class="term-surface"></div>
      <div class="term-input-row">
        <span style="color:#93c5fd">kaleos$</span>
        <input id="term-in" type="text" autocomplete="off" spellcheck="false" placeholder="komut yazın (ör. neofetch)"/>
      </div>
      <div class="term-statusbar">
        <span class="term-status-usb"><span class="term-user-dot"></span>/usb</span>
        <span id="term-dims">83×23 · ${active.lines.length} satır</span>
      </div>`;
    paintTerm();

    body.querySelectorAll("[data-term-tab]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-term-close]")) return;
        state.termActiveTab = Number(el.dataset.termTab);
        renderTerminalWindow();
      });
    });
    body.querySelectorAll("[data-term-close]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.termClose);
        state.termTabs.splice(idx, 1);
        state.termActiveTab = Math.max(0, Math.min(state.termActiveTab, state.termTabs.length - 1));
        renderTerminalWindow();
      });
    });
    const addTab = () => {
      state.termTabs.push({
        id: state.termNextId,
        name: `Oturum ${state.termNextId++}`,
        history: [],
        histIdx: -1,
        lines: [{ cls: "ok", text: "Yeni KALEOS oturumu hazır. Yardım için 'help' yazın." }],
      });
      state.termActiveTab = state.termTabs.length - 1;
      renderTerminalWindow();
    };
    $("term-add-tab").addEventListener("click", addTab);
    $("term-new-win-btn").addEventListener("click", addTab);
    $("term-clear-btn").addEventListener("click", () => { curTerm().lines = []; paintTerm(); });

    const inp = $("term-in");
    inp.addEventListener("keydown", (e) => {
      const tab = curTerm();
      if (e.key === "Enter") {
        const cmd = inp.value.trim(); inp.value = "";
        if (cmd) { tab.history.unshift(cmd); tab.histIdx = -1; }
        runTermCmd(cmd);
      } else if (e.key === "ArrowUp" && tab.histIdx + 1 < tab.history.length) {
        inp.value = tab.history[++tab.histIdx]; e.preventDefault();
      } else if (e.key === "ArrowDown") {
        if (tab.histIdx > 0) inp.value = tab.history[--tab.histIdx];
        else { tab.histIdx = -1; inp.value = ""; }
        e.preventDefault();
      }
    });
    setTimeout(() => inp.focus(), 30);
  }

  function paintTerm() {
    const out = $("term-out");
    if (!out) return;
    const tab = curTerm();
    out.innerHTML = tab.lines.map((l) => {
      const col = l.cls === "ok" ? "#4ade80" : l.cls === "accent" ? "#93c5fd" : l.cls === "err" ? "#f87171" : l.cls === "muted" ? "#94a3b8" : "#e2e8f0";
      return `<pre style="margin:0;white-space:pre-wrap;word-break:break-word;color:${col}">${esc(l.text)}</pre>`;
    }).join("");
    out.scrollTop = out.scrollHeight;
    if ($("term-dims")) $("term-dims").textContent = `83×23 · ${tab.lines.length} satır`;
  }

  function runTermCmd(raw) {
    const tab = curTerm();
    tab.lines.push({ cls: "", text: `kaleos$ ${raw}` });
    const parts = raw.split(/\s+/).filter(Boolean);
    const cmd = (parts[0] || "").toLowerCase();
    const arg = parts.slice(1).join(" ");
    const push = (t, c = "") => tab.lines.push({ cls: c, text: t });
    if (!cmd) { paintTerm(); return; }
    if (cmd === "help") push("Komutlar: help, app install <paket>, app run <ad>, neofetch, uname -a, ps, ipc-bench, ls [dizin], cat <yol>, echo <metin>, date, uptime, theme <paper|safak|obsidian|arctic|emerald>, open <uyg>, clear");
    else if (cmd === "clear") tab.lines = [];
    else if (cmd === "app") {
      const sub = (parts[1] || "").toLowerCase();
      const pkg = (parts[2] || "ornek.kale").replace(/\.kale$/i, "");
      if (sub === "install") push(`${pkg} 1.0.0 kuruldu. Açmak için: app run ${pkg}`, "ok");
      else if (sub === "run") push(`${pkg} başlatılıyor… (Web simülatöründe demo amaçlı)`, "ok");
      else push("Kullanım: app install <paket.kale> | app run <ad>", "err");
    } else if (cmd === "uname") push("KALEOS kale-rpi4 1.0.0-BETA aarch64 BCM2711 Cortex-A72 (Web Simulator)");
    else if (cmd === "neofetch") push(`OS:      KALEOS v1.0-BETA (Safak Desktop)\nTarget:  Raspberry Pi 4 Model B (BCM2711)\nShell:   kale_shell (PID 10)\nTheme:   ${THEMES[state.theme].full}\nRes:     ${state.resolution}\nTemp:    ${Math.round(state.tempC)}°C (Fan: ${state.fanOn ? "ON" : "OFF"})\nIPC p50: 2.056 cycles (~1.37 µs) | 727k RPC/s`, "ok");
    else if (cmd === "ps") push(["PID  NAME               CORE    STATUS   MEM", ...PID_TABLE.map((p) => `${String(p.pid).padEnd(4)} ${p.name.padEnd(18)} ${p.core.padEnd(7)} ${p.status.padEnd(8)} ${p.mem}`)].join("\n"));
    else if (cmd === "ipc-bench") push("Fastpath V2 / Direct-Switch Referans (BCM2711):\n  Combined Call/Reply p50 : 2.056 cycles (~1.37 us)\n  Throughput              : 727,802 RPC/s\n  One-way latency         : 1.028 cycles (~685 ns)", "ok");
    else if (cmd === "ls") {
      const dir = arg ? (arg.startsWith("/") ? arg : `/${arg}`) : "/";
      const e = listVfsDir(dir);
      push(e.length ? e.map((x) => x.isDir ? `${x.name}/` : x.name).join("  ") : `ls: '${dir}' bulunamadı`, e.length ? "" : "err");
    } else if (cmd === "cat") push(state.vfs[arg] != null ? state.vfs[arg] : `cat: '${arg}' bulunamadı`, state.vfs[arg] != null ? "" : "err");
    else if (cmd === "echo") push(arg);
    else if (cmd === "date") push(new Date().toLocaleString("tr-TR"));
    else if (cmd === "uptime") push(`up ${Math.floor(state.uptimeSec / 60)} min, ${state.uptimeSec % 60} sec`);
    else if (cmd === "theme") {
      const k = foldTr(arg);
      if (THEMES[k]) { applyTheme(k); push(`Tema: ${THEMES[k].full}`, "ok"); }
      else push("Kullanım: theme <paper|safak|obsidian|arctic|emerald>", "err");
    } else if (cmd === "open") {
      const map = { dosyalar: "files", tarayici: "browser", terminal: "terminal", not: "notepad", resimler: "images", muzik: "music", video: "video", kamera: "camera", hesap: "calc", studyo: "v3d", animus: "animus", ayarlar: "settings", gorev: "taskmgr", paint: "paint" };
      const id = map[foldTr(arg)];
      if (id) { openApp(id); push(`Açıldı: ${id}`, "ok"); }
      else push("Bilinmeyen uygulama.", "err");
    } else push(`Komut bulunamadı: ${cmd}`, "err");
    paintTerm();
  }

  // ------------------------------------------------------------------
  // 3. Dosyalar (VFS) & 4. Not Defteri
  // ------------------------------------------------------------------
  function listVfsDir(dir) {
    const norm = dir.endsWith("/") ? dir : dir + "/";
    const seen = new Set(), out = [];
    for (const p of Object.keys(state.vfs)) {
      if (!p.startsWith(norm)) continue;
      const rest = p.slice(norm.length);
      const sl = rest.indexOf("/");
      if (sl === -1) { if (!seen.has(rest)) { seen.add(rest); out.push({ name: rest, path: p, isDir: false }); } }
      else { const d = rest.slice(0, sl); if (!seen.has(d)) { seen.add(d); out.push({ name: d, path: norm + d, isDir: true }); } }
    }
    return out.sort((a, b) => Number(b.isDir) - Number(a.isDir) || a.name.localeCompare(b.name));
  }

  function renderFilesWindow() {
    const body = $("win-body-files");
    if (!body) return;
    const entries = listVfsDir(state.filesPath);
    const parent = state.filesPath === "/" ? null : (state.filesPath.slice(0, state.filesPath.lastIndexOf("/")) || "/");
    body.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-border);">
        <div class="flex items-center gap-2">${parent ? `<button id="fs-up" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-border);background:var(--k-panel)">↑ Üst</button>` : ""}<span class="font-mono text-xs px-2.5 py-1 rounded-lg border" style="border-color:var(--k-border);background:var(--k-panel)">${esc(state.filesPath)}</span></div>
        <div class="flex gap-1.5"><button id="fs-new" type="button" class="px-2.5 h-7 rounded-lg text-xs font-semibold border cursor-pointer" style="border-color:var(--k-accent-border);color:var(--k-accent);background:var(--k-accent-soft)">+ Yeni</button><button id="fs-view" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-border);background:var(--k-panel)">${state.filesView === "list" ? "Izgara" : "Liste"}</button></div>
      </div>
      <div class="p-3 overflow-y-auto flex-1"><div class="${state.filesView === "grid" ? "grid grid-cols-2 sm:grid-cols-3 gap-2.5" : "flex flex-col gap-1.5"}">
        ${entries.map((e) => `<button type="button" data-fs-p="${esc(e.path)}" data-fs-d="${e.isDir}" class="flex ${state.filesView === "grid" ? "flex-col items-center py-4" : "items-center justify-between px-3 py-2.5"} gap-2 rounded-xl border cursor-pointer text-left" style="background:var(--k-field);border-color:var(--k-border);">
          <span class="flex items-center gap-2 min-w-0"><span>${e.isDir ? "📁" : "📄"}</span><span class="text-xs font-medium truncate">${esc(e.name)}</span></span>
          ${state.filesView === "list" ? `<span class="text-[11px]" style="color:var(--k-sub)">${e.isDir ? "Klasör" : `${state.vfs[e.path].length} B`}</span>` : ""}
        </button>`).join("")}
      </div></div>`;
    if ($("fs-up")) $("fs-up").addEventListener("click", () => { state.filesPath = parent; renderFilesWindow(); });
    $("fs-view").addEventListener("click", () => { state.filesView = state.filesView === "list" ? "grid" : "list"; renderFilesWindow(); });
    $("fs-new").addEventListener("click", () => { const b = state.filesPath === "/" ? "/home" : state.filesPath; const p = `${b}/yeni_${Date.now() % 1000}.txt`; state.vfs[p] = "Yeni KALEOS dosyası.\n"; state.filesPath = b; renderFilesWindow(); toast(`Oluşturuldu: ${p}`); });
    body.querySelectorAll("[data-fs-p]").forEach((btn) => btn.addEventListener("click", () => {
      if (btn.dataset.fsD === "true") { state.filesPath = btn.dataset.fsP; renderFilesWindow(); }
      else { state.notepadPath = btn.dataset.fsP; openApp("notepad"); renderNotepadWindow(); }
    }));
  }

  function renderNotepadWindow() {
    const body = $("win-body-notepad");
    if (!body) return;
    body.innerHTML = `
      <div class="flex items-center justify-between gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-border);">
        <span class="font-mono text-xs truncate" style="color:var(--k-accent)">${esc(state.notepadPath)}</span>
        <div class="flex gap-1.5"><button id="np-new" type="button" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="border-color:var(--k-border);background:var(--k-panel)">Yeni</button><button id="np-save" type="button" class="px-3 h-7 rounded-lg text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">Kaydet</button></div>
      </div>
      <textarea id="np-area" class="flex-1 w-full p-3.5 resize-none outline-none font-mono text-xs leading-relaxed" style="background:var(--k-panel);color:var(--k-text);user-select:text;">${esc(state.vfs[state.notepadPath] ?? "")}</textarea>
      <div id="np-stat" class="px-3 py-1.5 border-t text-[11px] flex justify-between" style="background:var(--k-sidebar);border-color:var(--k-border);color:var(--k-sub);"></div>`;
    const area = $("np-area");
    const upd = () => { const v = area.value; $("np-stat").innerHTML = `<span>${v.split("\n").length} satır · ${v.trim() ? v.trim().split(/\s+/).length : 0} kelime</span><span>VFS Bellek İçi</span>`; };
    upd(); area.addEventListener("input", upd);
    $("np-save").addEventListener("click", () => { state.vfs[state.notepadPath] = area.value; if (state.windows.files) renderFilesWindow(); toast(`Kaydedildi: ${state.notepadPath}`); });
    $("np-new").addEventListener("click", () => { state.notepadPath = `/home/not_${Date.now() % 1000}.txt`; state.vfs[state.notepadPath] = ""; renderNotepadWindow(); });
  }

  // ------------------------------------------------------------------
  // 5. Görev Yöneticisi & 6. Animus & 7. Hesap Makinesi
  // ------------------------------------------------------------------
  function renderTaskmgrWindow() {
    const body = $("win-body-taskmgr");
    if (!body) return;
    const pts = state.tempHistory.map((v, i) => `${((i / Math.max(1, state.tempHistory.length - 1)) * 280).toFixed(1)},${Math.max(4, Math.min(56, 58 - ((v - 40) / 24) * 50)).toFixed(1)}`).join(" ");
    const tCol = state.tempC >= 54 ? "var(--k-accent)" : "var(--k-turkuaz)";
    body.innerHTML = `<div class="p-3.5 space-y-3 overflow-y-auto flex-1">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="p-3 rounded-xl border space-y-2" style="background:var(--k-field);border-color:var(--k-border);"><div class="text-xs font-bold">4× Cortex-A72 Çekirdekleri</div>
          ${state.cores.map((c, i) => `<div class="flex items-center gap-2 text-xs"><span class="w-12" style="color:var(--k-sub)">Core ${i}</span><div class="flex-1 h-2 rounded-full overflow-hidden" style="background:var(--k-track)"><div class="h-full rounded-full" style="width:${c}%;background:var(--k-turkuaz);transition:width 350ms ease"></div></div><span class="w-9 text-right font-mono">%${c}</span></div>`).join("")}
        </div>
        <div class="p-3 rounded-xl border flex flex-col justify-between gap-2" style="background:var(--k-field);border-color:var(--k-border);">
          <div class="flex justify-between items-center"><div><div class="text-xs font-bold">SoC Sıcaklığı</div><div class="text-[11px]" style="color:var(--k-sub)">Fan: ${state.fanOn ? "Açık" : "Kapalı"}</div></div><span class="font-mono text-lg font-bold" style="color:${tCol}">${Math.round(state.tempC)}°C</span></div>
          <svg viewBox="0 0 280 60" class="w-full h-14"><polyline points="${pts}" fill="none" stroke="${tCol}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <div class="flex justify-between text-[11px]" style="color:var(--k-sub)"><span>IPC p50: <strong style="color:var(--k-accent)">1.37 µs</strong></span><span>RAM: <strong>${state.ramMb} MB</strong></span></div>
        </div>
      </div>
      <div class="rounded-xl border overflow-x-auto" style="background:var(--k-field);border-color:var(--k-border);"><table class="w-full text-left text-xs border-collapse">
        <thead><tr class="border-b" style="border-color:var(--k-border);color:var(--k-sub)"><th class="px-3 py-2">PID</th><th class="px-3 py-2">Servis</th><th class="px-3 py-2 hidden sm:table-cell">Görev</th><th class="px-3 py-2">Çekirdek</th><th class="px-3 py-2">Durum</th></tr></thead>
        <tbody>${PID_TABLE.map((p) => `<tr class="border-b last:border-b-0" style="border-color:var(--k-border)"><td class="px-3 py-1.5 font-mono font-semibold" style="color:var(--k-accent)">${p.pid}</td><td class="px-3 py-1.5 font-medium">${p.name}</td><td class="px-3 py-1.5 hidden sm:table-cell" style="color:var(--k-sub)">${p.role}</td><td class="px-3 py-1.5 font-mono text-[11px]">${p.core}</td><td class="px-3 py-1.5"><span class="px-2 py-0.5 rounded-full text-[11px] font-medium" style="background:var(--k-accent-soft);color:var(--k-turkuaz)">${p.status}</span></td></tr>`).join("")}</tbody>
      </table></div></div>`;
  }

  function renderAnimusWindow() {
    const body = $("win-body-animus");
    if (!body) return;
    const chips = ["Tema Obsidian", "Tema Şafak", "Fanı kapat", "Terminal aç", "3B Stüdyo aç", "Sıcaklık kaç?"];
    body.innerHTML = `
      <div id="an-log" class="flex-1 p-3.5 overflow-y-auto space-y-2.5">${state.animusMessages.map((m) => `<div class="flex ${m.role === "user" ? "justify-end" : "justify-start"}"><div class="max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed border" style="background:${m.role === "user" ? "var(--k-accent)" : "var(--k-field)"};color:${m.role === "user" ? "var(--k-on-accent)" : "var(--k-text)"};border-color:${m.role === "user" ? "var(--k-accent)" : "var(--k-border)"}">${esc(m.text)}</div></div>`).join("")}</div>
      <div class="px-3 pt-2 flex flex-wrap gap-1.5 border-t" style="border-color:var(--k-border);background:var(--k-sidebar)">${chips.map((c) => `<button type="button" data-an-chip="${c}" class="px-2.5 py-1 rounded-full text-[11px] border cursor-pointer" style="border-color:var(--k-border);background:var(--k-panel);color:var(--k-sub)">${c}</button>`).join("")}</div>
      <div class="p-2.5 flex items-center gap-2" style="background:var(--k-sidebar)"><input id="an-in" type="text" placeholder="Bir komut yazın…" class="flex-1 h-9 px-3 rounded-xl text-xs border outline-none" style="background:var(--k-panel);border-color:var(--k-border);color:var(--k-text)"/><button id="an-send" type="button" class="px-3.5 h-9 rounded-xl text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">Gönder</button></div>`;
    const log = $("an-log"); log.scrollTop = log.scrollHeight;
    const send = (val) => {
      const msg = val.trim(); if (!msg) return;
      state.animusMessages.push({ role: "user", text: msg });
      const f = foldTr(msg);
      let reply = "Bunu anlayamadım. 'Tema Obsidian', 'Tema Şafak', 'Fanı kapat', 'Terminal aç' veya 'Sıcaklık kaç?' deneyebilirsin.";
      if (f.includes("paper") || f.includes("gri")) { applyTheme("paper"); reply = "Tema Paper Light olarak değiştirildi."; }
      else if (f.includes("safak")) { applyTheme("safak"); reply = "Tema Şafak olarak değiştirildi."; }
      else if (f.includes("obsidian")) { applyTheme("obsidian"); reply = "Tema Obsidian Dark olarak değiştirildi."; }
      else if (f.includes("arctic")) { applyTheme("arctic"); reply = "Tema Arctic Glacier olarak değiştirildi."; }
      else if (f.includes("emerald")) { applyTheme("emerald"); reply = "Tema Emerald Matrix olarak değiştirildi."; }
      else if (f.includes("fani kapat") || f.includes("fan kapat")) { state.fanOn = false; syncHud(); renderQuickPanel(); reply = "Soğutma fanı kapatıldı. Sıcaklık halkası kademeli yükselecek."; }
      else if (f.includes("fani ac") || f.includes("fan ac")) { state.fanOn = true; syncHud(); renderQuickPanel(); reply = "Soğutma fanı açıldı."; }
      else if (f.includes("terminal")) { openApp("terminal"); reply = "Terminal açıldı."; }
      else if (f.includes("3b") || f.includes("studyo")) { openApp("v3d"); reply = "3B Stüdyo açıldı."; }
      else if (f.includes("paint")) { openApp("paint"); reply = "Paint açıldı."; }
      else if (f.includes("sicak")) reply = `Anlık SoC sıcaklığı ${Math.round(state.tempC)}°C (Fan: ${state.fanOn ? "Açık" : "Kapalı"}).`;
      else if (f.includes("ipc")) reply = "RPi4 BCM2711 referansında Fastpath V2 senkron RPC p50: 2.056 çevrim (~1.37 µs).";
      state.animusMessages.push({ role: "bot", text: reply });
      renderAnimusWindow();
    };
    $("an-send").addEventListener("click", () => send($("an-in").value));
    $("an-in").addEventListener("keydown", (e) => { if (e.key === "Enter") send($("an-in").value); });
    body.querySelectorAll("[data-an-chip]").forEach((b) => b.addEventListener("click", () => send(b.dataset.anChip)));
  }

  function renderCalcWindow() {
    const body = $("win-body-calc");
    if (!body) return;
    const keys = ["C", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="];
    body.innerHTML = `<div class="flex-1 flex flex-col p-3 gap-2.5">
      <div id="calc-disp" class="px-3.5 py-4 rounded-xl border text-right font-mono text-2xl font-bold truncate" style="background:var(--k-field);border-color:var(--k-border)">${esc(state.calcExpr)}</div>
      <div class="grid grid-cols-4 gap-2 flex-1">${keys.map((k) => {
        const op = ["÷", "×", "-", "+", "="].includes(k);
        return `<button type="button" data-ck="${k}" class="${k === "0" ? "col-span-2" : ""} rounded-xl text-sm font-semibold border cursor-pointer" style="background:${k === "=" ? "var(--k-accent)" : op ? "var(--k-accent-soft)" : "var(--k-field)"};color:${k === "=" ? "var(--k-on-accent)" : op ? "var(--k-accent)" : "var(--k-text)"};border-color:${op ? "var(--k-accent-border)" : "var(--k-border)"}">${k}</button>`;
      }).join("")}</div></div>`;
    body.querySelectorAll("[data-ck]").forEach((b) => b.addEventListener("click", () => handleCalcKey(b.dataset.ck)));
  }

  function handleCalcKey(k) {
    const ev = (a, op, b) => op === "+" ? a + b : op === "-" ? a - b : op === "×" ? a * b : op === "÷" ? (b === 0 ? NaN : a / b) : b;
    if (k === "C") { state.calcExpr = "0"; state.calcAcc = null; state.calcOp = null; state.calcFresh = true; }
    else if (k === "±") state.calcExpr = String(-Number(state.calcExpr));
    else if (k === "%") state.calcExpr = String(Number(state.calcExpr) / 100);
    else if (["+", "-", "×", "÷"].includes(k)) {
      const cur = Number(state.calcExpr);
      state.calcAcc = state.calcOp && !state.calcFresh ? ev(state.calcAcc, state.calcOp, cur) : cur;
      state.calcOp = k; state.calcFresh = true;
      state.calcExpr = Number.isFinite(state.calcAcc) ? String(+state.calcAcc.toPrecision(10)) : "Hata";
    } else if (k === "=") {
      if (state.calcOp) { const r = ev(state.calcAcc, state.calcOp, Number(state.calcExpr)); state.calcExpr = Number.isFinite(r) ? String(+r.toPrecision(10)) : "Hata"; state.calcAcc = null; state.calcOp = null; state.calcFresh = true; }
    } else if (k === ".") {
      if (state.calcFresh) { state.calcExpr = "0."; state.calcFresh = false; } else if (!state.calcExpr.includes(".")) state.calcExpr += ".";
    } else {
      if (state.calcFresh || state.calcExpr === "0") { state.calcExpr = k; state.calcFresh = false; } else if (state.calcExpr.length < 14) state.calcExpr += k;
    }
    if ($("calc-disp")) $("calc-disp").textContent = state.calcExpr;
  }

  // ------------------------------------------------------------------
  // 8. Tarayıcı, 9. Resimler, 10. Müzik, 11. Video, 12. Kamera, 13. 3B Stüdyo, 14. Paint
  // ------------------------------------------------------------------
  function renderBrowserWindow() {
    const body = $("win-body-browser");
    if (!body) return;
    const pages = {
      "kaleos://hakkinda": `<h3 class="text-xl font-bold mb-2">KALEOS İşletim Sistemi</h3><p class="text-sm leading-relaxed mb-3" style="color:var(--k-sub)">Raspberry Pi 4 Model B (BCM2711, 4× Cortex-A72) üzerinde çalışan, sıfırdan saf Rust (<code>#![no_std]</code>) ile geliştirilmiş mikroçekirdek ekosistemidir.</p><ul class="text-xs space-y-1.5 list-disc pl-5"><li><strong>EL1 Çekirdek:</strong> Sıfır-panik, %100 tamsayı (0-FPU), MMU W^X koruması</li><li><strong>IPC:</strong> Kilitsiz SPSC halkası + Fastpath V2 (p50: 1.37 µs)</li><li><strong>Masaüstü:</strong> Şafak (<code>kale_shell</code>, PID 10) — 12+1 dock & halkalı sistem kartları</li></ul>`,
      "kaleos://mimari": `<h3 class="text-xl font-bold mb-2">Alt Sistem Mimarisi</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs"><div class="p-3 rounded-xl border" style="background:var(--k-field);border-color:var(--k-border)"><strong>vLinux (PID 11)</strong><br/>90+ syscall, POSIX boru hattı, Busybox</div><div class="p-3 rounded-xl border" style="background:var(--k-field);border-color:var(--k-border)"><strong>WASM Sandbox (PID 7)</strong><br/>Doğrusal bellekli egemen MVP VM</div><div class="p-3 rounded-xl border" style="background:var(--k-field);border-color:var(--k-border)"><strong>Animus (PID 8)</strong><br/>StateGraph & otonom komut motoru</div><div class="p-3 rounded-xl border" style="background:var(--k-field);border-color:var(--k-border)"><strong>V3D & GPU (PID 6)</strong><br/>VideoCore VI BCL/RCL & ARGB8888</div></div>`,
      "kaleos://belgeler": `<h3 class="text-xl font-bold mb-2">Hızlı Kısayollar & Komutlar</h3><p class="text-xs mb-2" style="color:var(--k-sub)">Bu web simülatöründe deneyebileceğin başlıca özellikler:</p><div class="space-y-1.5 text-xs"><div>• <strong>Alt+Space:</strong> Uygulama menüsü (Paint ve Görev Yöneticisi dahil)</div><div>• <strong>Sağ tık:</strong> Masaüstü tema / duvar kâğıdı menüsü</div><div>• <strong>Terminal:</strong> <code>neofetch</code>, <code>ps</code>, <code>ipc-bench</code>, <code>theme obsidian</code></div><div>• <strong>Ayarlar:</strong> Kontrol Merkezi Hub ve 8 detay sekmesi</div></div>`,
    };
    const content = pages[state.browserUrl] || `<div class="text-sm font-semibold">Sayfa bulunamadı: ${esc(state.browserUrl)}</div>`;
    body.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-border);">
        <input id="br-url" type="text" value="${esc(state.browserUrl)}" class="flex-1 h-8 px-3 rounded-full text-xs border outline-none min-w-[140px]" style="background:var(--k-panel);border-color:var(--k-border);color:var(--k-text)"/>
        ${Object.keys(pages).map((u) => `<button type="button" data-br-go="${u}" class="px-2.5 h-7 rounded-full text-xs border cursor-pointer" style="background:${state.browserUrl === u ? "var(--k-accent)" : "var(--k-panel)"};color:${state.browserUrl === u ? "var(--k-on-accent)" : "var(--k-text)"};border-color:var(--k-border)">${u.replace("kaleos://", "")}</button>`).join("")}
      </div>
      <div class="flex-1 p-5 overflow-y-auto">${content}</div>`;
    $("br-url").addEventListener("keydown", (e) => { if (e.key === "Enter") { state.browserUrl = e.target.value.trim(); renderBrowserWindow(); } });
    body.querySelectorAll("[data-br-go]").forEach((b) => b.addEventListener("click", () => { state.browserUrl = b.dataset.brGo; renderBrowserWindow(); }));
  }

  function renderImagesWindow() {
    const body = $("win-body-images");
    if (!body) return;
    body.innerHTML = `<div class="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 overflow-y-auto flex-1">${WALLPAPERS.map((w) => `
      <div class="rounded-xl border overflow-hidden flex flex-col" style="background:var(--k-field);border-color:${state.wallpaper === w.id ? "var(--k-accent)" : "var(--k-border)"}">
        <img src="${w.src}" alt="${esc(w.name)}" class="w-full h-36 object-cover"/>
        <div class="p-2.5 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold truncate">${esc(w.name)}</span>
          <button type="button" data-img-wp="${w.id}" class="px-2.5 h-7 rounded-lg text-xs font-semibold cursor-pointer" style="background:${state.wallpaper === w.id ? "var(--k-turkuaz)" : "var(--k-accent)"};color:#fff">${state.wallpaper === w.id ? "Etkin" : "Duvar Kâğıdı Yap"}</button>
        </div>
      </div>`).join("")}</div>`;
    body.querySelectorAll("[data-img-wp]").forEach((b) => b.addEventListener("click", () => { applyWallpaper(b.dataset.imgWp); toast("Duvar kâğıdı uygulandı."); }));
  }

  function renderMusicWindow() {
    const body = $("win-body-music");
    if (!body) return;
    const trk = MUSIC_TRACKS[state.musicTrack];
    body.innerHTML = `<div class="p-4 flex flex-col gap-4 flex-1 overflow-y-auto">
      <div class="flex items-center gap-4">
        <div class="music-cover" style="width:92px;height:92px;"></div>
        <div class="flex-1 min-w-0">
          <div class="text-lg font-bold truncate">${esc(trk.title)}</div>
          <div class="text-xs" style="color:var(--k-sub)">${esc(trk.artist)} · ${fmtMMSS(state.musicPos)} / ${fmtMMSS(trk.dur)}</div>
          <input id="mu-seek" type="range" min="0" max="${trk.dur}" value="${state.musicPos}" class="kale-slider w-full mt-3"/>
          <div class="flex items-center gap-3 mt-2.5">
            <button id="mu-prev" type="button" class="px-3 h-8 rounded-lg border text-xs cursor-pointer" style="background:var(--k-field);border-color:var(--k-border)">⏮ Önceki</button>
            <button id="mu-play" type="button" class="px-4 h-8 rounded-lg text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">${state.musicPlaying ? "Duraklat" : "Çal"}</button>
            <button id="mu-next" type="button" class="px-3 h-8 rounded-lg border text-xs cursor-pointer" style="background:var(--k-field);border-color:var(--k-border)">Sonraki ⏭</button>
          </div>
        </div>
      </div>
      <div class="space-y-1.5">${MUSIC_TRACKS.map((m, i) => `
        <button type="button" data-mu-idx="${i}" class="w-full flex justify-between px-3 py-2.5 rounded-xl border text-xs cursor-pointer" style="background:${i === state.musicTrack ? "var(--k-accent-soft)" : "var(--k-field)"};border-color:${i === state.musicTrack ? "var(--k-accent-border)" : "var(--k-border)"}">
          <span class="font-semibold">${esc(m.title)} — <span style="color:var(--k-sub)">${esc(m.artist)}</span></span><span class="font-mono">${fmtMMSS(m.dur)}</span>
        </button>`).join("")}</div></div>`;
    $("mu-play").addEventListener("click", () => { state.musicPlaying = !state.musicPlaying; syncHud(); renderMusicWindow(); });
    $("mu-prev").addEventListener("click", () => { state.musicTrack = (state.musicTrack + MUSIC_TRACKS.length - 1) % MUSIC_TRACKS.length; state.musicPos = 0; syncHud(); renderMusicWindow(); });
    $("mu-next").addEventListener("click", () => { state.musicTrack = (state.musicTrack + 1) % MUSIC_TRACKS.length; state.musicPos = 0; syncHud(); renderMusicWindow(); });
    $("mu-seek").addEventListener("input", (e) => { state.musicPos = Number(e.target.value); syncHud(); });
    body.querySelectorAll("[data-mu-idx]").forEach((b) => b.addEventListener("click", () => { state.musicTrack = Number(b.dataset.muIdx); state.musicPos = 0; state.musicPlaying = true; syncHud(); renderMusicWindow(); }));
  }

  function renderVideoWindow() {
    const body = $("win-body-video");
    if (!body) return;
    stopAppAnim("video");
    body.innerHTML = `<div class="flex-1 flex flex-col p-3 gap-2.5">
      <canvas id="vid-cv" width="580" height="310" class="w-full flex-1 rounded-xl border" style="background:#101522;border-color:var(--k-border);"></canvas>
      <div class="flex items-center gap-3">
        <button id="vid-play" type="button" class="px-3.5 h-8 rounded-lg text-xs font-semibold cursor-pointer" style="background:var(--k-accent);color:var(--k-on-accent)">${state.videoPlaying ? "Duraklat" : "Oynat"}</button>
        <input id="vid-seek" type="range" min="0" max="100" value="${Math.round(state.videoProg)}" class="kale-slider flex-1"/>
        <span class="text-xs font-mono" style="color:var(--k-sub)">KaleCinema Demo</span>
      </div></div>`;
    $("vid-play").addEventListener("click", () => { state.videoPlaying = !state.videoPlaying; $("vid-play").textContent = state.videoPlaying ? "Duraklat" : "Oynat"; });
    $("vid-seek").addEventListener("input", (e) => { state.videoProg = Number(e.target.value); });
    const cv = $("vid-cv"), ctx = cv.getContext("2d");
    let t = state.videoProg * 0.4;
    const draw = () => {
      if (!$("vid-cv")) return;
      if (state.videoPlaying) { t += 0.03; state.videoProg = (state.videoProg + 0.08) % 100; if ($("vid-seek")) $("vid-seek").value = String(Math.round(state.videoProg)); }
      const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
      g.addColorStop(0, "#1d263b"); g.addColorStop(0.55, "#7e3c3c"); g.addColorStop(1, "#e8a581");
      ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
      const sx = cv.width * 0.5 + Math.sin(t * 0.5) * 90;
      const sy = 155 + Math.cos(t * 0.4) * 24;
      ctx.beginPath(); ctx.arc(sx, sy, 48, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,244,224,0.86)"; ctx.fill();
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath(); ctx.moveTo(0, cv.height);
        for (let x = 0; x <= cv.width; x += 20) {
          const y = 210 + layer * 28 + Math.sin(x * 0.012 + t * (0.6 + layer * 0.2) + layer) * (20 - layer * 3);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(cv.width, cv.height); ctx.closePath();
        ctx.fillStyle = ["rgba(43,52,82,0.55)", "rgba(31,42,68,0.75)", "rgba(20,27,46,0.92)"][layer]; ctx.fill();
      }
      ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.font = "600 13px sans-serif"; ctx.fillText("KALEOS KaleCinema · Şafak Demoları (60 FPS)", 16, 26);
      animTimers.video = requestAnimationFrame(draw);
    };
    draw();
  }

  function renderCameraWindow() {
    const body = $("win-body-camera");
    if (!body) return;
    stopAppAnim("camera");
    const filters = [{ id: "normal", n: "Normal" }, { id: "gray", n: "Gri Ton" }, { id: "night", n: "Gece Görüşü" }, { id: "edge", n: "Kenar" }];
    body.innerHTML = `<div class="flex-1 flex flex-col p-3 gap-2.5">
      <canvas id="cam-cv" width="540" height="330" class="w-full flex-1 rounded-xl border" style="background:#111;border-color:var(--k-border)"></canvas>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-semibold" style="color:var(--k-sub)">Zero-FPU ISP Test Deseni</span>
        <div class="flex flex-wrap gap-1.5">${filters.map((f) => `<button type="button" data-cam-f="${f.id}" class="px-2.5 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.camFilter === f.id ? "var(--k-accent)" : "var(--k-field)"};color:${state.camFilter === f.id ? "var(--k-on-accent)" : "var(--k-text)"};border-color:var(--k-border)">${f.n}</button>`).join("")}</div>
      </div></div>`;
    body.querySelectorAll("[data-cam-f]").forEach((b) => b.addEventListener("click", () => { state.camFilter = b.dataset.camF; renderCameraWindow(); }));
    const cv = $("cam-cv"), ctx = cv.getContext("2d");
    let t = 0;
    const draw = () => {
      if (!$("cam-cv")) return;
      t += 0.04;
      const bars = ["#e2e8f0", "#facc15", "#22d3ee", "#34d399", "#e879f9", "#f87171", "#3b82f6"];
      const bw = cv.width / bars.length;
      bars.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(i * bw, 0, bw + 1, cv.height); });
      ctx.fillStyle = "rgba(15,23,42,0.55)"; ctx.fillRect(0, cv.height - 46, cv.width, 46);
      ctx.beginPath(); ctx.arc(cv.width / 2 + Math.sin(t) * 110, 150 + Math.cos(t * 1.4) * 50, 34, 0, Math.PI * 2);
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "600 13px monospace";
      ctx.fillText(`ISP: ${state.camFilter.toUpperCase()}  |  MIPI CSI-2 SIM  |  ${new Date().toLocaleTimeString("tr-TR")}`, 16, cv.height - 18);
      if (state.camFilter === "gray") cv.style.filter = "grayscale(100%)";
      else if (state.camFilter === "night") cv.style.filter = "sepia(100%) hue-rotate(85deg) saturate(260%) brightness(0.9)";
      else if (state.camFilter === "edge") cv.style.filter = "invert(100%) grayscale(100%) contrast(220%)";
      else cv.style.filter = "none";
      animTimers.camera = requestAnimationFrame(draw);
    };
    draw();
  }

  function renderV3dWindow() {
    const body = $("win-body-v3d");
    if (!body) return;
    stopAppAnim("v3d");
    body.innerHTML = `<div class="flex-1 flex flex-col p-3 gap-2.5">
      <canvas id="v3d-cv" width="560" height="330" class="w-full flex-1 rounded-xl border" style="background:#0f1420;border-color:var(--k-border)"></canvas>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex gap-1.5">${[["cube", "Küp"], ["pyramid", "Piramit"], ["octa", "Kristal"]].map(([id, n]) => `<button type="button" data-v3d-s="${id}" class="px-3 h-7 rounded-lg text-xs border cursor-pointer" style="background:${state.v3dShape === id ? "var(--k-accent)" : "var(--k-field)"};color:${state.v3dShape === id ? "var(--k-on-accent)" : "var(--k-text)"};border-color:var(--k-border)">${n}</button>`).join("")}</div>
        <label class="flex items-center gap-2 text-xs" style="color:var(--k-sub)">Hız <input id="v3d-spd" type="range" min="0" max="3" step="0.2" value="${state.v3dSpeed}" class="kale-slider w-24"/></label>
      </div></div>`;
    body.querySelectorAll("[data-v3d-s]").forEach((b) => b.addEventListener("click", () => { state.v3dShape = b.dataset.v3dS; renderV3dWindow(); }));
    $("v3d-spd").addEventListener("input", (e) => { state.v3dSpeed = Number(e.target.value); });
    const cv = $("v3d-cv"), ctx = cv.getContext("2d");
    let ang = 0;
    const shapes = {
      cube: { v: [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]], e: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]] },
      pyramid: { v: [[0,-1.3,0],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]], e: [[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]] },
      octa: { v: [[0,-1.4,0],[0,1.4,0],[-1.1,0,0],[1.1,0,0],[0,0,-1.1],[0,0,1.1]], e: [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]] },
    };
    const draw = () => {
      if (!$("v3d-cv")) return;
      ang += 0.018 * state.v3dSpeed;
      ctx.fillStyle = "#0f1420"; ctx.fillRect(0, 0, cv.width, cv.height);
      const s = shapes[state.v3dShape] || shapes.cube;
      const proj = s.v.map(([x, y, z]) => {
        const rx = x * Math.cos(ang) - z * Math.sin(ang);
        const rz = x * Math.sin(ang) + z * Math.cos(ang);
        const ry = y * Math.cos(ang * 0.6) - rz * Math.sin(ang * 0.6);
        const rz2 = y * Math.sin(ang * 0.6) + rz * Math.cos(ang * 0.6) + 3.8;
        const sc = 240 / rz2;
        return [cv.width / 2 + rx * sc, cv.height / 2 + ry * sc];
      });
      ctx.strokeStyle = "#5ed6cd"; ctx.lineWidth = 2.2;
      s.e.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(proj[a][0], proj[a][1]); ctx.lineTo(proj[b][0], proj[b][1]); ctx.stroke(); });
      ctx.fillStyle = "#cf5b3a";
      proj.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = "#94a3b8"; ctx.font = "12px monospace"; ctx.fillText("VideoCore VI V3D 4.2 · Wireframe Önizleme", 14, 22);
      animTimers.v3d = requestAnimationFrame(draw);
    };
    draw();
  }

  function renderPaintWindow() {
    const body = $("win-body-paint");
    if (!body) return;
    const cols = ["#cf5b3a", "#2b3452", "#1f7f86", "#5f6ba0", "#e11d48", "#16a34a", "#f59e0b", "#ffffff"];
    body.innerHTML = `<div class="flex-1 flex flex-col">
      <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b" style="background:var(--k-sidebar);border-color:var(--k-border);">
        <div class="flex items-center gap-1.5">${cols.map((c) => `<button type="button" data-pcol="${c}" class="w-6 h-6 rounded-full border-2 cursor-pointer" style="background:${c};border-color:${state.paintColor === c ? "var(--k-accent)" : "var(--k-border)"}"></button>`).join("")}</div>
        <div class="flex items-center gap-2 text-xs">Kalınlık <input id="p-sz" type="range" min="1" max="20" value="${state.paintSize}" class="kale-slider w-20"/><button id="p-clr" type="button" class="px-2.5 h-7 rounded-lg border cursor-pointer" style="background:var(--k-panel);border-color:var(--k-border)">Temizle</button></div>
      </div>
      <canvas id="paint-cv" width="640" height="390" class="flex-1 w-full bg-white cursor-crosshair"></canvas></div>`;
    const cv = $("paint-cv"), ctx = cv.getContext("2d");
    ctx.fillStyle = "#fffaf3"; ctx.fillRect(0, 0, cv.width, cv.height);
    let drawing = false;
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)]; };
    cv.addEventListener("pointerdown", (e) => { drawing = true; const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => { if (!drawing) return; const [x, y] = pos(e); ctx.lineWidth = state.paintSize; ctx.lineCap = "round"; ctx.strokeStyle = state.paintColor; ctx.lineTo(x, y); ctx.stroke(); });
    cv.addEventListener("pointerup", () => { drawing = false; });
    body.querySelectorAll("[data-pcol]").forEach((b) => b.addEventListener("click", () => { state.paintColor = b.dataset.pcol; body.querySelectorAll("[data-pcol]").forEach((x) => x.style.borderColor = x === b ? "var(--k-accent)" : "var(--k-border)"); }));
    $("p-sz").addEventListener("input", (e) => { state.paintSize = Number(e.target.value); });
    $("p-clr").addEventListener("click", () => { ctx.fillStyle = "#fffaf3"; ctx.fillRect(0, 0, cv.width, cv.height); });
  }

  // ------------------------------------------------------------------
  // Açılış, Döngü & Global Olaylar
  // ------------------------------------------------------------------
  function runBootSplash() {
    const sp = $("boot-splash"), fill = $("boot-bar-fill"), st = $("boot-stage");
    sp.classList.remove("hidden-splash"); fill.style.width = "10%";
    const steps = [[200, "34%", "service_registry (PID 1) hazır…"], [520, "66%", "gpu_service (PID 6) 1920×1080…"], [840, "94%", "kale_shell (PID 10) Şafak masaüstü…"], [1080, "100%", "Hazır."]];
    const ts = steps.map(([ms, p, t]) => setTimeout(() => { fill.style.width = p; st.textContent = t; }, ms));
    const end = setTimeout(() => sp.classList.add("hidden-splash"), 1220);
    $("boot-skip").onclick = () => { ts.forEach(clearTimeout); clearTimeout(end); sp.classList.add("hidden-splash"); };
  }

  function init() {
    renderDesktopShortcuts();
    renderCalendar();
    renderQuickPanel();
    renderDock();
    syncHud();
    applyBrightness(state.brightness);

    // Calendar controls & card close
    $("cal-prev").addEventListener("click", () => { state.calOffset--; renderCalendar(); });
    $("cal-next").addEventListener("click", () => { state.calOffset++; renderCalendar(); });
    document.querySelectorAll("[data-close-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.closeCard;
        state.cards[k] = false;
        syncHud();
        if (state.windows.settings && state.settingsTab === 4) renderSettingsWindow();
        toast("Kart kapatıldı (Ayarlar → Kişiselleştirme'den geri açabilirsiniz)");
      });
    });

    // Music card controls
    $("music-prev").addEventListener("click", () => { state.musicTrack = (state.musicTrack + MUSIC_TRACKS.length - 1) % MUSIC_TRACKS.length; state.musicPos = 0; syncHud(); if (state.windows.music) renderMusicWindow(); });
    $("music-next").addEventListener("click", () => { state.musicTrack = (state.musicTrack + 1) % MUSIC_TRACKS.length; state.musicPos = 0; syncHud(); if (state.windows.music) renderMusicWindow(); });
    $("music-toggle").addEventListener("click", () => { state.musicPlaying = !state.musicPlaying; syncHud(); if (state.windows.music) renderMusicWindow(); });

    // Status Pill -> Quick Settings & Power Confirm
    $("pill-main-btn").addEventListener("click", (e) => { e.stopPropagation(); toggleOverlay("quick-panel"); });
    $("pill-power-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.pillConfirm) { state.pillConfirm = false; clearTimeout(pillTimer); syncHud(); runBootSplash(); return; }
      state.pillConfirm = true; syncHud();
      clearTimeout(pillTimer);
      pillTimer = setTimeout(() => { state.pillConfirm = false; syncHud(); }, 4000);
    });
    $("pill-confirm-btn").addEventListener("click", (e) => { e.stopPropagation(); state.pillConfirm = false; clearTimeout(pillTimer); syncHud(); runBootSplash(); });

    $("quick-open-settings").addEventListener("click", () => { closeOverlays(); state.settingsTab = 0; openApp("settings"); });
    $("quick-vol-slider").addEventListener("input", (e) => { state.volume = Number(e.target.value); syncHud(); });
    $("quick-bright-slider").addEventListener("input", (e) => applyBrightness(e.target.value));
    $("launcher-search").addEventListener("input", (e) => renderLauncher(e.target.value));

    // Context menu
    $("desktop").addEventListener("contextmenu", (e) => {
      if (e.target.closest(".k-win, .dock, .safak-overlay, .safak-card")) return;
      e.preventDefault(); closeOverlays();
      const m = $("ctx-menu");
      m.style.left = `${Math.min(window.innerWidth - 240, e.clientX)}px`;
      m.style.top = `${Math.min(window.innerHeight - 280, e.clientY)}px`;
      m.classList.remove("hidden");
    });
    $("ctx-menu").querySelectorAll("[data-ctx]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.ctx; closeOverlays();
      if (a === "settings") { state.settingsTab = 0; openApp("settings"); }
      else if (a === "terminal") openApp("terminal");
      else if (a === "images") openApp("images");
      else if (a === "wallpaper") { const i = (WALLPAPERS.findIndex((w) => w.id === state.wallpaper) + 1) % WALLPAPERS.length; applyWallpaper(WALLPAPERS[i].id); toast(`Duvar kâğıdı: ${WALLPAPERS[i].name}`); }
      else if (a === "restore-cards") { state.cards = { calendar: true, system: true, music: true }; syncHud(); toast("Tüm kartlar açıldı"); }
      else if (a.startsWith("theme-")) { applyTheme(a.replace("theme-", "")); toast(`Tema: ${THEMES[state.theme].full}`); }
    }));

    document.addEventListener("click", (e) => { if (!e.target.closest(".safak-overlay, #status-pill, #dock-launcher-btn")) closeOverlays(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOverlays();
      else if (e.altKey && e.code === "Space") { e.preventDefault(); toggleOverlay("launcher-menu"); if (!$("launcher-menu").classList.contains("hidden")) { renderLauncher(""); $("launcher-search").focus(); } }
      else if (state.focusedId === "calc" && !e.target.closest("input, textarea")) {
        const m = { "/": "÷", "*": "×", "Enter": "=", "c": "C", "C": "C" };
        const k = m[e.key] || e.key;
        if (["0","1","2","3","4","5","6","7","8","9","+","-","×","÷",".","%","=","C"].includes(k)) handleCalcKey(k);
      }
    });
    window.addEventListener("resize", () => { renderDock(); updatePillPosition(); });

    setInterval(() => {
      state.uptimeSec++;
      state.cores = state.cores.map((c) => Math.max(8, Math.min(82, c + Math.floor(Math.random() * 7) - 3)));
      const target = state.fanOn ? 46.5 + Math.random() * 1.4 : 55.8 + Math.random() * 2.0;
      state.tempC += (target - state.tempC) * 0.22;
      state.tempHistory.push(state.tempC);
      if (state.tempHistory.length > 18) state.tempHistory.shift();
      if (state.musicPlaying) {
        const dur = MUSIC_TRACKS[state.musicTrack].dur;
        state.musicPos++;
        if (state.musicPos >= dur) { state.musicPos = 0; state.musicTrack = (state.musicTrack + 1) % MUSIC_TRACKS.length; }
        if (state.windows.music && !state.windows.music.minimized) renderMusicWindow();
      }
      syncHud();
      if (state.windows.taskmgr && !state.windows.taskmgr.minimized) renderTaskmgrWindow();
    }, 1000);

    // Açılışta saf RPi4 Şafak masaüstü tertemiz görünür (pencere açık gelmez)
    runBootSplash();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
