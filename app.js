const app = document.querySelector("#app-main");
const drawerRoot = document.querySelector("#drawer-root");
const toast = document.querySelector("#toast");

const categories = [
  { id: "popular", label: "Populer", icon: "crown" },
  { id: "slot", label: "Slot", icon: "slot" },
  { id: "casino", label: "Live Casino", icon: "roulette" },
  { id: "sports", label: "Olahraga", icon: "ball" },
  { id: "poker", label: "Poker", icon: "cards" },
  { id: "egame", label: "E-Game", icon: "gamepad" }
];

const games = [
  { id: "dragon-gold", title: "Dragon's Gold", category: "slot", tag: "HOT", icon: "dragon", tone: "dragon" },
  { id: "thunder-king", title: "Thunder King", category: "slot", tag: "NEW", icon: "storm", tone: "thunder" },
  { id: "crown-queen", title: "Crown Queen", category: "casino", tag: "HOT", icon: "queen", tone: "queen" },
  { id: "golden-wheel", title: "Golden Wheel", category: "casino", tag: "", icon: "roulette", tone: "wheel" },
  { id: "goal-rush", title: "Goal Rush", category: "sports", tag: "LIVE", icon: "ball", tone: "goal" },
  { id: "royal-poker", title: "Royal Poker", category: "poker", tag: "", icon: "cards", tone: "poker" },
  { id: "neon-arena", title: "Neon Arena", category: "egame", tag: "NEW", icon: "gamepad", tone: "neon" },
  { id: "lucky-seven", title: "Lucky Seven", category: "slot", tag: "", icon: "slot", tone: "seven" }
];

const promotions = [
  { id: "welcome", label: "ANGGOTA BARU", title: "Bonus Selamat Datang", detail: "Informasi bonus anggota baru akan ditampilkan setelah layanan promosi terhubung.", icon: "sparkle", tone: "red" },
  { id: "daily", label: "SETIAP HARI", title: "Hadiah Harian", detail: "Cek informasi dan ketentuan promosi harian di sini.", icon: "gift", tone: "gold" },
  { id: "weekend", label: "AKHIR PEKAN", title: "Promo Akhir Pekan", detail: "Promo akhir pekan akan diumumkan melalui halaman ini.", icon: "crown", tone: "purple" }
];

let currentRoute = { page: "home", value: "" };
let toastTimer;

function routeFromHash() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  return { page: parts[0] || "home", value: parts[1] || "" };
}

