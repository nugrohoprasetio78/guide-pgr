// Data Sampel Database (5 Konstruk Detail)
const constructsData = [
    {
        id: "Ishmael: Parhelion",
        name: "Ishmael",
        frame: "Parhelion",
        element: "Nihil",
        classType: "Observer",
        tier: "SSS",
        weapon: "Alpha-Omega",
        portrait: "Ishmael.jpg",
        stats: { hp: "14,850", atk: "1,980", def: "1,420", crt: "1,610" },
        memories: [
            { name: "Derivation", slots: "Set 4-Bagian" },
            { name: "Darwin", slots: "Set 2-Bagian" }
        ],
        description: "Frame penyerang yang menggunakan odachi petir kuno. Mampu memasuki mode tebasan cepat yang melenyapkan seluruh gelombang Warzone dalam hitungan detik."
    },
    {
        id: "Kamui-Aeternion",
        name: "Kamui",
        frame: "Aeternion",
        element: "Fire",
        classType: "Breaker",
        tier: "SSS",
        weapon: "Solar Flare",
        portrait: "Kamui.png",
        stats: { hp: "2050", atk: "413", def: "287", crt: "182" },
        memories: [
            { name: "Shakespeare", slots: "Set 4-Bagian" },
            { name: "Cottie", slots: "Set 2-Bagian" }
        ],
        description: "Konstruk Amplifier Api yang mampu memberikan penyembuhan domain besar-besaran sekaligus memberikan peningkatan damage elemen tertinggi untuk semua rekan setim api."
    },
    {
        id: "Adelyde: Anabasis",
        name: "Adelyde",
        frame: "Anabasis",
        element: "Dark",
        classType: "Overlinker",
        tier: "SSS",
        weapon: "SakUnforsaken Beaconura",
        portrait: "Adelyde.png",
        stats: { hp: "13,900", atk: "1,890", def: "1,310", crt: "1,580" },
        memories: [
            { name: "Patton", slots: "Set 4-Bagian" },
            { name: "Darwin", slots: "Set 2-Bagian" }
        ],
        description: "Frame Ascendant asli. Mengandalkan ping orb biru yang diikuti dengan set 3-ping untuk melepaskan Gelombang Pedang yang destruktif."
    },
    {
        id: "Bianca: Crepuscule",
        name: "Bianca",
        frame: "Crepuscule",
        element: "Dark",
        classType: "Attacker",
        tier: "SS",
        weapon: "Aurora",
        portrait: "Bianca.png",
        stats: { hp: "14,200", atk: "2,010", def: "1,380", crt: "1,750" },
        memories: [
            { name: "Charlotte", slots: "Set 4-Bagian" },
            { name: "Cottie", slots: "Set 2-Bagian" }
        ],
        description: "Spesialis dalam manipulasi domain tongkat pedang fisik. Mengeksekusi serangan kritis dengan gelombang pedang selama status Sword Domain."
    },
    {
        id: "Vera-Geiravor",
        name: "Vera",
        frame: "Geiravor",
        element: "Fire",
        classType: "Amplifier",
        tier: "SS",
        weapon: "Deathless Flame",
        portrait: "Vera.png",
        stats: { hp: "16,100", atk: "1,680", def: "1,650", crt: "1,210" },
        memories: [
            { name: "Tifa", slots: "Set 4-Bagian" },
            { name: "Einstein", slots: "Set 2-Bagian" }
        ],
        description: "Frame Tank Petir yang dipersenjatai dengan tombak bendera. Mengoyak ketahanan Petir musuh sambil mengumpulkan musuh dengan mudah."
    }
];

let currentElementFilter = 'all';

