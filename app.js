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

const providers = [
  { initials: "PP", name: "Pragmatic Play" },
  { initials: "PG", name: "PG Soft" },
  { initials: "POP", name: "Pop Play" },
  { initials: "88", name: "Slot 88" },
  { initials: "AD", name: "Advant Play" },
  { initials: "AG", name: "PlayAce" }
];

let currentRoute = { page: "home", value: "" };
let toastTimer;

const defaultState = {
  account: null,
  balance: 0,
  transactions: [],
  notifications: [
    { id: 1, title: "Bonus anggota baru tersedia", text: "Syarat dan ketentuan promosi dapat dilihat di halaman Promosi.", read: false },
    { id: 2, title: "Selamat datang di Hokybet22", text: "Mode demo aktif. Semua saldo dan transaksi hanya bersifat simulasi.", read: false }
  ],
  favorites: [],
  claimedPromotions: []
};

function readState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem("hokybet22-demo") || "{}") };
  } catch {
    return { ...defaultState };
  }
}

let demoState = readState();

function saveState() {
  localStorage.setItem("hokybet22-demo", JSON.stringify(demoState));
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID").format(value);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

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
      <img class="reference-banner" src="assets/reference/full-reference.png" alt="Banner promosi Hokybet22">
    </section>

    <section class="quick-actions" aria-label="Akun">
      <button class="reference-action register-action" type="button" data-route="register" aria-label="Daftar Sekarang">
        <img src="assets/reference/register.png" alt="Daftar Sekarang">
      </button>
      <button class="reference-action login-action" type="button" data-route="login" aria-label="Masuk">
        <img src="assets/reference/login.png" alt="Masuk">
      </button>
    </section>

    <img class="reference-jackpot" src="assets/reference/jackpot.png" alt="Jackpot progresif IDR 14.581.253.140">

    <section class="content-section">
      <div class="section-title"><h2>Kategori</h2><span class="title-mark"></span></div>
      <div class="reference-category-wrap">
        <img class="reference-categories" src="assets/reference/categories.png" alt="Kategori permainan">
        <div class="category-hotspots" aria-label="Kategori">
          ${categories.map(category => `<button type="button" data-category="${category.id}" aria-label="${category.label}"></button>`).join("")}
        </div>
      </div>
    </section>

    <section class="content-section">
      <div class="section-title section-title-link">
        <h2>Game Populer</h2>
        <button type="button" data-route="games">Lihat Semua <span>→</span></button>
      </div>
      <div class="reference-game-wrap">
        <img class="reference-games" src="assets/reference/games.png" alt="Game populer">
        <div class="game-hotspots" aria-label="Permainan populer">
          ${featuredGames.map(game => `<button type="button" data-game="${game.id}" aria-label="${game.title}"></button>`).join("")}
        </div>
      </div>
    </section>

    <section class="content-section feature-section">
      <div class="section-title section-title-link">
        <h2>Togel <span class="section-status">DATA DEMO</span></h2>
        <button type="button" data-action="pending">Semua <span>→</span></button>
      </div>
      <div class="results-rail">
        ${[
          { name: "Macau", flag: "MO" },
          { name: "Singapore", flag: "SG" }
        ].map(result => `
          <article class="result-card">
            <div class="result-card-heading"><span class="result-country-mark">${result.flag}</span><strong>${result.name}</strong><small>DEMO</small></div>
            <strong class="result-placeholder">— — — —</strong>
            <p>Data hasil belum terhubung</p>
          </article>`).join("")}
      </div>
    </section>

    <section class="content-section feature-section">
      <div class="section-title section-title-link">
        <h2>Football <span class="section-status">STATUS</span></h2>
        <button type="button" data-action="pending">Semua <span>→</span></button>
      </div>
      <article class="football-empty">
        ${svgIcon("ball", "football-icon")}
        <div><strong>Belum ada pertandingan</strong><p>Jadwal pertandingan akan tampil setelah data resmi tersedia.</p></div>
      </article>
    </section>

    <section class="content-section feature-section">
      <div class="section-title section-title-link">
        <h2>Penyedia Game</h2>
        <span class="provider-caption">Koleksi demo</span>
      </div>
      <div class="provider-grid">
        ${providers.map(provider => `
          <button class="provider-card" type="button" data-action="pending">
            <span class="provider-mark">${provider.initials}</span>
            <strong>${provider.name}</strong>
            <span class="provider-arrow">›</span>
          </button>`).join("")}
      </div>
      <p class="responsible-note">Nama penyedia ditampilkan sebagai contoh. Integrasi provider belum tersedia.</p>
    </section>

`;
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
      <div class="promotion-terms">
        <h2>Ringkasan Ketentuan</h2>
        <ul><li>Hanya untuk akun demo yang terdaftar</li><li>Saldo bonus tidak dapat ditarik</li><li>Ketentuan lengkap mengikuti promosi resmi</li></ul>
      </div>
      <button class="gold-button" type="button" data-action="claim-promo" data-promo-id="${promo.id}" ${demoState.claimedPromotions.includes(promo.id) ? "disabled" : ""}>${demoState.claimedPromotions.includes(promo.id) ? "Sudah Diaktifkan" : "Aktivasi Demo"} <span>→</span></button>
    </article>`;
}