function navigate(page, value = "") {
  const path = value ? `#/${page}/${encodeURIComponent(value)}` : `#/${page}`;
  if (window.location.hash !== path) history.pushState({}, "", path);
  currentRoute = { page, value };
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function svgIcon(name, className = "") {
  return `<svg class="${className}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="assets/icons.svg#${name}"></use></svg>`;
}

function gameCard(game) {
  return `
    <article class="game-card">
      <button class="game-art ${game.tone}" type="button" data-game="${game.id}" aria-label="Buka ${game.title}">
        ${game.tag ? `<span class="game-tag">${game.tag}</span>` : ""}
        <span class="game-art-icon">${svgIcon(game.icon, "game-illustration")}</span>
        <span class="play-mark" aria-hidden="true">▶</span>
      </button>
      <div class="game-meta">
        <div><h3>${game.title}</h3><p>Permainan demo</p></div>
        <button class="more-button" type="button" data-game="${game.id}" aria-label="Detail ${game.title}">›</button>
      </div>
    </article>`;
}

function pageHeading(eyebrow, title, description = "") {
  return `
    <div class="page-heading">
      <p class="section-kicker">${eyebrow}</p>
      <h1>${title}</h1>
      ${description ? `<p class="page-description">${description}</p>` : ""}
    </div>`;
}

function renderHome() {
  const featuredGames = games.slice(0, 3);
  return `
    <section class="hero-banner">
      <div class="hero-copy">
        <p class="hero-kicker"><span>${svgIcon("sparkle", "kicker-illustration")}</span> WELCOME OFFER · 18+</p>
        <h1><small>BONUS</small><em>NEW MEMBER</em><strong>100%</strong></h1>
        <p class="hero-caption">Penawaran khusus untuk member baru.</p>
        <button class="gold-button" type="button" data-route="promotions">Lihat Promosi <span>→</span></button>
        <p class="hero-disclaimer">Contoh tampilan promo · syarat menunggu konfirmasi</p>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="hero-halo"></div>
        <div class="hero-crown">${svgIcon("crown", "hero-crown-illustration")}</div>
        <div class="hero-reels"><span>7</span><span>7</span><span>7</span></div>
        <div class="hero-coins">✦　✧　✦</div>
        <span class="hero-spark hero-spark-one">${svgIcon("sparkle", "hero-spark-illustration")}</span>
        <span class="hero-spark hero-spark-two">${svgIcon("sparkle", "hero-spark-illustration")}</span>
      </div>
      <div class="hero-pagination" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </section>

    <section class="quick-actions" aria-label="Akun">
      <button class="primary-action" type="button" data-route="register"><span aria-hidden="true">${svgIcon("user-plus", "action-illustration")}</span> Daftar Sekarang</button>
      <button class="secondary-action" type="button" data-route="login"><span aria-hidden="true">${svgIcon("login", "action-illustration")}</span> Masuk</button>
    </section>

    <section class="jackpot-card">
      <div class="jackpot-emblem">${svgIcon("crown", "jackpot-crown")}<strong>JACKPOT</strong><small>PROGRESIF</small></div>
      <div class="jackpot-value"><small>INFO JACKPOT</small><strong>MENUNGGU DATA</strong></div>
      <span class="jackpot-spark" aria-hidden="true">${svgIcon("sparkle", "jackpot-spark-illustration")}</span>
    </section>

    <section class="content-section">
      <div class="section-title"><h2>Kategori</h2><span class="title-mark"></span></div>
      <div class="category-grid">
        ${categories.map((category, index) => `
          <button class="category-card ${index === 0 ? "selected" : ""}" type="button" data-category="${category.id}">
            <span class="category-icon">${svgIcon(category.icon, "category-illustration")}</span>
            <span>${category.label}</span>
          </button>`).join("")}
      </div>
    </section>

    <section class="content-section">
      <div class="section-title section-title-link">
        <h2>Game Populer</h2>
        <button type="button" data-route="games">Lihat Semua <span>→</span></button>
      </div>
      <div class="game-grid home-game-grid">${featuredGames.map(gameCard).join("")}</div>
    </section>

    <section class="promo-strip">
      <div><span class="promo-icon">${svgIcon("sparkle", "promo-illustration")}</span><div><strong>Promosi terbaru</strong><p>Lihat informasi dan ketentuan yang tersedia</p></div></div>
      <button type="button" data-route="promotions" aria-label="Buka promosi">→</button>
    </section>
    <p class="responsible-note">18+ · Bermain dengan bijak. Fitur akun dan transaksi menunggu koneksi layanan.</p>`;
}

function renderGames(category = "") {
  const selected = categories.find(item => item.id === category);
  const filtered = category && category !== "popular"
    ? games.filter(game => game.category === category)
    : games;
  return `
    ${pageHeading("JELAJAHI", selected ? selected.label : "Semua Permainan", "Pilih kategori dan lihat koleksi permainan yang tersedia.")}
    <div class="filter-row">
      ${categories.map(item => `<button class="filter-chip ${item.id === (category || "popular") ? "active" : ""}" type="button" data-category="${item.id}">${svgIcon(item.icon, "filter-illustration")} <span>${item.label}</span></button>`).join("")}
    </div>
    <div class="game-grid">${filtered.length ? filtered.map(gameCard).join("") : `<div class="empty-state"><span>${svgIcon("sparkle", "empty-illustration")}</span><h2>Belum ada permainan</h2><p>Kategori ini belum memiliki permainan.</p></div>`}</div>
    <p class="responsible-note">Permainan hanya dapat dibuka setelah integrasi provider tersedia.</p>`;
}

function renderPromotions() {
  return `
    ${pageHeading("INFORMASI", "Promosi", "Lihat pengumuman dan ketentuan promosi.")}
    <div class="promotion-list">
      ${promotions.map(promo => `
        <article class="promotion-card ${promo.tone}">
          <div class="promotion-art"><span>${svgIcon(promo.icon, "promotion-illustration")}</span><small>${promo.label}</small></div>
          <div class="promotion-content"><p class="section-kicker">${promo.label}</p><h2>${promo.title}</h2><p>${promo.detail}</p>
            <button type="button" class="outline-button" data-promo="${promo.id}">Lihat Detail <span>→</span></button>
          </div>
        </article>`).join("")}
    </div>`;
}

function renderPromotionDetail(id) {
  const promo = promotions.find(item => item.id === id);
  if (!promo) return renderNotFound();
  return `
    <button class="back-link" type="button" data-route="promotions">← Kembali ke Promosi</button>
    <article class="detail-panel ${promo.tone}">
      <div class="detail-art">${svgIcon(promo.icon, "detail-illustration")}</div>
      <p class="section-kicker">${promo.label}</p>
      <h1>${promo.title}</h1>
      <p>${promo.detail}</p>
      <div class="notice-box">Informasi promosi dan proses klaim belum terhubung ke layanan backend.</div>
      <button class="gold-button" type="button" data-action="pending">Informasi Klaim <span>→</span></button>
    </article>`;
}

function renderBanking(tab = "deposit") {
  const tabs = [
    { id: "deposit", label: "Deposit" },
    { id: "withdraw", label: "Withdraw" },
    { id: "history", label: "Riwayat" }
  ];
  const body = tab === "history"
    ? `<div class="empty-state"><span>▤</span><h2>Belum ada riwayat</h2><p>Riwayat transaksi akan muncul setelah layanan banking terhubung.</p></div>`
    : `<form class="service-form" data-form="banking">
        <label for="bank-amount">Jumlah ${tab === "deposit" ? "deposit" : "withdraw"}</label>
        <div class="input-wrap"><span>Rp</span><input id="bank-amount" name="amount" inputmode="numeric" placeholder="Masukkan jumlah" required></div>
        <label for="bank-method">Metode</label>
        <select id="bank-method" name="method" required><option value="">Pilih metode</option><option>Transfer bank</option><option>E-wallet</option></select>
        <button class="primary-action full-width" type="submit">Lanjutkan ${tab === "deposit" ? "Deposit" : "Withdraw"} <span>→</span></button>
        <p class="form-note">Transaksi belum diproses. Integrasi backend banking belum tersedia.</p>
      </form>`;
  return `
    ${pageHeading("AKUN", "Banking", "Kelola informasi deposit, withdraw, dan riwayat.")}
    <div class="tab-row">${tabs.map(item => `<button class="tab-button ${tab === item.id ? "active" : ""}" type="button" data-banktab="${item.id}">${item.label}</button>`).join("")}</div>
    <section class="panel banking-panel">${body}</section>`;
}

function renderAccount() {
  return `
    ${pageHeading("AREA MEMBER", "Akun", "Masuk atau buat akun untuk mengakses fitur member.")}
    <section class="account-panel">
      <div class="account-avatar">${svgIcon("user", "account-illustration")}</div>
      <h2>Selamat datang</h2>
      <p>Silakan masuk atau daftar. Layanan akun menunggu koneksi backend.</p>
      <button class="primary-action full-width" type="button" data-route="login">Masuk</button>
      <button class="secondary-action full-width" type="button" data-route="register">Buat Akun</button>
    </section>
    <button class="help-row" type="button" data-route="support"><span>Butuh bantuan?</span><b>→</b></button>`;
}

function renderAuth(mode) {
  const registering = mode === "register";
  return `
    <button class="back-link" type="button" data-route="account">← Kembali</button>
    ${pageHeading(registering ? "ANGGOTA BARU" : "AREA MEMBER", registering ? "Daftar Akun" : "Masuk", registering ? "Isi data untuk membuat akun." : "Masuk menggunakan akun yang terdaftar.")}
    <form class="service-form auth-form" data-form="${registering ? "register" : "login"}">
      ${registering ? `<label for="full-name">Nama</label><input id="full-name" name="name" autocomplete="name" placeholder="Nama lengkap" required>` : ""}
      <label for="username">Username</label><input id="username" name="username" autocomplete="username" placeholder="Masukkan username" required>
      ${registering ? `<label for="phone">Nomor telepon</label><input id="phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx" required>` : ""}
      <label for="password">Password</label><input id="password" name="password" type="password" autocomplete="${registering ? "new-password" : "current-password"}" placeholder="Masukkan password" required>
      <button class="primary-action full-width" type="submit">${registering ? "Daftar" : "Masuk"} <span>→</span></button>
      <p class="form-note">Form belum mengirim atau menyimpan data. API akun belum terhubung.</p>
      <button class="text-button" type="button" data-route="${registering ? "login" : "register"}">${registering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}</button>
    </form>`;
}

function renderGameDetail(id) {
  const game = games.find(item => item.id === id);
  if (!game) return renderNotFound();
  return `
    <button class="back-link" type="button" data-route="games">← Kembali ke Permainan</button>
    <section class="game-detail">
      <div class="game-detail-art ${game.tone}"><span>${svgIcon(game.icon, "detail-game-illustration")}</span></div>
      <p class="section-kicker">${game.category.toUpperCase()} ${game.tag ? `· ${game.tag}` : ""}</p>
      <h1>${game.title}</h1>
      <p>Informasi permainan. Provider belum terhubung, sehingga permainan belum dapat dijalankan.</p>
      <button class="gold-button" type="button" data-action="pending">Buka Permainan <span>→</span></button>
    </section>`;
}

function renderSupport() {
  return `
    ${pageHeading("PUSAT BANTUAN", "Bantuan", "Pilih topik untuk melihat informasi.")}
    <div class="support-list">
      <details class="faq-item"><summary>Bagaimana cara membuat akun?</summary><p>Gunakan menu Akun lalu pilih Daftar. Pengiriman formulir belum aktif hingga API akun terhubung.</p></details>
      <details class="faq-item"><summary>Bagaimana cara deposit atau withdraw?</summary><p>Menu Banking menampilkan formulir demo. Transaksi nyata belum tersedia.</p></details>
      <details class="faq-item"><summary>Bagaimana cara menghubungi dukungan?</summary><p>Saluran dukungan belum dikonfigurasi.</p></details>
    </div>
    <button class="secondary-action full-width" type="button" data-action="pending">Hubungi Dukungan</button>`;
}

function renderNotifications() {
  return `
    ${pageHeading("PEMBARUAN", "Notifikasi", "Pengumuman dan aktivitas akun.")}
    <div class="empty-state panel"><span>${svgIcon("bell", "empty-illustration")}</span><h2>Belum ada notifikasi</h2><p>Notifikasi akan muncul di halaman ini setelah layanan terhubung.</p></div>`;
}

function renderNotFound() {
  return `<div class="empty-state panel"><span>?</span><h1>Halaman tidak ditemukan</h1><button class="gold-button" type="button" data-route="home">Kembali ke Beranda</button></div>`;
}

function render() {
  const { page, value } = currentRoute;
  let content;
  switch (page) {
    case "home": content = renderHome(); break;
    case "games": content = renderGames(); break;
    case "category": content = renderGames(value); break;
    case "promotions": content = renderPromotions(); break;
    case "promotion": content = renderPromotionDetail(value); break;
    case "banking": content = renderBanking(value || "deposit"); break;
    case "account": content = renderAccount(); break;
    case "login":
    case "register": content = renderAuth(page); break;
    case "game": content = renderGameDetail(value); break;
    case "support": content = renderSupport(); break;
    case "notifications": content = renderNotifications(); break;
    default: content = renderNotFound();
  }
  app.innerHTML = content;
  document.querySelectorAll("[data-nav]").forEach(button => {
    const active = page === button.dataset.nav
      || (button.dataset.nav === "games" && ["game", "category"].includes(page));
    button.classList.toggle("active", active);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3500);
}

function toggleDrawer(open) {
  if (!open) {
    drawerRoot.innerHTML = "";
    return;
  }
  drawerRoot.innerHTML = `
    <div class="drawer-backdrop" data-action="close-menu">
      <aside class="drawer" aria-label="Menu" onclick="event.stopPropagation()">
        <div class="drawer-heading"><span class="brand-name">HOKYBET<span>22</span></span><button type="button" class="icon-button" data-action="close-menu" aria-label="Tutup menu">×</button></div>
        <button type="button" data-route="home">${svgIcon("home", "drawer-icon")} <span>Beranda</span></button>
        <button type="button" data-route="games">${svgIcon("slot", "drawer-icon")} <span>Permainan</span></button>
        <button type="button" data-route="promotions">${svgIcon("gift", "drawer-icon")} <span>Promosi</span></button>
        <button type="button" data-route="banking">${svgIcon("bank", "drawer-icon")} <span>Banking</span></button>
        <button type="button" data-route="support">${svgIcon("headset", "drawer-icon")} <span>Bantuan</span></button>
        <p class="drawer-note">18+ · Bermain dengan bijak.</p>
      </aside>
    </div>`;
}

document.addEventListener("click", event => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    navigate(routeButton.dataset.route);
    toggleDrawer(false);
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    navigate("category", categoryButton.dataset.category);
    return;
  }

  const gameButton = event.target.closest("[data-game]");
  if (gameButton) {
    navigate("game", gameButton.dataset.game);
    return;
  }

  const promoButton = event.target.closest("[data-promo]");
  if (promoButton) {
    navigate("promotion", promoButton.dataset.promo);
    return;
  }

  const bankTab = event.target.closest("[data-banktab]");
  if (bankTab) {
    navigate("banking", bankTab.dataset.banktab);
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "menu") toggleDrawer(true);
  if (action === "close-menu") toggleDrawer(false);
  if (action === "pending") showToast("Fitur ini menunggu dokumentasi dan koneksi backend.");
});

document.addEventListener("submit", event => {
  if (!event.target.matches("[data-form]")) return;
  event.preventDefault();
  showToast("Belum dikirim: koneksi API backend belum dikonfigurasi.");
});

window.addEventListener("popstate", () => {
  currentRoute = routeFromHash();
  render();
});

window.addEventListener("hashchange", () => {
  currentRoute = routeFromHash();
  render();
});

currentRoute = routeFromHash();
render();