function switchPage(pageId) {
    // Mengganti tampilan halaman
    document.querySelectorAll('.view-page').forEach(page => page.classList.remove('active-page'));
    const activeTarget = document.getElementById(pageId);
    if (activeTarget) activeTarget.classList.add('active-page');

    // Mengganti highlight aktif pada navigasi
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${pageId}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Kontrol otomatis video hero banner biar hemat performa
    const heroVideo = document.getElementById('hero-video');
    if (heroVideo) {
        if (pageId === 'home') {
            heroVideo.play().catch(() => {});
        } else {
            heroVideo.pause();
        }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderConstructCard(c) {
    return `
        <div class="construct-card hud-card" onclick="openDetail('${c.id}')">
          <div class="construct-img-wrapper">
            <img src="${c.portrait}" class="construct-img" alt="${c.name}" loading="lazy">
            <div class="construct-overlay">
              <div class="construct-name">${c.name}</div>
              <div class="construct-model">${c.frame}</div>
            </div>
          </div>
        </div>
      `;
}

function initGrids() {
    // Konstruk Unggulan di Beranda (5 data pertama)
    const featuredContainer = document.getElementById('featured-grid');
    if (featuredContainer) {
        featuredContainer.innerHTML = constructsData.slice(0, 5).map(renderConstructCard).join('');
    }

    // Grid Direktori
    renderDirectoryGrid(constructsData);

    // Render Daftar Tier
    renderTierList();
}

function filterConstructs() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = constructsData.filter(c => {
        const matchesQuery = c.name.toLowerCase().includes(query) || c.frame.toLowerCase().includes(query);
        const matchesElem = currentElementFilter === 'all' || c.element === currentElementFilter;
        return matchesQuery && matchesElem;
    });
    renderDirectoryGrid(filtered);
}

function setFilter(type, value, btnElem) {
    if (type === 'element') {
        currentElementFilter = value;
        document.querySelectorAll('#element-filters .filter-btn').forEach(b => b.classList.remove('active'));
        btnElem.classList.add('active');
    }
    filterConstructs();
}

function renderDirectoryGrid(list) {
    const dirContainer = document.getElementById('directory-grid');
    if (!dirContainer) return;
    if (list.length === 0) {
        dirContainer.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">Tidak ada data Konstruk yang cocok dengan kriteria Anda.</p>`;
    } else {
        dirContainer.innerHTML = list.map(renderConstructCard).join('');
    }
}

function openDetail(constructId) {
    const c = constructsData.find(item => item.id === constructId);
    if (!c) return;

    const detailContainer = document.getElementById('detail-content');
    detailContainer.innerHTML = `
        <div class="detail-sidebar">
          <img src="${c.portrait}" class="detail-portrait" alt="${c.name}" loading="lazy">
          <h3 style="font-family: var(--font-hud); color: #fff;">${c.name}</h3>
          <p style="color: var(--accent-red); margin-bottom: 1rem;">${c.frame}</p>
          
          <div class="stat-row"><span class="stat-label">Max HP</span><span class="stat-val">${c.stats.hp}</span></div>
          <div class="stat-row"><span class="stat-label">Max ATK</span><span class="stat-val">${c.stats.atk}</span></div>
          <div class="stat-row"><span class="stat-label">Max DEF</span><span class="stat-val">${c.stats.def}</span></div>
          <div class="stat-row"><span class="stat-label">CRIT</span><span class="stat-val">${c.stats.crt}</span></div>
        </div>

        <div class="detail-main">
          <div class="detail-header">
            <div style="display:flex; gap:0.5rem; margin-bottom:0.5rem;">
              <span class="badge badge-${c.element.toLowerCase()}">${c.element}</span>
              <span class="badge badge-${c.classType.toLowerCase()}">${c.classType}</span>
              <span class="badge" style="background: rgba(255,255,255,0.1); color:#fff; border: 1px solid #fff;">Tier ${c.tier}</span>
            </div>
            <h1 class="detail-title">${c.name}: ${c.frame}</h1>
          </div>

          <p style="color: var(--text-main); font-size: 1.1rem; margin-bottom: 2rem;">${c.description}</p>

          <h3 style="font-family: var(--font-hud); color: #fff; margin-bottom: 0.5rem;"><i class="fa-solid fa-crosshairs"></i> SENJATA SIGNATURE</h3>
          <div class="hud-card" style="margin-bottom: 2rem;">
            <strong style="color: var(--accent-gold);">${c.weapon}</strong> (Senjata Signature Bintang 6)
          </div>

          <h3 style="font-family: var(--font-hud); color: #fff; margin-bottom: 0.5rem;"><i class="fa-solid fa-microchip"></i> SET MEMORY YANG DIREKOMENDASIKAN</h3>
          <div class="memory-set-box">
            ${c.memories.map(m => `
              <div class="memory-card">
                <div class="memory-icon">M</div>
                <div>
                  <div style="color: #fff; font-weight:700;">${m.name}</div>
                  <div style="color: var(--text-muted); font-size:0.8rem;">${m.slots}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    switchPage('detail');
}

function renderTierList() {
    const sssContainer = document.getElementById('tier-sss-container');
    const ssContainer = document.getElementById('tier-ss-container');
    const sContainer = document.getElementById('tier-s-container');
    const aContainer = document.getElementById('tier-a-container');
    if (!sssContainer || !ssContainer || !sContainer || !aContainer) return;

    const renderTierItem = (c) => `
        <div class="tier-item" onclick="openDetail('${c.id}')">
          <img src="${c.portrait}" class="tier-avatar" alt="${c.name}" loading="lazy">
          <div>
            <div style="color:#fff; font-weight:700; font-size:0.9rem;">${c.name}</div>
            <div style="color:var(--text-muted); font-size:0.75rem;">${c.frame}</div>
          </div>
        </div>
      `;

    sssContainer.innerHTML = constructsData.filter(c => c.tier === 'SSS').map(renderTierItem).join('');
    ssContainer.innerHTML = constructsData.filter(c => c.tier === 'SS').map(renderTierItem).join('');
    sContainer.innerHTML = constructsData.filter(c => c.tier === 'S').map(renderTierItem).join('');
    aContainer.innerHTML = constructsData.filter(c => c.tier === 'A').map(renderTierItem).join('') || `<span style="color:var(--text-muted); font-size:0.85rem;">Saat ini tidak ada konstruk di tier A.</span>`;
}

// Form Request & Masukan (Kirim ke Email via Formspree AJAX tanpa pindah halaman)
function initRequestForm() {
    const form = document.getElementById("tekoRequestForm");
    if (!form || form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    const statusEl = document.getElementById("tekoFormStatus");
    const submitBtn = document.getElementById("tekoSubmitBtn");

    function setStatus(msg, isError = false) {
        if (!statusEl) return;
        statusEl.textContent = msg;
        statusEl.style.color = isError ? "#ff2a4b" : "#00f0ff";
    }

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const endpoint = (form.getAttribute("action") || "").trim();
        if (!endpoint || endpoint.includes("GANTI_DENGAN_ID_LU")) {
            setStatus("Endpoint Formspree belum dipasang di index.html bray!", true);
            return;
        }

        const nicknameInput = document.getElementById("reqNickname");
        const messageInput = document.getElementById("reqMessage");
        const nickname = nicknameInput ? nicknameInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!nickname || !message) {
            setStatus("Isi dulu nickname sama detail pesannya ya bray.", true);
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> MENGIRIM...';
        }
        setStatus("Mengirim pesan ke email pengembang...");

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                form.reset();
                setStatus("Mantap! Pesan berhasil terkirim ke email.");
            } else {
                const data = await response.json().catch(() => ({}));
                if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
                    setStatus(data.errors.map(err => err.message).join(", "), true);
                } else {
                    setStatus("Gagal mengirim pesan. Cek lagi endpoint Formspree lu.", true);
                }
            }
        } catch {
            setStatus("Koneksi bermasalah saat mengirim pesan.", true);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> KIRIM KE EMAIL';
            }
        }
    });
}