function renderBanking(tab = "deposit") {
  const tabs = [
    { id: "deposit", label: "Deposit" },
    { id: "withdraw", label: "Withdraw" },
    { id: "history", label: "Riwayat" }
  ];
  const body = tab === "history"
    ? `${demoState.transactions.length ? `
        <div class="transaction-list">
          ${demoState.transactions.map(item => `
            <article class="transaction-row">
              <div class="transaction-icon ${item.type.toLowerCase() === "withdraw" ? "out" : ""}">${item.type === "Withdraw" ? "↗" : "↙"}</div>
              <div class="transaction-main"><strong>${item.type}</strong><small>${item.id} · ${item.date}</small></div>
              <div class="transaction-amount"><strong>${item.type === "Withdraw" ? "-" : "+"} Rp ${formatRupiah(item.amount)}</strong><small>${item.status}</small></div>
            </article>`).join("")}
        </div>` : `<div class="empty-state"><span>▤</span><h2>Belum ada riwayat</h2><p>Riwayat transaksi akan muncul di sini.</p></div>`}`
    : `    <div class="balance-card"><span>Saldo simulasi</span><strong>Rp ${formatRupiah(demoState.balance)}</strong></div>
      <form class="service-form" data-form="banking" data-tab="${tab}">
        <label for="bank-amount">Jumlah ${tab === "deposit" ? "deposit" : "withdraw"}</label>
        <div class="input-wrap"><span>Rp</span><input id="bank-amount" name="amount" inputmode="numeric" placeholder="Masukkan jumlah" required></div>
        <label for="bank-method">Metode</label>
        <select id="bank-method" name="method" required><option value="">Pilih metode</option><option>Transfer bank</option><option>E-wallet</option></select>
        <button class="primary-action full-width" type="submit">${tab === "deposit" ? "Konfirmasi Deposit" : "Konfirmasi Withdraw"} <span>→</span></button>
        <p class="form-note">Simulasi lokal: saldo tidak memiliki nilai finansial dan tidak terhubung ke rekening.</p>
      </form>`;
  return `
    ${pageHeading("AKUN", "Banking", "Kelola informasi deposit, withdraw, dan riwayat.")}
    <div class="tab-row">${tabs.map(item => `<button class="tab-button ${tab === item.id ? "active" : ""}" type="button" data-banktab="${item.id}">${item.label}</button>`).join("")}</div>
    <section class="panel banking-panel">${body}</section>`;
}

