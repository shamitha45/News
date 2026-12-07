/* ==========================================================================
   AMRITA CAMPUS DISPATCH & VISUAL DIRECTORY — Application Controller (script.js)
   Requires data.js (window.DispatchStore)
   ========================================================================== */

(function () {
  "use strict";

  const Store = window.DispatchStore;

  /**
   * OPTIONAL GEMINI VISION API CONFIGURATION
   * Leave API_KEY blank for 100% offline/local operation, or paste a key
   * directly here (or via the UI hook inside the Campus Photo Lookup modal).
   */
  const GEMINI_VISION_CONFIG = {
    API_KEY: "",
    ENDPOINT: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
  };

  /* ------------------------------------------------------------------------
     Architectural Vector Plates (Clean Swiss Editorial Illustrations)
     ------------------------------------------------------------------------ */
  function getPlacePlateSVG(plateKey, label) {
    const plates = {
      academic: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <rect x="92" y="88" width="416" height="164" fill="#FFFFFF" stroke="#18181B" stroke-width="1.5"/>
          <rect x="234" y="64" width="132" height="24" fill="#8B1E3F" stroke="#18181B" stroke-width="1.3"/>
          <g fill="#F0EEE8" stroke="#18181B" stroke-width="1.2">
            <rect x="118" y="114" width="16" height="138"/><rect x="168" y="114" width="16" height="138"/>
            <rect x="218" y="114" width="16" height="138"/><rect x="366" y="114" width="16" height="138"/>
            <rect x="416" y="114" width="16" height="138"/><rect x="466" y="114" width="16" height="138"/>
          </g>
          <rect x="256" y="114" width="88" height="138" fill="#F7F6F2" stroke="#18181B" stroke-width="1.4"/>
          <path d="M278 252 V192 A22 22 0 0 1 322 192 V252 Z" fill="#8B1E3F" fill-opacity="0.16" stroke="#8B1E3F" stroke-width="1.4"/>
          <line x1="16" y1="252" x2="584" y2="252" stroke="#18181B" stroke-width="1.4"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">BLOCK A // MAIN ACADEMIC BLOCK</text>
        </svg>`,
      library: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <rect x="64" y="56" width="144" height="196" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <rect x="392" y="56" width="144" height="196" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <g stroke="#18181B" stroke-width="1.2">
            <line x1="64" y1="104" x2="208" y2="104"/><line x1="64" y1="152" x2="208" y2="152"/><line x1="64" y1="200" x2="208" y2="200"/>
            <line x1="392" y1="104" x2="536" y2="104"/><line x1="392" y1="152" x2="536" y2="152"/><line x1="392" y1="200" x2="536" y2="200"/>
          </g>
          <g fill="#8B1E3F" stroke="#18181B" stroke-width="1">
            <rect x="78" y="70" width="12" height="34"/><rect x="94" y="74" width="10" height="30" fill="#F0EEE8"/>
            <rect x="108" y="68" width="13" height="36" fill="#52525B"/><rect x="406" y="118" width="12" height="34"/>
            <rect x="422" y="122" width="14" height="30" fill="#F0EEE8"/><rect x="440" y="116" width="10" height="36" fill="#52525B"/>
          </g>
          <rect x="236" y="188" width="128" height="64" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <line x1="300" y1="188" x2="300" y2="128" stroke="#18181B" stroke-width="1.8"/>
          <polygon points="274,128 326,128 314,108 286,108" fill="#8B1E3F" stroke="#18181B" stroke-width="1.3"/>
          <line x1="16" y1="252" x2="584" y2="252" stroke="#18181B" stroke-width="1.4"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">BLOCK A EAST // CENTRAL LIBRARY</text>
        </svg>`,
      labs: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <rect x="68" y="76" width="210" height="136" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <rect x="84" y="92" width="120" height="82" fill="#18181B"/>
          <path d="M90 133 Q108 100 126 133 T162 133 T196 133" fill="none" stroke="#F7F6F2" stroke-width="2"/>
          <circle cx="236" cy="112" r="10" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <circle cx="236" cy="146" r="10" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <rect x="326" y="158" width="204" height="54" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <path d="M366 158 L386 104 L446 90" fill="none" stroke="#8B1E3F" stroke-width="4" stroke-linecap="round"/>
          <circle cx="386" cy="104" r="6" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <line x1="16" y1="252" x2="584" y2="252" stroke="#18181B" stroke-width="1.4"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">BLOCK B // ECE &amp; ROBOTICS LABS</text>
        </svg>`,
      auditorium: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <rect x="86" y="54" width="428" height="148" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <path d="M86 54 Q152 96 86 176 Z" fill="#8B1E3F" stroke="#18181B" stroke-width="1.2"/>
          <path d="M514 54 Q448 96 514 176 Z" fill="#8B1E3F" stroke="#18181B" stroke-width="1.2"/>
          <rect x="200" y="76" width="200" height="92" fill="#F7F6F2" stroke="#18181B" stroke-width="1.2"/>
          <rect x="286" y="148" width="28" height="54" fill="#F0EEE8" stroke="#18181B" stroke-width="1.3"/>
          <path d="M114 226 Q300 208 486 226" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <path d="M92 248 Q300 228 508 248" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">BLOCK C // MAIN AUDITORIUM</text>
        </svg>`,
      cafeteria: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <polygon points="82,108 300,56 518,108" fill="#8B1E3F" fill-opacity="0.16" stroke="#18181B" stroke-width="1.4"/>
          <rect x="108" y="108" width="384" height="144" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <rect x="144" y="182" width="312" height="22" fill="#F0EEE8" stroke="#18181B" stroke-width="1.2"/>
          <path d="M276 132 H324 V162 A20 20 0 0 1 276 162 Z" fill="#F7F6F2" stroke="#18181B" stroke-width="1.4"/>
          <path d="M324 138 H335 A7 7 0 0 1 335 154 H324" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <line x1="16" y1="252" x2="584" y2="252" stroke="#18181B" stroke-width="1.4"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">COMMONS // CAMPUS CAFETERIA</text>
        </svg>`,
      sports: `
        <svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="320" fill="#F7F6F2"/>
          <rect x="16" y="16" width="568" height="288" fill="none" stroke="#18181B" stroke-width="1.4"/>
          <ellipse cx="300" cy="158" rx="205" ry="84" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <ellipse cx="300" cy="158" rx="126" ry="48" fill="none" stroke="#52525B" stroke-width="1.2" stroke-dasharray="5 4"/>
          <rect x="256" y="144" width="88" height="28" fill="#F0EEE8" stroke="#18181B" stroke-width="1.2"/>
          <line x1="270" y1="152" x2="270" y2="164" stroke="#8B1E3F" stroke-width="2"/>
          <line x1="330" y1="152" x2="330" y2="164" stroke="#8B1E3F" stroke-width="2"/>
          <text x="32" y="286" font-family="monospace" font-size="11" fill="#52525B">WEST GROUNDS // SPORTS COMPLEX</text>
        </svg>`
    };
    return plates[plateKey] || plates.academic;
  }

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    activeCategory: "All Updates",
    searchQuery: "",
    isAdmin: Store.isAdmin(),
    demoBadgeVisible: Store.isDemoBadgeVisible(),
    posts: Store.getPosts(),
    selectedPlaceId: Store.CAMPUS_PLACES[0].id,
    lookupMatchNote: "Select a verified landmark preset or upload a photo to inspect its Place Dossier.",
    activeReaderPostId: null,
    pendingUploadedImageData: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    liveDate: document.getElementById("live-date"),
    topAdminBtn: document.getElementById("top-admin-btn"),
    footerAdminBtn: document.getElementById("footer-admin-btn"),
    brandHomeLink: document.getElementById("brand-home-link"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    openLookupHeaderBtn: document.getElementById("open-lookup-header-btn"),
    categoryTabs: document.getElementById("category-tabs"),
    accessPill: document.getElementById("access-pill"),

    editorialControlBar: document.getElementById("editorial-control-bar"),
    openComposeBtn: document.getElementById("open-compose-btn"),
    openImporterBtn: document.getElementById("open-importer-btn"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),
    adminLogoutBtn: document.getElementById("admin-logout-btn"),

    feedSectionTitle: document.getElementById("feed-section-title"),
    feedStatusNote: document.getElementById("feed-status-note"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    feedList: document.getElementById("feed-list"),

    sidebarDropzone: document.getElementById("sidebar-dropzone"),
    sidebarFileInput: document.getElementById("sidebar-file-input"),
    sidebarOpenFullLookup: document.getElementById("sidebar-open-full-lookup"),
    sidebarPresetsGrid: document.getElementById("sidebar-presets-grid"),
    footerLookupBtn: document.getElementById("footer-lookup-btn"),

    demoModeToggleBtn: document.getElementById("demo-mode-toggle-btn"),
    demoModeLabel: document.getElementById("demo-mode-label"),

    // Reader Modal
    readerModal: document.getElementById("reader-modal"),
    readerCategory: document.getElementById("reader-category"),
    readerUrgent: document.getElementById("reader-urgent"),
    readerDemo: document.getElementById("reader-demo"),
    readerCopyBtn: document.getElementById("reader-copy-btn"),
    readerCloseBtn: document.getElementById("reader-close-btn"),
    readerDept: document.getElementById("reader-dept"),
    readerRef: document.getElementById("reader-ref"),
    readerDate: document.getElementById("reader-date"),
    readerLocationBtn: document.getElementById("reader-location-btn"),
    readerHeadline: document.getElementById("reader-headline"),
    readerSummary: document.getElementById("reader-summary"),
    readerVisual: document.getElementById("reader-visual"),
    readerProse: document.getElementById("reader-prose"),
    readerSourceLink: document.getElementById("reader-source-link"),
    readerSourceLabel: document.getElementById("reader-source-label"),
    readerAdminActions: document.getElementById("reader-admin-actions"),
    readerEditBtn: document.getElementById("reader-edit-btn"),
    readerDeleteBtn: document.getElementById("reader-delete-btn"),

    // Lookup Modal
    lookupModal: document.getElementById("lookup-modal"),
    lookupCloseBtn: document.getElementById("lookup-close-btn"),
    lookupDropzone: document.getElementById("lookup-dropzone"),
    lookupFileInput: document.getElementById("lookup-file-input"),
    lookupCameraInput: document.getElementById("lookup-camera-input"),
    lookupIdle: document.getElementById("lookup-idle"),
    lookupPreviewWrap: document.getElementById("lookup-preview-wrap"),
    lookupPreviewImg: document.getElementById("lookup-preview-img"),
    lookupPreviewMeta: document.getElementById("lookup-preview-meta"),
    lookupBrowseBtn: document.getElementById("lookup-browse-btn"),
    lookupCameraBtn: document.getElementById("lookup-camera-btn"),
    lookupClearBtn: document.getElementById("lookup-clear-btn"),
    geminiApiInput: document.getElementById("gemini-api-input"),
    saveGeminiBtn: document.getElementById("save-gemini-btn"),
    geminiModeStatus: document.getElementById("gemini-mode-status"),
    lookupPresetsGrid: document.getElementById("lookup-presets-grid"),
    lookupDossierPane: document.getElementById("lookup-dossier-pane"),

    // Login Modal
    loginModal: document.getElementById("login-modal"),
    loginCloseBtn: document.getElementById("login-close-btn"),
    loginCancelBtn: document.getElementById("login-cancel-btn"),
    loginForm: document.getElementById("login-form"),
    passcodeInput: document.getElementById("passcode-input"),
    loginError: document.getElementById("login-error"),

    // Publisher / Importer Modal
    publisherModal: document.getElementById("publisher-modal"),
    publisherTitle: document.getElementById("publisher-title"),
    publisherCloseBtn: document.getElementById("publisher-close-btn"),
    pubTabs: document.querySelectorAll(".pub-tab"),
    composeForm: document.getElementById("compose-form"),
    composeEditId: document.getElementById("compose-edit-id"),
    compHeadline: document.getElementById("comp-headline"),
    compCategory: document.getElementById("comp-category"),
    compDept: document.getElementById("comp-dept"),
    compLocation: document.getElementById("comp-location"),
    compRef: document.getElementById("comp-ref"),
    compDate: document.getElementById("comp-date"),
    compSummary: document.getElementById("comp-summary"),
    compBody: document.getElementById("comp-body"),
    compSourceUrl: document.getElementById("comp-source-url"),
    compImageUrl: document.getElementById("comp-image-url"),
    compImageFile: document.getElementById("comp-image-file"),
    compImagePreviewWrap: document.getElementById("comp-image-preview-wrap"),
    compImagePreview: document.getElementById("comp-image-preview"),
    compRemoveImageBtn: document.getElementById("comp-remove-image-btn"),
    compUrgent: document.getElementById("comp-urgent"),
    composeError: document.getElementById("compose-error"),
    composeCancelBtn: document.getElementById("compose-cancel-btn"),
    composeSubmitBtn: document.getElementById("compose-submit-btn"),

    importForm: document.getElementById("import-form"),
    impUrl: document.getElementById("imp-url"),
    impCategory: document.getElementById("imp-category"),
    impLocation: document.getElementById("imp-location"),
    impCaption: document.getElementById("imp-caption"),
    impImageUrl: document.getElementById("imp-image-url"),
    impUrgent: document.getElementById("imp-urgent"),
    importError: document.getElementById("import-error"),
    importCancelBtn: document.getElementById("import-cancel-btn"),

    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHTML(val) {
    const div = document.createElement("div");
    div.textContent = val == null ? "" : String(val);
    return div.innerHTML;
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 3000);
  }

  function formatLiveDate() {
    const now = new Date();
    el.liveDate.textContent = now.toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    el.liveDate.dateTime = now.toISOString().split("T")[0];
  }

  function getPlaceById(id) {
    return Store.CAMPUS_PLACES.find((p) => p.id === id) || Store.CAMPUS_PLACES[0];
  }

  function getPostVisualHTML(post) {
    if (post.imageUrl) {
      return `<img src="${escapeHTML(post.imageUrl)}" alt="${escapeHTML(post.headline)}" />`;
    }
    const place = getPlaceById(post.locationId);
    return getPlacePlateSVG(place.plate, post.headline);
  }

  function compressFileToDataUrl(file, maxWidth = 960) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function anyModalOpen() {
    return (
      !el.readerModal.hidden ||
      !el.lookupModal.hidden ||
      !el.loginModal.hidden ||
      !el.publisherModal.hidden
    );
  }

  function syncBodyScroll() {
    document.body.style.overflow = anyModalOpen() ? "hidden" : "";
  }

  /* ------------------------------------------------------------------------
     Sync Admin & Demo Mode UI
     ------------------------------------------------------------------------ */
  function syncAdminStateUI() {
    el.editorialControlBar.hidden = !state.isAdmin;
    el.accessPill.textContent = state.isAdmin ? "Editor Mode Active" : "Read-Only View";
    el.accessPill.classList.toggle("is-admin", state.isAdmin);
    el.topAdminBtn.textContent = state.isAdmin ? "Log Out (Editor)" : "Admin / Faculty Editor Login";
    el.footerAdminBtn.textContent = state.isAdmin ? "Publish / Manage" : "Admin Login";
  }

  function syncDemoBadgeUI() {
    el.demoModeToggleBtn.setAttribute("aria-pressed", String(state.demoBadgeVisible));
    el.demoModeLabel.textContent = state.demoBadgeVisible
      ? "Prototype Demo Mode: On"
      : "Prototype Demo Mode: Hidden";
  }

  /* ------------------------------------------------------------------------
     Render Category Tabs (with Live Badge Counts) & Main Feed
     ------------------------------------------------------------------------ */
  function renderCategoryTabs() {
    const allTabs = ["All Updates", ...Store.CATEGORIES];
    el.categoryTabs.innerHTML = allTabs
      .map((cat) => {
        const count =
          cat === "All Updates"
            ? state.posts.length
            : state.posts.filter((p) => p.category === cat).length;
        const active = state.activeCategory === cat;
        return `
          <button type="button" class="cat-tab-btn ${active ? "is-active" : ""}" data-category="${escapeHTML(cat)}" role="tab" aria-selected="${active}">
            <span>${escapeHTML(cat)}</span>
            <span class="tab-count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function getFilteredPosts() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.posts.filter((p) => {
      const catOk = state.activeCategory === "All Updates" || p.category === state.activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      const place = getPlaceById(p.locationId);
      const hay = `${p.headline} ${p.summary} ${p.department} ${p.refId} ${p.category} ${place.name} ${p.body.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderFeed() {
    renderCategoryTabs();
    const filtered = getFilteredPosts();
    const hasFilter = state.activeCategory !== "All Updates" || state.searchQuery.trim().length > 0;

    el.feedSectionTitle.textContent =
      state.activeCategory === "All Updates" ? "All Campus Updates" : state.activeCategory;
    el.feedStatusNote.textContent = `${filtered.length} ${filtered.length === 1 ? "notice" : "notices"}${state.searchQuery.trim() ? ` matching "${state.searchQuery.trim()}"` : ""}`;
    el.resetFiltersBtn.hidden = !hasFilter;

    if (!filtered.length) {
      el.feedList.innerHTML = `
        <div class="empty-feed-state">
          <h3>No matching notices found</h3>
          <p>Try clearing the search query or switching back to All Updates.</p>
          <button type="button" class="btn-secondary" id="inline-clear-filters-btn">Show All Updates</button>
        </div>
      `;
      const btn = document.getElementById("inline-clear-filters-btn");
      if (btn) btn.addEventListener("click", clearFilters);
      return;
    }

    el.feedList.innerHTML = filtered
      .map((post) => {
        const place = getPlaceById(post.locationId);
        const urgentBadge = post.urgent ? `<span class="urgent-badge">Urgent Circular</span>` : "";
        const demoBadge = post.isDemo && state.demoBadgeVisible ? `<span class="demo-tag">Demo Entry</span>` : "";
        const adminBtns = state.isAdmin
          ? `
            <button type="button" class="link-btn" data-edit-post="${escapeHTML(post.id)}">Edit</button>
            <button type="button" class="link-btn" data-delete-post="${escapeHTML(post.id)}">Delete</button>
          `
          : "";

        return `
          <article class="feed-row">
            <div class="row-top-meta">
              <div class="row-tags">
                <span class="cat-badge">${escapeHTML(post.category)}</span>
                ${urgentBadge}
                ${demoBadge}
              </div>
              <div class="row-dept-date">
                <strong>${escapeHTML(post.department)}</strong> • ${escapeHTML(post.date)} • <span class="mono-text">${escapeHTML(post.refId)}</span>
              </div>
            </div>

            <h3 class="row-headline" data-open-post="${escapeHTML(post.id)}" tabindex="0" role="button">
              ${escapeHTML(post.headline)}
            </h3>

            <p class="row-summary">${escapeHTML(post.summary)}</p>

            <div class="row-footer">
              <button type="button" class="row-location-pill" data-open-place="${escapeHTML(place.id)}" title="Inspect ${escapeHTML(place.name)} in Visual Directory">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>${escapeHTML(place.name)}</span>
              </button>

              <div class="row-actions">
                ${adminBtns}
                <button type="button" class="read-notice-btn" data-open-post="${escapeHTML(post.id)}">Read Full Notice &rarr;</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function clearFilters() {
    state.activeCategory = "All Updates";
    state.searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    renderFeed();
  }

  /* ------------------------------------------------------------------------
     Sidebar Quick-Widget & Campus Photo Lookup Modal
     ------------------------------------------------------------------------ */
  function renderSidebarPresets() {
    el.sidebarPresetsGrid.innerHTML = Store.CAMPUS_PLACES.map(
      (place) => `
      <button type="button" class="sidebar-preset-btn" data-open-place="${escapeHTML(place.id)}">
        ${escapeHTML(place.name)}
        <span>${escapeHTML(place.blockCode)}</span>
      </button>
    `
    ).join("");
  }

  function renderLookupPresets() {
    el.lookupPresetsGrid.innerHTML = Store.CAMPUS_PLACES.map((place) => {
      const active = place.id === state.selectedPlaceId;
      return `
        <button type="button" class="preset-thumb-btn ${active ? "is-active" : ""}" data-select-place="${escapeHTML(place.id)}">
          <div class="preset-thumb-svg">${getPlacePlateSVG(place.plate, place.name)}</div>
          <div>
            <strong>${escapeHTML(place.name)}</strong>
            <span>${escapeHTML(place.blockCode)}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderPlaceDossier() {
    const place = getPlaceById(state.selectedPlaceId);
    const linkedPosts = state.posts.filter((p) => p.locationId === place.id);
    const optionsHTML = Store.CAMPUS_PLACES.map(
      (p) => `<option value="${escapeHTML(p.id)}" ${p.id === place.id ? "selected" : ""}>${escapeHTML(p.name)}</option>`
    ).join("");

    el.lookupDossierPane.innerHTML = `
      <div class="dossier-card">
        <div class="dossier-match-strip">
          <span><strong>Match:</strong> ${escapeHTML(state.lookupMatchNote)}</span>
          <label>
            <span class="sr-only">Switch campus landmark</span>
            <select id="dossier-place-select" aria-label="Switch campus landmark">${optionsHTML}</select>
          </label>
        </div>

        <div class="dossier-head">
          <div class="dossier-plate">${getPlacePlateSVG(place.plate, place.name)}</div>
          <div>
            <span class="mono-badge">${escapeHTML(place.blockCode)}</span>
            <h3>${escapeHTML(place.name)}</h3>
            <p class="mono-text">${escapeHTML(place.shortDesc)}</p>
          </div>
        </div>

        <div class="dossier-blocks">
          <div class="dossier-block">
            <h4>Departments, Labs &amp; Facilities Housed Inside</h4>
            <ul>
              ${place.facilities.map((f) => `<li>${escapeHTML(f)}</li>`).join("")}
            </ul>
          </div>

          <div class="dossier-block">
            <h4>Operating Hours &amp; Access Rules</h4>
            <p><strong>Hours:</strong> ${escapeHTML(place.hours)}</p>
            <p style="margin-top: 5px;"><strong>Access:</strong> ${escapeHTML(place.accessRules)}</p>
          </div>

          <div class="dossier-block">
            <h4>Live Linked Updates (${linkedPosts.length})</h4>
            ${
              linkedPosts.length
                ? `<ul>${linkedPosts
                    .map(
                      (p) =>
                        `<li><button type="button" class="link-btn" data-jump-post="${escapeHTML(p.id)}">${escapeHTML(p.headline)}</button> <span class="mono-text">(${escapeHTML(p.date)})</span></li>`
                    )
                    .join("")}</ul>`
                : `<p>No active notices currently tagged to ${escapeHTML(place.name)}.</p>`
            }
          </div>
        </div>
      </div>
    `;

    const select = document.getElementById("dossier-place-select");
    if (select) {
      select.addEventListener("change", (e) => {
        state.selectedPlaceId = e.target.value;
        const chosen = getPlaceById(state.selectedPlaceId);
        state.lookupMatchNote = `Selected ${chosen.name} manually`;
        renderLookupPresets();
        renderPlaceDossier();
      });
    }
  }

  function openLookupModal(placeId) {
    if (placeId) {
      state.selectedPlaceId = getPlaceById(placeId).id;
      const chosen = getPlaceById(state.selectedPlaceId);
      state.lookupMatchNote = `Opened verified dossier for ${chosen.name}`;
    }
    renderLookupPresets();
    renderPlaceDossier();
    el.lookupModal.hidden = false;
    syncBodyScroll();
  }

  function closeLookupModal() {
    el.lookupModal.hidden = true;
    syncBodyScroll();
  }

  function smartLocalMatcher(file, dataUrl) {
    return new Promise((resolve) => {
      const nameLower = (file.name || "").toLowerCase();
      for (const place of Store.CAMPUS_PLACES) {
        if (place.keywords.some((kw) => nameLower.includes(kw))) {
          resolve({
            placeId: place.id,
            note: `Local matcher identified "${place.name}" from filename (${file.name})`
          });
          return;
        }
      }

      // Lightweight visual brightness/hue heuristic for generic camera names (e.g. IMG_1024.jpg)
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 24, 24);
        const pixels = ctx.getImageData(0, 0, 24, 24).data;
        let r = 0, g = 0, b = 0;
        const n = pixels.length / 4;
        for (let i = 0; i < pixels.length; i += 4) {
          r += pixels[i];
          g += pixels[i + 1];
          b += pixels[i + 2];
        }
        r /= n; g /= n; b /= n;
        const lum = (r + g + b) / 3;

        let guessId = "main-academic-block";
        if (g > r + 8 && g > b) guessId = "sports-complex";
        else if (lum < 85) guessId = "main-auditorium";
        else if (b > r && lum > 110) guessId = "ece-robotics-labs";
        else if (r > b + 16 && lum > 130) guessId = "campus-cafeteria";
        else if (lum > 165) guessId = "central-library";

        const chosen = getPlaceById(guessId);
        resolve({
          placeId: chosen.id,
          note: `Local fallback matched "${chosen.name}" (use dropdown to switch if needed)`
        });
      };
      img.onerror = () => {
        resolve({
          placeId: "main-academic-block",
          note: "Local fallback loaded Main Academic Block"
        });
      };
      img.src = dataUrl;
    });
  }

  async function callGeminiVision(apiKey, base64Data) {
    const placeList = Store.CAMPUS_PLACES.map((p) => `${p.id}: ${p.name} (${p.blockCode})`).join("\n");
    const prompt = [
      "Identify ONLY visible architectural, classroom, laboratory, library, cafeteria, or sports ground features in this campus photo.",
      "Map it strictly to ONE placeId from this verified Amrita Chennai directory:",
      placeList,
      'Respond ONLY with JSON: {"placeId": "<id>", "reason": "<short visual cue>"}'
    ].join("\n");

    const url = `${GEMINI_VISION_CONFIG.ENDPOINT}?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inline_data: { mime_type: "image/jpeg", data: base64Data } }
            ]
          }
        ]
      })
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Unstructured JSON");
    const parsed = JSON.parse(match[0]);
    const valid = Store.CAMPUS_PLACES.find((p) => p.id === parsed.placeId);
    if (!valid) throw new Error("Invalid placeId");

    return {
      placeId: valid.id,
      note: `Gemini Vision: ${parsed.reason || valid.name}`
    };
  }

  async function processLookupPhoto(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please upload a valid image file (JPG, PNG, WebP).");
      return;
    }

    const dataUrl = await compressFileToDataUrl(file, 960);
    el.lookupIdle.hidden = true;
    el.lookupPreviewWrap.hidden = false;
    el.lookupPreviewImg.src = dataUrl;
    el.lookupPreviewMeta.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;

    state.lookupMatchNote = "Analyzing photo…";
    openLookupModal();

    const activeKey = Store.getGeminiKey() || GEMINI_VISION_CONFIG.API_KEY;
    if (activeKey) {
      try {
        const base64 = dataUrl.split(",")[1];
        const aiResult = await callGeminiVision(activeKey, base64);
        state.selectedPlaceId = aiResult.placeId;
        state.lookupMatchNote = aiResult.note;
        renderLookupPresets();
        renderPlaceDossier();
        return;
      } catch {
        // Fallback smoothly to local matcher if offline or API key fails
      }
    }

    const localResult = await smartLocalMatcher(file, dataUrl);
    state.selectedPlaceId = localResult.placeId;
    state.lookupMatchNote = localResult.note;
    renderLookupPresets();
    renderPlaceDossier();
  }

  function syncGeminiUI() {
    const key = Store.getGeminiKey() || GEMINI_VISION_CONFIG.API_KEY;
    el.geminiApiInput.value = Store.getGeminiKey();
    el.geminiModeStatus.textContent = key
      ? "Active Mode: Gemini Vision Hook Ready (with local fallback)"
      : "Active Mode: Local Matcher + Verified Presets";
  }

  /* ------------------------------------------------------------------------
     Notice / Article Reader Modal
     ------------------------------------------------------------------------ */
  function openReaderModal(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;

    const place = getPlaceById(post.locationId);
    state.activeReaderPostId = postId;

    el.readerCategory.textContent = post.category;
    el.readerUrgent.hidden = !post.urgent;
    el.readerDemo.hidden = !(post.isDemo && state.demoBadgeVisible);
    el.readerDept.textContent = post.department;
    el.readerRef.textContent = post.refId;
    el.readerDate.textContent = post.date;
    el.readerLocationBtn.textContent = `${place.name} →`;
    el.readerLocationBtn.dataset.placeId = place.id;
    el.readerHeadline.textContent = post.headline;
    el.readerSummary.textContent = post.summary;
    el.readerVisual.innerHTML = getPostVisualHTML(post);
    el.readerProse.innerHTML = post.body.map((p) => `<p>${escapeHTML(p)}</p>`).join("");

    el.readerSourceLink.href = post.sourceUrl || "https://www.amrita.edu/campus/chennai/";
    el.readerSourceLabel.textContent = post.sourceLabel || "Amrita Chennai Official Portal";
    el.readerAdminActions.hidden = !state.isAdmin;

    el.readerModal.hidden = false;
    syncBodyScroll();
    el.readerCloseBtn.focus();
  }

  function closeReaderModal() {
    el.readerModal.hidden = true;
    state.activeReaderPostId = null;
    syncBodyScroll();
  }

  async function copyNoticeShareLink() {
    if (!state.activeReaderPostId) return;
    const base = window.location.href.split("#")[0];
    const shareUrl = `${base}#notice=${encodeURIComponent(state.activeReaderPostId)}`;
    window.history.replaceState(null, "", `#notice=${encodeURIComponent(state.activeReaderPostId)}`);
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Notice link copied to clipboard.");
    } catch {
      showToast("Share link updated in browser address bar.");
    }
  }

  /* ------------------------------------------------------------------------
     Admin Login, Compose/Edit & Quick-Import from Website / Instagram
     ------------------------------------------------------------------------ */
  function populateLocationDropdowns() {
    const options = Store.CAMPUS_PLACES.map(
      (p) => `<option value="${escapeHTML(p.id)}">${escapeHTML(p.name)} (${escapeHTML(p.blockCode)})</option>`
    ).join("");
    el.compLocation.innerHTML = options;
    el.impLocation.innerHTML = options;
  }

  function openLoginModal() {
    el.loginError.hidden = true;
    el.loginForm.reset();
    el.loginModal.hidden = false;
    syncBodyScroll();
    el.passcodeInput.focus();
  }

  function closeLoginModal() {
    el.loginModal.hidden = true;
    syncBodyScroll();
  }

  function switchPublisherTab(tabName) {
    const isCompose = tabName === "compose";
    el.composeForm.hidden = !isCompose;
    el.importForm.hidden = isCompose;
    el.pubTabs.forEach((t) => {
      const active = t.dataset.pubTab === tabName;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
  }

  function resetComposeForm() {
    el.composeForm.reset();
    el.composeEditId.value = "";
    state.pendingUploadedImageData = null;
    el.compImagePreviewWrap.hidden = true;
    el.composeError.hidden = true;
    el.composeSubmitBtn.textContent = "Publish to Live Feed";
    el.publisherTitle.textContent = "Publish or Import Official Update";
    el.compDate.value = new Date().toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function openPublisherModal(tabName = "compose", editPostId = null) {
    if (!state.isAdmin) {
      openLoginModal();
      return;
    }

    switchPublisherTab(tabName);
    if (editPostId) {
      const post = state.posts.find((p) => p.id === editPostId);
      if (post) {
        el.composeEditId.value = post.id;
        el.compHeadline.value = post.headline;
        el.compCategory.value = post.category;
        el.compDept.value = post.department;
        el.compLocation.value = post.locationId;
        el.compRef.value = post.refId;
        el.compDate.value = post.date;
        el.compSummary.value = post.summary;
        el.compBody.value = post.body.join("\n\n");
        el.compSourceUrl.value = post.sourceUrl || "";
        el.compUrgent.checked = Boolean(post.urgent);

        if (post.imageUrl && post.imageUrl.startsWith("data:")) {
          state.pendingUploadedImageData = post.imageUrl;
          el.compImagePreview.src = post.imageUrl;
          el.compImagePreviewWrap.hidden = false;
          el.compImageUrl.value = "";
        } else {
          state.pendingUploadedImageData = null;
          el.compImagePreviewWrap.hidden = true;
          el.compImageUrl.value = post.imageUrl || "";
        }

        el.publisherTitle.textContent = "Edit Campus Notice";
        el.composeSubmitBtn.textContent = "Save Notice Changes";
      }
    } else if (tabName === "compose") {
      resetComposeForm();
    } else {
      el.importForm.reset();
      el.importError.hidden = true;
    }

    el.publisherModal.hidden = false;
    syncBodyScroll();
  }

  function closePublisherModal() {
    el.publisherModal.hidden = true;
    syncBodyScroll();
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      clearFilters();
    });

    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.clearSearchBtn.hidden = !state.searchQuery;
      renderFeed();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      el.clearSearchBtn.hidden = true;
      renderFeed();
      el.searchInput.focus();
    });

    el.resetFiltersBtn.addEventListener("click", clearFilters);

    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderFeed();
    });

    // Campus Photo Lookup launches
    el.openLookupHeaderBtn.addEventListener("click", () => openLookupModal());
    el.sidebarOpenFullLookup.addEventListener("click", () => openLookupModal());
    el.footerLookupBtn.addEventListener("click", () => openLookupModal());
    el.lookupCloseBtn.addEventListener("click", closeLookupModal);
    el.lookupModal.addEventListener("click", (e) => {
      if (e.target === el.lookupModal) closeLookupModal();
    });

    // Sidebar dropzone
    el.sidebarDropzone.addEventListener("click", () => el.sidebarFileInput.click());
    el.sidebarDropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.sidebarFileInput.click();
      }
    });
    el.sidebarDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.sidebarDropzone.classList.add("is-dragover");
    });
    el.sidebarDropzone.addEventListener("dragleave", () => {
      el.sidebarDropzone.classList.remove("is-dragover");
    });
    el.sidebarDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.sidebarDropzone.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) processLookupPhoto(file);
    });
    el.sidebarFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) processLookupPhoto(file);
      e.target.value = "";
    });

    // Lookup modal dropzone & camera
    el.lookupBrowseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lookupFileInput.click();
    });
    el.lookupCameraBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lookupCameraInput.click();
    });
    el.lookupDropzone.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (el.lookupPreviewWrap.hidden) el.lookupFileInput.click();
    });
    el.lookupDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.lookupDropzone.classList.add("is-dragover");
    });
    el.lookupDropzone.addEventListener("dragleave", () => {
      el.lookupDropzone.classList.remove("is-dragover");
    });
    el.lookupDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.lookupDropzone.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) processLookupPhoto(file);
    });
    el.lookupFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) processLookupPhoto(file);
    });
    el.lookupCameraInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) processLookupPhoto(file);
    });
    el.lookupClearBtn.addEventListener("click", () => {
      el.lookupFileInput.value = "";
      el.lookupCameraInput.value = "";
      el.lookupPreviewWrap.hidden = true;
      el.lookupIdle.hidden = false;
      el.lookupPreviewImg.removeAttribute("src");
      state.lookupMatchNote = "Cleared photo — pick any landmark preset below.";
      renderPlaceDossier();
    });

    el.saveGeminiBtn.addEventListener("click", () => {
      Store.setGeminiKey(el.geminiApiInput.value);
      syncGeminiUI();
      showToast(Store.getGeminiKey() ? "Gemini Vision key saved locally." : "Gemini key cleared; using local matcher.");
    });

    // Demo Mode Footer Toggle
    el.demoModeToggleBtn.addEventListener("click", () => {
      state.demoBadgeVisible = !state.demoBadgeVisible;
      Store.setDemoBadgeVisible(state.demoBadgeVisible);
      syncDemoBadgeUI();
      renderFeed();
    });

    // Reader Modal
    el.readerCloseBtn.addEventListener("click", closeReaderModal);
    el.readerModal.addEventListener("click", (e) => {
      if (e.target === el.readerModal) closeReaderModal();
    });
    el.readerCopyBtn.addEventListener("click", copyNoticeShareLink);
    el.readerLocationBtn.addEventListener("click", () => {
      const placeId = el.readerLocationBtn.dataset.placeId;
      closeReaderModal();
      openLookupModal(placeId);
    });
    el.readerEditBtn.addEventListener("click", () => {
      const id = state.activeReaderPostId;
      closeReaderModal();
      if (id) openPublisherModal("compose", id);
    });
    el.readerDeleteBtn.addEventListener("click", () => {
      if (!state.isAdmin || !state.activeReaderPostId) return;
      state.posts = Store.deletePost(state.activeReaderPostId);
      closeReaderModal();
      renderFeed();
      showToast("Notice deleted from feed.");
    });

    // Admin Login & Control Bar
    el.topAdminBtn.addEventListener("click", () => {
      if (state.isAdmin) {
        state.isAdmin = false;
        Store.setAdmin(false);
        syncAdminStateUI();
        renderFeed();
        showToast("Logged out. Returned to Read-Only View.");
      } else {
        openLoginModal();
      }
    });
    el.footerAdminBtn.addEventListener("click", () => {
      if (state.isAdmin) openPublisherModal("compose");
      else openLoginModal();
    });
    el.loginCloseBtn.addEventListener("click", closeLoginModal);
    el.loginCancelBtn.addEventListener("click", closeLoginModal);
    el.loginModal.addEventListener("click", (e) => {
      if (e.target === el.loginModal) closeLoginModal();
    });
    el.loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (Store.verifyPasscode(el.passcodeInput.value)) {
        state.isAdmin = true;
        Store.setAdmin(true);
        closeLoginModal();
        syncAdminStateUI();
        renderFeed();
        showToast("Admin session active — Editorial Control Bar unlocked.");
      } else {
        el.loginError.textContent = "Incorrect passcode. Use demo passcode: AMRITA2026";
        el.loginError.hidden = false;
      }
    });

    el.openComposeBtn.addEventListener("click", () => openPublisherModal("compose"));
    el.openImporterBtn.addEventListener("click", () => openPublisherModal("import"));
    el.resetDemoBtn.addEventListener("click", () => {
      state.posts = Store.resetDemoData();
      clearFilters();
      showToast("Demo data reset to the 6 starter campus entries.");
    });
    el.adminLogoutBtn.addEventListener("click", () => {
      state.isAdmin = false;
      Store.setAdmin(false);
      syncAdminStateUI();
      renderFeed();
      showToast("Logged out of Editor session.");
    });

    // Publisher Modal
    el.publisherCloseBtn.addEventListener("click", closePublisherModal);
    el.composeCancelBtn.addEventListener("click", closePublisherModal);
    el.importCancelBtn.addEventListener("click", closePublisherModal);
    el.publisherModal.addEventListener("click", (e) => {
      if (e.target === el.publisherModal) closePublisherModal();
    });
    el.pubTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchPublisherTab(tab.dataset.pubTab));
    });

    el.compImageFile.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const compressed = await compressFileToDataUrl(file, 960);
        state.pendingUploadedImageData = compressed;
        el.compImagePreview.src = compressed;
        el.compImagePreviewWrap.hidden = false;
      } catch {
        showToast("Unable to process selected image file.");
      }
    });

    el.compRemoveImageBtn.addEventListener("click", () => {
      state.pendingUploadedImageData = null;
      el.compImageFile.value = "";
      el.compImagePreviewWrap.hidden = true;
    });

    el.composeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.isAdmin) return;

      const headline = el.compHeadline.value.trim();
      const dept = el.compDept.value.trim();
      const date = el.compDate.value.trim();
      const bodyRaw = el.compBody.value.trim();

      if (!headline || !dept || !date || !bodyRaw) {
        el.composeError.textContent = "Please complete Headline, Issuing Department, Date, and Full Content.";
        el.composeError.hidden = false;
        return;
      }

      const paragraphs = bodyRaw.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      const editId = el.composeEditId.value;
      const sourceUrl = el.compSourceUrl.value.trim() || "https://www.amrita.edu/campus/chennai/";
      const imageUrl = state.pendingUploadedImageData || el.compImageUrl.value.trim() || "";

      const postObj = {
        id: editId || `notice-${Date.now()}`,
        isDemo: false,
        category: el.compCategory.value,
        urgent: el.compUrgent.checked,
        refId: el.compRef.value.trim() || `AVV/CHN/${String(Date.now()).slice(-4)}`,
        department: dept,
        date,
        locationId: el.compLocation.value,
        headline,
        summary: el.compSummary.value.trim() || paragraphs[0].slice(0, 165),
        sourceUrl,
        sourceLabel: sourceUrl.includes("instagram.com") ? "Instagram • @amritachennai" : "Official Campus Source",
        imageUrl,
        body: paragraphs
      };

      state.posts = Store.upsertPost(postObj);
      closePublisherModal();
      renderFeed();
      showToast(editId ? "Notice updated." : "Published to live campus feed.");
    });

    el.importForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.isAdmin) return;

      const url = el.impUrl.value.trim();
      const caption = el.impCaption.value.trim();
      if (!url || !caption) {
        el.importError.textContent = "Please paste both the official post URL and caption/announcement text.";
        el.importError.hidden = false;
        return;
      }

      const lines = caption.split(/\n+/).map((l) => l.trim()).filter(Boolean);
      const rawFirst = lines[0];
      const headline = rawFirst.length > 130 ? `${rawFirst.slice(0, 127)}…` : rawFirst;
      const bodyParagraphs = lines.length > 1 ? lines.slice(1) : [caption];
      const isIg = url.toLowerCase().includes("instagram.com");

      const importedPost = {
        id: `import-${Date.now()}`,
        isDemo: false,
        category: el.impCategory.value,
        urgent: el.impUrgent.checked,
        refId: isIg ? `IG-${String(Date.now()).slice(-4)}` : `WEB-${String(Date.now()).slice(-4)}`,
        department: isIg ? "Official Campus Instagram (@amritachennai)" : "Amrita Chennai Website Portal",
        date: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }),
        locationId: el.impLocation.value,
        headline,
        summary: bodyParagraphs[0].slice(0, 165),
        sourceUrl: url,
        sourceLabel: isIg ? "Imported from @amritachennai" : "Imported from amrita.edu",
        imageUrl: el.impImageUrl.value.trim() || "",
        body: bodyParagraphs
      };

      state.posts = Store.upsertPost(importedPost);
      closePublisherModal();
      renderFeed();
      showToast("Formatted and published imported campus update.");
    });

    // Global Event Delegation for Feed Rows, Presets & Linked Updates
    document.addEventListener("click", (e) => {
      const openPostBtn = e.target.closest("[data-open-post]");
      if (openPostBtn) {
        openReaderModal(openPostBtn.dataset.openPost);
        return;
      }

      const openPlaceBtn = e.target.closest("[data-open-place]");
      if (openPlaceBtn) {
        openLookupModal(openPlaceBtn.dataset.openPlace);
        return;
      }

      const selectPlaceBtn = e.target.closest("[data-select-place]");
      if (selectPlaceBtn) {
        state.selectedPlaceId = selectPlaceBtn.dataset.selectPlace;
        const chosen = getPlaceById(state.selectedPlaceId);
        state.lookupMatchNote = `Verified landmark preset: ${chosen.name}`;
        renderLookupPresets();
        renderPlaceDossier();
        return;
      }

      const jumpPostBtn = e.target.closest("[data-jump-post]");
      if (jumpPostBtn) {
        const postId = jumpPostBtn.dataset.jumpPost;
        closeLookupModal();
        openReaderModal(postId);
        return;
      }

      if (!state.isAdmin) return;

      const editPostBtn = e.target.closest("[data-edit-post]");
      if (editPostBtn) {
        openPublisherModal("compose", editPostBtn.dataset.editPost);
        return;
      }

      const delPostBtn = e.target.closest("[data-delete-post]");
      if (delPostBtn) {
        state.posts = Store.deletePost(delPostBtn.dataset.deletePost);
        renderFeed();
        showToast("Notice deleted.");
      }
    });

    // Keyboard accessibility (Enter/Space on clickable headlines, Esc closes top modal)
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-open-post][role='button']")) {
        e.preventDefault();
        openReaderModal(e.target.closest("[data-open-post]").dataset.openPost);
      }
      if (e.key === "Escape") {
        if (!el.publisherModal.hidden) closePublisherModal();
        else if (!el.loginModal.hidden) closeLoginModal();
        else if (!el.lookupModal.hidden) closeLookupModal();
        else if (!el.readerModal.hidden) closeReaderModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  function init() {
    formatLiveDate();
    populateLocationDropdowns();
    syncAdminStateUI();
    syncDemoBadgeUI();
    syncGeminiUI();
    renderSidebarPresets();
    renderFeed();
    bindEvents();

    // Open shared notice directly if URL hash has #notice=<id>
    const hash = window.location.hash;
    if (hash && hash.startsWith("#notice=")) {
      const targetId = decodeURIComponent(hash.slice("#notice=".length));
      if (state.posts.some((p) => p.id === targetId)) {
        openReaderModal(targetId);
      }
    }
  }

  init();
})();