function bootApp() {
    initGrids();
    initRequestForm();
}

document.addEventListener("DOMContentLoaded", bootApp);
window.addEventListener("load", bootApp);

function toggleBannerAudio() {
    const video = document.getElementById('hero-video');
    const btn = document.getElementById('audio-toggle-btn');
    if (!video || !btn) return;

    video.muted = !video.muted;

    if (video.muted) {
        btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        btn.classList.remove('active');
    } else {
        btn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        btn.classList.add('active');
    }
}

function toggleTreeNode(btn) {
    const node = btn.closest('.tree-node');
    if (!node) return;

    node.classList.toggle('open');
    const folderIcon = node.querySelector(':scope > .tree-row .tree-icon.folder');
    if (folderIcon) {
        folderIcon.classList.toggle('fa-folder-open', node.classList.contains('open'));
        folderIcon.classList.toggle('fa-folder', !node.classList.contains('open'));
    }
}

function filterSitemap() {
    const keyword = document.getElementById('sitemap-search').value.toLowerCase().trim();
    const allItems = document.querySelectorAll('#cms-sitemap-tree li');

    allItems.forEach(item => {
        const label = (item.getAttribute('data-label') || '').toLowerCase();
        const hasVisibleChild = Array.from(item.querySelectorAll('li')).some(child =>
            (child.getAttribute('data-label') || '').toLowerCase().includes(keyword)
        );

        if (!keyword || label.includes(keyword) || hasVisibleChild) {
            item.style.display = '';
            if (keyword && item.classList.contains('tree-node')) {
                item.classList.add('open');
            }
        } else {
            item.style.display = 'none';
        }
    });
}

function toggleSitemapSidebar() {
    const layout = document.getElementById('home-layout');
    if (layout) {
        layout.classList.toggle('collapsed');
    }
}

function goToSitemap() {
    switchPage('home');
    const layout = document.getElementById('home-layout');
    if (layout) layout.classList.remove('collapsed');

    setTimeout(() => {
        const sitemapEl = document.getElementById('sitemap-card');
        if (sitemapEl) {
            sitemapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 50);
}