function renderAccount() {
  if (demoState.account) {
    return `
      ${pageHeading("AREA MEMBER", "Akun Saya", "Kelola profil dan aktivitas demo Anda.")}
      <section class="account-panel profile-panel">
        <div class="account-avatar">${svgIcon("user", "account-illustration")}</div>
        <span class="verified-pill">Terverifikasi Demo</span>
        <h2>${escapeHTML(demoState.account.name)}</h2>
        <p>@${escapeHTML(demoState.account.username)}</p>
        <div class="profile-stats">
          <div><small>Saldo Demo</small><strong>Rp ${formatRupiah(demoState.balance)}</strong></div>
          <div><small>Favorit</small><strong>${demoState.favorites.length} game</strong></div>
        </div>
        <button class="primary-action full-width" type="button" data-route="banking">Kelola Banking</button>
        <button class="secondary-action full-width" type="button" data-action="logout">Keluar</button>
      </section>
      <button class="help-row" type="button" data-route="support"><span>Pusat bantuan</span><b>→</b></button>`;
  }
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
      <p class="form-note">Mode demo: data disimpan hanya pada perangkat ini.</p>
      <button class="text-button" type="button" data-route="${registering ? "login" : "register"}">${registering ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}</button>
    </form>`;
}

function renderGameDetail(id) {
  const game = games.find(item => item.id === id);
  if (!game) return renderNotFound();
  const favorite = demoState.favorites.includes(game.id);
  return `
    <button class="back-link" type="button" data-route="games">← Kembali ke Permainan</button>
    <section class="game-detail">
      <div class="game-detail-art ${game.tone}"><span>${svgIcon(game.icon, "detail-game-illustration")}</span></div>
      <p class="section-kicker">${game.category.toUpperCase()} ${game.tag ? `· ${game.tag}` : ""}</p>
      <h1>${game.title}</h1>
      <p>Halaman demo ini hanya menampilkan informasi permainan. Provider belum terhubung dan tidak ada saldo atau uang nyata yang digunakan.</p>
      <div class="game-detail-actions">
        <button class="gold-button" type="button" data-action="play-demo" data-game-id="${game.id}">Mainkan Demo <span>→</span></button>
        <button class="secondary-action favorite-button" type="button" data-action="favorite" data-game-id="${game.id}">${favorite ? "★ Favorit" : "☆ Tambah Favorit"}</button>
      </div>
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
  const unread = demoState.notifications.filter(item => !item.read).length;
  return `
    ${pageHeading("PEMBARUAN", "Notifikasi", unread ? `${unread} pemberitahuan belum dibaca.` : "Semua pemberitahuan sudah dibaca.")}
    ${unread ? `<button class="outline-button mark-read" type="button" data-action="read-notifications">Tandai semua sudah dibaca</button>` : ""}
    <div class="notification-list">
      ${demoState.notifications.map(item => `
        <article class="notification-card ${item.read ? "" : "unread"}">
          <span class="notification-icon">${svgIcon("bell", "notification-illustration")}</span>
          <div><h2>${item.title}</h2><p>${item.text}</p></div>
          ${item.read ? "" : '<i aria-label="Belum dibaca"></i>'}
        </article>`).join("")}
    </div>`;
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
  const unreadDot = document.querySelector(".notification-dot");
  if (unreadDot) unreadDot.hidden = !demoState.notifications.some(item => !item.read);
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
  if (action === "read-notifications") {
    demoState.notifications.forEach(item => { item.read = true; });
    saveState();
    render();
    showToast("Semua notifikasi telah ditandai dibaca.");
  }
  if (action === "logout") {
    demoState.account = null;
    saveState();
    navigate("account");
    showToast("Anda berhasil keluar dari akun demo.");
  }
  if (action === "claim-promo") {
    if (!demoState.account) {
      navigate("login");
      showToast("Masuk atau daftar terlebih dahulu untuk mengaktifkan promosi demo.");
      return;
    }
    const promoId = event.target.closest("[data-action]").dataset.promoId;
    if (demoState.claimedPromotions.includes(promoId)) {
      showToast("Promosi ini sudah diaktifkan di akun demo.");
      return;
    }
    demoState.claimedPromotions.push(promoId);
    saveState();
    render();
    showToast("Promosi demo berhasil diaktifkan untuk akun Anda.");
  }
  if (action === "favorite") {
    const id = event.target.closest("[data-action]").dataset.gameId;
    if (demoState.favorites.includes(id)) {
      demoState.favorites = demoState.favorites.filter(item => item !== id);
      showToast("Permainan dihapus dari favorit.");
    } else {
      demoState.favorites.push(id);
      showToast("Permainan ditambahkan ke favorit.");
    }
    saveState();
    render();
  }
  if (action === "play-demo") {
    showToast("Permainan demo akan dibuka setelah provider visual terhubung.");
  }
});

document.addEventListener("submit", event => {
  if (!event.target.matches("[data-form]")) return;
  event.preventDefault();
  const form = event.target;
  const formType = form.dataset.form;
  if (formType === "login" || formType === "register") {
    const data = new FormData(form);
    const username = String(data.get("username") || "").trim();
    const password = String(data.get("password") || "");
    if (!username || password.length < 4) {
      showToast("Username diperlukan dan password minimal 4 karakter.");
      return;
    }
    demoState.account = {
      name: formType === "register" ? String(data.get("name") || username) : username,
      username
    };
    saveState();
    navigate("account");
    showToast(formType === "register" ? "Akun demo berhasil dibuat." : "Berhasil masuk ke akun demo.");
  }
  if (formType === "banking") {
    const data = new FormData(form);
    const amount = Number(String(data.get("amount") || "").replace(/\D/g, ""));
    const method = String(data.get("method") || "");
    if (!amount || amount < 10000) {
      showToast("Masukkan jumlah minimal Rp 10.000.");
      return;
    }
    if (!method) {
      showToast("Pilih metode transaksi.");
      return;
    }
    const tab = form.dataset.tab;
    if (tab === "withdraw" && amount > demoState.balance) {
      showToast("Saldo demo tidak mencukupi.");
      return;
    }
    demoState.balance += tab === "deposit" ? amount : -amount;
    const transaction = {
      id: `TRX-${Date.now().toString().slice(-6)}`,
      type: tab === "deposit" ? "Deposit" : "Withdraw",
      amount,
      status: "Simulasi",
      date: new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date())
    };
    demoState.transactions.unshift(transaction);
    saveState();
    navigate("banking", "history");
    showToast(`${transaction.type} demo berhasil diproses.`);
  }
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
