/* ==========================================================================
   ROMOMO Lab — Shared Header (Clean Editorial), KOR/ENG Switcher,
   Mobile Drawer & Matte Charcoal Footer (incl. 국방로봇학회)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "romomo_lang";
  const listeners = [];

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "en" ? "en" : "ko";
  }

  function setLang(lang) {
    const next = lang === "en" ? "en" : "ko";
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
    renderHeader();
    renderFooter();
    applyStaticI18n(next);
    listeners.forEach(fn => fn(next));
  }

  function t(obj, lang = getLang()) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] ?? obj.ko ?? "";
  }

  function onLangChange(fn) {
    listeners.push(fn);
  }

  function applyStaticI18n(lang) {
    document.querySelectorAll("[data-ko][data-en]").forEach(el => {
      const val = el.getAttribute(`data-${lang}`);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll("[data-placeholder-ko][data-placeholder-en]").forEach(el => {
      const val = el.getAttribute(`data-placeholder-${lang}`);
      if (val !== null) el.setAttribute("placeholder", val);
    });
  }

  function currentPageId() {
    return document.body.dataset.page || "home";
  }

  function renderHeader() {
    const mount = document.getElementById("siteHeaderMount");
    if (!mount) return;
    const lang = getLang();
    const pageId = currentPageId();
    const D = window.ROMOMO_DATA;

    const gnbItems = D.nav.map(item => `
      <a class="gnb-link ${item.id === pageId ? "is-active" : ""}" href="${item.href}">${t(item.label, lang)}</a>
    `).join("");

    const mobileLinks = D.nav.map(item => `
      <a class="m-drawer-link ${item.id === pageId ? "is-active" : ""}" href="${item.href}">
        <span>${t(item.label, lang)}</span>
        <span aria-hidden="true">›</span>
      </a>
    `).join("");

    mount.innerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="gnb-bar">
          <div class="container gnb-inner">
            <a class="brand-logo" href="index.html" aria-label="ROMOMO Lab Home">
              <img class="brand-logo-img" src="assets/images/logo-navy.png" alt="RMM Robot Mobility Motors">
              <span class="brand-divider" aria-hidden="true"></span>
              <span class="brand-sub-inline">${lang === "ko" ? "홍익대학교<br>ROMOMO LAB" : "Hongik Univ.<br>ROMOMO LAB"}</span>
            </a>

            <nav class="gnb-nav" aria-label="Primary Navigation">
              ${gnbItems}
            </nav>

            <div class="header-actions">
              <div class="header-social-links" aria-label="Official channels">
                <a class="header-icon-link" href="${D.lab.youtubeSearchUrl}" target="_blank" rel="noreferrer" aria-label="YouTube" title="${lang === "ko" ? "유튜브 채널 (홍익대 문교수)" : "YouTube Channel"}">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z"/>
                  </svg>
                </a>
                <a class="header-icon-link" href="${D.lab.instagramUrl}" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram (@romomo.lab)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5"/>
                    <circle cx="12" cy="12" r="4.2"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
              </div>
              <div class="lang-switch" role="group" aria-label="Language switcher">
                <button type="button" class="lang-btn ${lang === "ko" ? "is-active" : ""}" data-lang="ko">KR</button>
                <button type="button" class="lang-btn ${lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
              </div>
              <button class="m-menu-btn" id="mobileMenuBtn" type="button" aria-label="${lang === "ko" ? "메뉴 열기" : "Open menu"}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M4 7h16M4 12h16M4 17h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div class="m-drawer-backdrop" id="mobileBackdrop"></div>
      <aside class="m-drawer" id="mobileDrawer" aria-label="Mobile Navigation">
        <div class="m-drawer-head">
          <img src="assets/images/logo-white.png" alt="ROMOMO Lab" style="height:26px;width:auto;">
          <button class="m-drawer-close" id="mobileDrawerClose" type="button" aria-label="Close">×</button>
        </div>
        <div class="m-drawer-lang">
          <span>${lang === "ko" ? "언어 선택" : "Language"}</span>
          <div class="lang-switch">
            <button type="button" class="lang-btn ${lang === "ko" ? "is-active" : ""}" data-lang="ko">KR</button>
            <button type="button" class="lang-btn ${lang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
          </div>
        </div>
        <nav class="m-drawer-nav">${mobileLinks}</nav>
        <div class="m-drawer-foot">
          <div style="display:flex;gap:14px;margin-bottom:8px;font-weight:700;color:var(--ink);">
            <a href="${D.lab.youtubeSearchUrl}" target="_blank" rel="noreferrer">YouTube ↗</a>
            <a href="${D.lab.instagramUrl}" target="_blank" rel="noreferrer">Instagram (@romomo.lab) ↗</a>
          </div>
          <div>${D.lab.email} · ${D.lab.phone}</div>
        </div>
      </aside>
    `;

    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    const openBtn = document.getElementById("mobileMenuBtn");
    const closeBtn = document.getElementById("mobileDrawerClose");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    if (openBtn) {
      openBtn.addEventListener("click", () => {
        drawer.classList.add("is-open");
        backdrop.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
  }

  function renderFooter() {
    const mount = document.getElementById("siteFooterMount");
    if (!mount) return;
    const lang = getLang();
    const D = window.ROMOMO_DATA;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a href="index.html" aria-label="ROMOMO Lab Home">
              <img class="footer-logo-img" src="assets/images/logo-white.png" alt="RMM Robot Mobility Motors">
            </a>
            <div class="footer-brand-sub">
              ${lang === "ko" ? "홍익대학교 자율주행·로봇·모빌리티 연구실" : "Autonomous Robotics & Mobility Lab, Hongik University"}
            </div>
          </div>

          <div class="footer-info">
            <p><strong>${lang === "ko" ? "지도교수" : "PI"}</strong> ${lang === "ko" ? "문희창 (Heechang Moon)" : "Prof. Heechang Moon"} &nbsp;|&nbsp; ${t(D.lab.affiliation, lang)}</p>
            <p><strong>${lang === "ko" ? "주소" : "Address"}</strong> ${t(D.lab.address, lang)}</p>
            <p><strong>TEL</strong> ${D.lab.phone} &nbsp;|&nbsp; <strong>E-mail</strong> <a href="mailto:${D.lab.email}" style="text-decoration:underline;">${D.lab.email}</a></p>
            <p class="footer-copy">© ${year} ROMOMO Lab, Hongik University. All rights reserved.</p>
          </div>

          <div class="footer-links">
            <a class="footer-link-pill" href="contact.html">
              ${lang === "ko" ? "연구원 모집 · 협력 문의 ↗" : "Join & Collaborate ↗"}
            </a>
            <div class="footer-ext-links">
              <a href="${D.lab.hongikUrl}" target="_blank" rel="noreferrer">${lang === "ko" ? "홍익대학교" : "Hongik Univ."} ↗</a>
              <a href="${D.lab.youtubeSearchUrl}" target="_blank" rel="noreferrer">YouTube ↗</a>
              <a href="${D.lab.instagramUrl}" target="_blank" rel="noreferrer">Instagram (@romomo.lab) ↗</a>
              <a href="${D.lab.dbpiaAuthorUrl}" target="_blank" rel="noreferrer">DBpia ↗</a>
              <a href="${D.lab.mrsUrl}" target="_blank" rel="noreferrer">${lang === "ko" ? "국방로봇학회" : "MRS"} ↗</a>
              <a href="${D.lab.icrosUrl}" target="_blank" rel="noreferrer">ICROS ↗</a>
            </div>
          </div>
        </div>
      </footer>

      <button type="button" class="fab-top" id="fabTop" aria-label="${lang === "ko" ? "맨 위로 이동" : "Scroll to top"}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>
    `;

    const fab = document.getElementById("fabTop");
    if (fab) fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initScrollHandlers() {
    const onScroll = () => {
      const y = window.scrollY;
      const header = document.getElementById("siteHeader");
      const fab = document.getElementById("fabTop");
      if (header) header.classList.toggle("is-scrolled", y > 10);
      if (fab) fab.classList.toggle("is-visible", y > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Shared In-Page Lightbox Modal Viewer
  let lbItems = [];
  let lbIdx = 0;
  let lbEl = null;

  function ensureLightbox() {
    if (lbEl) return lbEl;
    const div = document.createElement("div");
    div.className = "lb-modal";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML = `
      <button type="button" class="lb-close" aria-label="Close">×</button>
      <button type="button" class="lb-nav lb-prev" aria-label="Previous">‹</button>
      <div class="lb-stage"><img id="lbImg" src="" alt=""></div>
      <div class="lb-caption-bar">
        <span id="lbCaption"></span>
        <span class="lb-counter" id="lbCounter"></span>
      </div>
      <button type="button" class="lb-nav lb-next" aria-label="Next">›</button>
    `;
    document.body.appendChild(div);

    const close = () => {
      div.classList.remove("is-open");
      document.body.style.overflow = "";
    };
    const step = (delta) => {
      if (!lbItems.length) return;
      lbIdx = (lbIdx + delta + lbItems.length) % lbItems.length;
      renderLightboxSlide();
    };

    div.querySelector(".lb-close").addEventListener("click", close);
    div.querySelector(".lb-prev").addEventListener("click", () => step(-1));
    div.querySelector(".lb-next").addEventListener("click", () => step(1));
    div.addEventListener("click", e => { if (e.target === div) close(); });
    document.addEventListener("keydown", e => {
      if (!div.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });

    lbEl = div;
    return lbEl;
  }

  function renderLightboxSlide() {
    if (!lbEl || !lbItems.length) return;
    const item = lbItems[lbIdx];
    const img = lbEl.querySelector("#lbImg");
    const cap = lbEl.querySelector("#lbCaption");
    const cnt = lbEl.querySelector("#lbCounter");
    img.src = item.src;
    img.alt = item.caption || "";
    cap.textContent = item.caption || "";
    cnt.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : "";
    lbEl.querySelector(".lb-prev").style.display = lbItems.length > 1 ? "grid" : "none";
    lbEl.querySelector(".lb-next").style.display = lbItems.length > 1 ? "grid" : "none";
  }

  function openLightbox(items, startIndex = 0) {
    if (!items || !items.length) return;
    ensureLightbox();
    lbItems = items;
    lbIdx = Math.max(0, Math.min(startIndex, items.length - 1));
    renderLightboxSlide();
    lbEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  // Shared In-Page YouTube Video Modal Player
  let vidEl = null;

  function ensureVideoModal() {
    if (vidEl) return vidEl;
    const div = document.createElement("div");
    div.className = "vid-modal";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML = `
      <div class="vid-dialog">
        <div class="vid-head">
          <strong id="vidTitle"></strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <a id="vidExtLink" class="vid-ext" href="#" target="_blank" rel="noreferrer">YouTube ↗</a>
            <button type="button" class="vid-close" aria-label="Close">×</button>
          </div>
        </div>
        <div class="vid-frame-wrap">
          <iframe id="vidIframe" src="" title="YouTube Video Player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    const close = () => {
      div.classList.remove("is-open");
      div.querySelector("#vidIframe").src = "";
      document.body.style.overflow = "";
    };

    div.querySelector(".vid-close").addEventListener("click", close);
    div.addEventListener("click", e => { if (e.target === div) close(); });
    document.addEventListener("keydown", e => {
      if (div.classList.contains("is-open") && e.key === "Escape") close();
    });

    vidEl = div;
    return vidEl;
  }

  function openVideoModal(videoId, title = "") {
    if (!videoId) return;
    ensureVideoModal();
    vidEl.querySelector("#vidTitle").textContent = title;
    vidEl.querySelector("#vidExtLink").href = `https://www.youtube.com/watch?v=${videoId}`;
    vidEl.querySelector("#vidIframe").src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    vidEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  window.ROMOMO = { getLang, setLang, t, onLangChange, openLightbox, openVideoModal };

  document.addEventListener("DOMContentLoaded", () => {
    const lang = getLang();
    document.documentElement.lang = lang;
    renderHeader();
    renderFooter();
    applyStaticI18n(lang);
    initScrollHandlers();
  });
})();
