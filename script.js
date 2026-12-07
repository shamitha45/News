/* ==========================================================================
   AMRITA CHENNAI DISPATCH — Application Logic (script.js)
   Requires data.js (ChronicleDataStore)
   ========================================================================== */

(function () {
  "use strict";

  const Store = window.ChronicleDataStore;

  /* ------------------------------------------------------------------------
     Architectural / Facility Vector Plates (Clean Tactile Zine Style)
     ------------------------------------------------------------------------ */
  function renderVectorPlate(plateKey, label) {
    const plates = {
      academic: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="96" y="94" width="408" height="172" fill="#FFFFFF" stroke="#141414" stroke-width="1.6"/>
          <rect x="234" y="70" width="132" height="24" fill="#8B1E3F" stroke="#141414" stroke-width="1.4"/>
          <g fill="#ECE9E1" stroke="#141414" stroke-width="1.2">
            <rect x="122" y="122" width="16" height="144"/><rect x="172" y="122" width="16" height="144"/>
            <rect x="222" y="122" width="16" height="144"/><rect x="362" y="122" width="16" height="144"/>
            <rect x="412" y="122" width="16" height="144"/><rect x="462" y="122" width="16" height="144"/>
          </g>
          <rect x="256" y="122" width="88" height="144" fill="#F6F4EF" stroke="#141414" stroke-width="1.5"/>
          <path d="M278 266 V202 A22 22 0 0 1 322 202 V266 Z" fill="#8B1E3F" fill-opacity="0.18" stroke="#8B1E3F" stroke-width="1.5"/>
          <line x1="18" y1="266" x2="582" y2="266" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // ACADEMIC BLOCKS</text>
        </svg>`,
      library: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="64" y="62" width="145" height="204" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <rect x="391" y="62" width="145" height="204" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <g stroke="#141414" stroke-width="1.2">
            <line x1="64" y1="112" x2="209" y2="112"/><line x1="64" y1="162" x2="209" y2="162"/><line x1="64" y1="212" x2="209" y2="212"/>
            <line x1="391" y1="112" x2="536" y2="112"/><line x1="391" y1="162" x2="536" y2="162"/><line x1="391" y1="212" x2="536" y2="212"/>
          </g>
          <g fill="#8B1E3F" stroke="#141414" stroke-width="1">
            <rect x="78" y="78" width="12" height="34"/><rect x="94" y="82" width="10" height="30" fill="#ECE9E1"/>
            <rect x="108" y="76" width="13" height="36" fill="#5C5B57"/><rect x="405" y="128" width="12" height="34"/>
            <rect x="421" y="132" width="14" height="30" fill="#ECE9E1"/><rect x="439" y="126" width="10" height="36" fill="#5C5B57"/>
          </g>
          <rect x="236" y="200" width="128" height="66" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <line x1="300" y1="200" x2="300" y2="138" stroke="#141414" stroke-width="1.8"/>
          <polygon points="274,138 326,138 314,118 286,118" fill="#8B1E3F" stroke="#141414" stroke-width="1.4"/>
          <line x1="18" y1="266" x2="582" y2="266" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // CENTRAL LIBRARY</text>
        </svg>`,
      labs: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="68" y="84" width="210" height="140" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <rect x="84" y="100" width="120" height="84" fill="#141414"/>
          <path d="M90 142 Q108 108 126 142 T162 142 T196 142" fill="none" stroke="#F6F4EF" stroke-width="2"/>
          <circle cx="236" cy="120" r="10" fill="none" stroke="#141414" stroke-width="1.5"/>
          <circle cx="236" cy="154" r="10" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="326" y="168" width="204" height="56" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <path d="M366 168 L386 110 L446 96" fill="none" stroke="#8B1E3F" stroke-width="4" stroke-linecap="round"/>
          <circle cx="386" cy="110" r="6" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <line x1="18" y1="266" x2="582" y2="266" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // LABORATORIES</text>
        </svg>`,
      auditorium: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="86" y="60" width="428" height="154" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <path d="M86 60 Q152 104 86 186 Z" fill="#8B1E3F" stroke="#141414" stroke-width="1.3"/>
          <path d="M514 60 Q448 104 514 186 Z" fill="#8B1E3F" stroke="#141414" stroke-width="1.3"/>
          <rect x="200" y="82" width="200" height="96" fill="#F6F4EF" stroke="#141414" stroke-width="1.2"/>
          <rect x="286" y="158" width="28" height="56" fill="#ECE9E1" stroke="#141414" stroke-width="1.4"/>
          <path d="M114 238 Q300 220 486 238" fill="none" stroke="#141414" stroke-width="1.5"/>
          <path d="M92 260 Q300 240 508 260" fill="none" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // AUDITORIUM</text>
        </svg>`,
      cafeteria: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <polygon points="82,116 300,62 518,116" fill="#8B1E3F" fill-opacity="0.16" stroke="#141414" stroke-width="1.5"/>
          <rect x="108" y="116" width="384" height="150" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <rect x="144" y="192" width="312" height="22" fill="#ECE9E1" stroke="#141414" stroke-width="1.3"/>
          <path d="M276 142 H324 V172 A20 20 0 0 1 276 172 Z" fill="#F6F4EF" stroke="#141414" stroke-width="1.5"/>
          <path d="M324 148 H335 A7 7 0 0 1 335 164 H324" fill="none" stroke="#141414" stroke-width="1.4"/>
          <line x1="18" y1="266" x2="582" y2="266" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // CAFETERIA</text>
        </svg>`,
      sports: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <ellipse cx="300" cy="170" rx="205" ry="88" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <ellipse cx="300" cy="170" rx="126" ry="50" fill="none" stroke="#5C5B57" stroke-width="1.2" stroke-dasharray="5 4"/>
          <rect x="256" y="156" width="88" height="28" fill="#ECE9E1" stroke="#141414" stroke-width="1.3"/>
          <line x1="270" y1="164" x2="270" y2="176" stroke="#8B1E3F" stroke-width="2"/>
          <line x1="330" y1="164" x2="330" y2="176" stroke="#8B1E3F" stroke-width="2"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // SPORTS GROUNDS</text>
        </svg>`,
      hostels: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="94" y="76" width="190" height="190" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <rect x="316" y="96" width="190" height="170" fill="#FFFFFF" stroke="#141414" stroke-width="1.5"/>
          <g fill="#ECE9E1" stroke="#141414" stroke-width="1.1">
            <rect x="118" y="98" width="32" height="26"/><rect x="172" y="98" width="32" height="26"/><rect x="226" y="98" width="32" height="26"/>
            <rect x="118" y="142" width="32" height="26"/><rect x="172" y="142" width="32" height="26"/><rect x="226" y="142" width="32" height="26"/>
            <rect x="340" y="120" width="32" height="26"/><rect x="394" y="120" width="32" height="26"/><rect x="448" y="120" width="32" height="26"/>
            <rect x="340" y="166" width="32" height="26"/><rect x="394" y="166" width="32" height="26"/><rect x="448" y="166" width="32" height="26"/>
          </g>
          <rect x="168" y="210" width="42" height="56" fill="#8B1E3F" fill-opacity="0.2" stroke="#8B1E3F" stroke-width="1.4"/>
          <line x1="18" y1="266" x2="582" y2="266" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // HOSTELS</text>
        </svg>`,
      transport: `
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="600" height="340" fill="#F6F4EF"/>
          <rect x="18" y="18" width="564" height="304" fill="none" stroke="#141414" stroke-width="1.5"/>
          <rect x="118" y="114" width="364" height="112" rx="8" fill="#FFFFFF" stroke="#141414" stroke-width="1.6"/>
          <rect x="118" y="186" width="364" height="15" fill="#8B1E3F"/>
          <g fill="#F6F4EF" stroke="#141414" stroke-width="1.2">
            <rect x="138" y="132" width="54" height="40"/><rect x="202" y="132" width="54" height="40"/>
            <rect x="266" y="132" width="54" height="40"/><rect x="330" y="132" width="54" height="40"/>
            <rect x="396" y="132" width="66" height="46"/>
          </g>
          <circle cx="194" cy="236" r="22" fill="#ECE9E1" stroke="#141414" stroke-width="1.8"/>
          <circle cx="404" cy="236" r="22" fill="#ECE9E1" stroke="#141414" stroke-width="1.8"/>
          <line x1="18" y1="260" x2="582" y2="260" stroke="#141414" stroke-width="1.5"/>
          <text x="34" y="302" font-family="monospace" font-size="11" fill="#5C5B57">FACILITY PLATE // TRANSPORT &amp; BUS BAY</text>
        </svg>`
    };
    return plates[plateKey] || plates.academic;
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    activeSection: "All Updates",
    filterQuery: "",
    viewMode: "feed", // "feed" | "lens"
    isAdmin: Store.isAdminLoggedIn(),
    articles: Store.getArticles(),
    locations: Store.getLocations(),
    selectedLocationId: "academic-blocks",
    lensMatchNote: "Select a verified campus space or upload a photo to inspect its guide.",
    activeReaderArticleId: null,
    pendingArticlePhoto: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    liveDate: document.getElementById("live-date"),
    activeNoticesCount: document.getElementById("active-notices-count"),
    accessModeBadge: document.getElementById("access-mode-badge"),
    openDeskBtn: document.getElementById("open-desk-btn"),
    headerAdminBtn: document.getElementById("header-admin-btn"),
    footerAdminBtn: document.getElementById("footer-admin-btn"),
    publishingStatusText: document.getElementById("publishing-status-text"),
    verifiedSpotsCount: document.getElementById("verified-spots-count"),
    brandHomeLink: document.getElementById("brand-home-link"),

    sectionTabs: document.querySelectorAll(".pill-tab"),
    filterInput: document.getElementById("filter-input"),
    clearFilterBtn: document.getElementById("clear-filter-btn"),
    navLensBtn: document.getElementById("nav-lens-btn"),

    dispatchFeedView: document.getElementById("dispatch-feed-view"),
    adminToolbarBanner: document.getElementById("admin-toolbar-banner"),
    bannerNewPostBtn: document.getElementById("banner-new-post-btn"),
    bannerClearSamplesBtn: document.getElementById("banner-clear-samples-btn"),
    spotlightStrip: document.getElementById("spotlight-strip"),
    feedHeading: document.getElementById("feed-heading"),
    feedCountLabel: document.getElementById("feed-count-label"),
    bentoFeedGrid: document.getElementById("bento-feed-grid"),

    campusLensView: document.getElementById("campus-lens-view"),
    lensBackBtn: document.getElementById("lens-back-btn"),
    footerLensBtn: document.getElementById("footer-lens-btn"),
    lensDropzone: document.getElementById("lens-dropzone"),
    lensFileInput: document.getElementById("lens-file-input"),
    lensCameraInput: document.getElementById("lens-camera-input"),
    lensChooseBtn: document.getElementById("lens-choose-btn"),
    lensSnapBtn: document.getElementById("lens-snap-btn"),
    dropzoneIdle: document.getElementById("dropzone-idle"),
    dropzoneActive: document.getElementById("dropzone-active"),
    lensPreviewImg: document.getElementById("lens-preview-img"),
    lensFileMeta: document.getElementById("lens-file-meta"),
    lensClearBtn: document.getElementById("lens-clear-btn"),
    geminiKeyInput: document.getElementById("gemini-key-input"),
    saveGeminiKeyBtn: document.getElementById("save-gemini-key-btn"),
    geminiStatusText: document.getElementById("gemini-status-text"),
    verifiedZonesGrid: document.getElementById("verified-zones-grid"),
    verifiedGuideSheet: document.getElementById("verified-guide-sheet"),

    readerBackdrop: document.getElementById("reader-backdrop"),
    readerCategory: document.getElementById("reader-category"),
    readerUrgent: document.getElementById("reader-urgent"),
    readerSample: document.getElementById("reader-sample"),
    readerShareBtn: document.getElementById("reader-share-btn"),
    readerCloseBtn: document.getElementById("reader-close-btn"),
    readerSource: document.getElementById("reader-source"),
    readerNoticeId: document.getElementById("reader-notice-id"),
    readerDate: document.getElementById("reader-date"),
    readerHeadline: document.getElementById("reader-headline"),
    readerSummary: document.getElementById("reader-summary"),
    readerFigure: document.getElementById("reader-figure"),
    readerVisual: document.getElementById("reader-visual"),
    readerProse: document.getElementById("reader-prose"),
    readerLocationBox: document.getElementById("reader-location-box"),
    readerLocationName: document.getElementById("reader-location-name"),
    readerOpenGuideBtn: document.getElementById("reader-open-guide-btn"),
    readerAdminControls: document.getElementById("reader-admin-controls"),
    readerEditBtn: document.getElementById("reader-edit-btn"),
    readerDeleteBtn: document.getElementById("reader-delete-btn"),

    loginModalBackdrop: document.getElementById("login-modal-backdrop"),
    loginCloseBtn: document.getElementById("login-close-btn"),
    loginCancelBtn: document.getElementById("login-cancel-btn"),
    adminLoginForm: document.getElementById("admin-login-form"),
    adminPasscodeInput: document.getElementById("admin-passcode-input"),
    loginError: document.getElementById("login-error"),

    deskBackdrop: document.getElementById("desk-backdrop"),
    deskLogoutBtn: document.getElementById("desk-logout-btn"),
    deskCloseBtn: document.getElementById("desk-close-btn"),
    deskTabs: document.querySelectorAll(".desk-tab"),
    deskArticlesPanel: document.getElementById("desk-articles-panel"),
    deskLocationsPanel: document.getElementById("desk-locations-panel"),

    articleEditorForm: document.getElementById("article-editor-form"),
    editArticleId: document.getElementById("edit-article-id"),
    artHeadline: document.getElementById("art-headline"),
    artCategory: document.getElementById("art-category"),
    artFormat: document.getElementById("art-format"),
    artSource: document.getElementById("art-source"),
    artNoticeId: document.getElementById("art-notice-id"),
    artDate: document.getElementById("art-date"),
    artLocation: document.getElementById("art-location"),
    artSummary: document.getElementById("art-summary"),
    artBody: document.getElementById("art-body"),
    artPhoto: document.getElementById("art-photo"),
    artPhotoPreviewWrap: document.getElementById("art-photo-preview-wrap"),
    artPhotoPreview: document.getElementById("art-photo-preview"),
    artPhotoRemoveBtn: document.getElementById("art-photo-remove-btn"),
    artUrgent: document.getElementById("art-urgent"),
    artPinned: document.getElementById("art-pinned"),
    artFormError: document.getElementById("art-form-error"),
    artResetFormBtn: document.getElementById("art-reset-form-btn"),
    artSubmitBtn: document.getElementById("art-submit-btn"),
    deskClearSamplesBtn: document.getElementById("desk-clear-samples-btn"),
    deskRestoreSamplesBtn: document.getElementById("desk-restore-samples-btn"),
    deskArticlesList: document.getElementById("desk-articles-list"),

    locationEditorForm: document.getElementById("location-editor-form"),
    editLocationId: document.getElementById("edit-location-id"),
    locName: document.getElementById("loc-name"),
    locZone: document.getElementById("loc-zone"),
    locBlock: document.getElementById("loc-block"),
    locFacilities: document.getElementById("loc-facilities"),
    locHours: document.getElementById("loc-hours"),
    locPlate: document.getElementById("loc-plate"),
    locVerifiedBy: document.getElementById("loc-verified-by"),
    locFormError: document.getElementById("loc-form-error"),
    locResetFormBtn: document.getElementById("loc-reset-form-btn"),
    locSubmitBtn: document.getElementById("loc-submit-btn"),
    deskLocationsList: document.getElementById("desk-locations-list"),

    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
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

  function getArticleVisualHTML(article) {
    if (article.photoDataUrl) {
      return `<img src="${article.photoDataUrl}" alt="${escapeHTML(article.headline)}" />`;
    }
    const loc = state.locations.find((l) => l.id === article.locationId);
    const plate = article.plate || (loc && loc.plate) || "academic";
    return renderVectorPlate(plate, article.headline);
  }

  function compressImage(file, maxWidth = 960) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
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

  /* ------------------------------------------------------------------------
     Admin Auth & UI Sync
     ------------------------------------------------------------------------ */
  function syncAdminUI() {
    el.accessModeBadge.textContent = state.isAdmin ? "Editor Mode" : "Read-Only Mode";
    el.accessModeBadge.classList.toggle("is-admin", state.isAdmin);
    el.openDeskBtn.hidden = !state.isAdmin;
    el.adminToolbarBanner.hidden = !state.isAdmin || state.viewMode !== "feed";
    el.headerAdminBtn.textContent = state.isAdmin ? "Log out" : "Editor / Admin Login";
    el.footerAdminBtn.textContent = state.isAdmin ? "Open Editorial Desk" : "Editor / Admin Login";
    el.publishingStatusText.textContent = state.isAdmin ? "Editorial Desk Unlocked" : "Verified Editors Only";
    el.activeNoticesCount.textContent = String(state.articles.length);
    el.verifiedSpotsCount.textContent = `${state.locations.length} Verified Spaces`;
  }

  function openLoginModal() {
    if (state.isAdmin) {
      openEditorialDesk();
      return;
    }
    el.loginError.hidden = true;
    el.adminLoginForm.reset();
    el.loginModalBackdrop.hidden = false;
    el.adminPasscodeInput.focus();
  }

  function closeLoginModal() {
    el.loginModalBackdrop.hidden = true;
  }

  function logoutAdmin() {
    state.isAdmin = false;
    Store.setAdminLoggedIn(false);
    closeEditorialDesk();
    syncAdminUI();
    renderFeed();
    showToast("Returned to Read-Only Mode.");
  }

  /* ------------------------------------------------------------------------
     Feed Rendering (Spotlight Strip + Varied Bento Cards)
     ------------------------------------------------------------------------ */
  function getFilteredArticles() {
    const q = state.filterQuery.trim().toLowerCase();
    return state.articles.filter((a) => {
      const catMatch = state.activeSection === "All Updates" || a.category === state.activeSection;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${a.headline} ${a.summary} ${a.source} ${a.noticeId || ""} ${a.category} ${a.body.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function buildCardBadges(article) {
    const urgent = article.urgent ? `<span class="urgent-stamp">Urgent Circular</span>` : "";
    const sample = article.isSample ? `<span class="sample-stamp">Sample Template</span>` : "";
    return `
      <span class="mono-pill">${escapeHTML(article.category)}</span>
      ${urgent}
      ${sample}
    `;
  }

  function buildAdminInlineActions(article) {
    if (!state.isAdmin) return "";
    return `
      <span class="card-actions-inline">
        <button type="button" class="text-btn" data-edit-article="${escapeHTML(article.id)}">Edit</button>
        <button type="button" class="text-btn" data-delete-article="${escapeHTML(article.id)}">Delete</button>
      </span>
    `;
  }

  function renderSpotlightStrip(filtered) {
    const spotlight =
      filtered.find((a) => a.pinned) ||
      filtered[0] ||
      null;

    const urgentItems = state.articles.filter((a) => a.urgent).slice(0, 3);

    if (!spotlight && !urgentItems.length) {
      el.spotlightStrip.innerHTML = "";
      return;
    }

    const pinboardHTML = spotlight
      ? `
        <article class="pinboard-card">
          <div>
            <div class="pinboard-kicker-row">
              <span class="mono-pill mono-pill-maroon">PINBOARD DISPATCH</span>
              ${buildCardBadges(spotlight)}
            </div>
            <h2 class="pinboard-headline" data-open-article="${escapeHTML(spotlight.id)}" tabindex="0" role="button">
              ${escapeHTML(spotlight.headline)}
            </h2>
            <p class="pinboard-summary">${escapeHTML(spotlight.summary || spotlight.body[0] || "")}</p>
            <div class="pinboard-footer">
              <span class="mono-label">${escapeHTML(spotlight.source)} • ${escapeHTML(spotlight.dateLabel)}</span>
              <div class="card-actions-inline">
                ${buildAdminInlineActions(spotlight)}
                <button type="button" class="text-btn" data-open-article="${escapeHTML(spotlight.id)}">Read Dispatch &rarr;</button>
              </div>
            </div>
          </div>
          <div class="pinboard-visual" data-open-article="${escapeHTML(spotlight.id)}">
            ${getArticleVisualHTML(spotlight)}
          </div>
        </article>
      `
      : `<div></div>`;

    const urgentHTML = `
      <aside class="circulars-bento-tile" aria-label="Urgent Campus Circulars">
        <div>
          <div class="tile-head">
            <h3>Urgent Circulars</h3>
            <span class="urgent-stamp">${urgentItems.length} Active</span>
          </div>
          <ul class="urgent-list">
            ${
              urgentItems.length
                ? urgentItems
                    .map(
                      (u) => `
                  <li>
                    <button type="button" class="urgent-list-btn" data-open-article="${escapeHTML(u.id)}">
                      <span class="mono-label">${escapeHTML(u.noticeId || u.category)} • ${escapeHTML(u.dateLabel)}</span>
                      <strong>${escapeHTML(u.headline)}</strong>
                      <span class="mono-label">${escapeHTML(u.source)}</span>
                    </button>
                  </li>
                `
                    )
                    .join("")
                : `<li class="mono-label">No urgent circulars currently flagged.</li>`
            }
          </ul>
        </div>
        <p class="tile-footnote">
          Official circulars marked urgent appear here with ochre priority framing.
        </p>
      </aside>
    `;

    el.spotlightStrip.innerHTML = pinboardHTML + urgentHTML;
    return spotlight ? spotlight.id : null;
  }

  function renderVariedCard(article) {
    const format = article.format || "slip";

    if (format === "feature") {
      return `
        <article class="card-feature">
          <div>
            <div class="card-badges">${buildCardBadges(article)}</div>
            <h3 class="card-title" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">${escapeHTML(article.headline)}</h3>
            <p class="card-summary">${escapeHTML(article.summary || article.body[0] || "")}</p>
            <div class="card-meta-footer">
              <span class="mono-label">${escapeHTML(article.source)} • ${escapeHTML(article.dateLabel)}</span>
              <div class="card-actions-inline">
                ${buildAdminInlineActions(article)}
                <button type="button" class="text-btn" data-open-article="${escapeHTML(article.id)}">Open &rarr;</button>
              </div>
            </div>
          </div>
          <div class="card-feature-visual" data-open-article="${escapeHTML(article.id)}">
            ${getArticleVisualHTML(article)}
          </div>
        </article>
      `;
    }

    if (format === "visual") {
      return `
        <article class="card-visual">
          <div class="card-visual-media" data-open-article="${escapeHTML(article.id)}">
            ${getArticleVisualHTML(article)}
          </div>
          <div class="card-visual-body">
            <div class="card-badges">${buildCardBadges(article)}</div>
            <h3 class="card-title" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">${escapeHTML(article.headline)}</h3>
            <p class="card-summary">${escapeHTML(article.summary || article.body[0] || "")}</p>
            <div class="card-meta-footer">
              <span class="mono-label">${escapeHTML(article.source)} • ${escapeHTML(article.dateLabel)}</span>
              <div class="card-actions-inline">
                ${buildAdminInlineActions(article)}
                <button type="button" class="text-btn" data-open-article="${escapeHTML(article.id)}">Read &rarr;</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    // Default: Stamped Notice Slip Card ("slip")
    return `
      <article class="card-slip ${article.urgent ? "is-urgent-slip" : ""}">
        <div>
          <div class="slip-top-stamp">
            <span class="mono-label">${escapeHTML(article.noticeId || "NOTICE SLIP")}</span>
            <span class="mono-label">${escapeHTML(article.dateLabel)}</span>
          </div>
          <div class="card-badges">${buildCardBadges(article)}</div>
          <h3 class="card-title" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">${escapeHTML(article.headline)}</h3>
          <p class="card-summary">${escapeHTML(article.summary || article.body[0] || "")}</p>
        </div>
        <div class="card-meta-footer">
          <span class="mono-label">${escapeHTML(article.source)}</span>
          <div class="card-actions-inline">
            ${buildAdminInlineActions(article)}
            <button type="button" class="text-btn" data-open-article="${escapeHTML(article.id)}">Read Slip &rarr;</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFeed() {
    const isLens = state.viewMode === "lens";
    el.dispatchFeedView.hidden = isLens;
    el.campusLensView.hidden = !isLens;
    el.navLensBtn.setAttribute("aria-pressed", String(isLens));
    el.adminToolbarBanner.hidden = !state.isAdmin || isLens;

    el.sectionTabs.forEach((btn) => {
      const active = !isLens && btn.dataset.section === state.activeSection;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (isLens) {
      renderVerifiedZones();
      renderVerifiedGuideSheet();
      return;
    }

    const filtered = getFilteredArticles();
    const spotlightId = renderSpotlightStrip(filtered);
    const remaining = filtered.filter((a) => a.id !== spotlightId);

    el.feedHeading.textContent =
      state.activeSection === "All Updates" ? "Campus Bento & Notice Slips" : state.activeSection;
    el.feedCountLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}`;

    if (!filtered.length) {
      el.bentoFeedGrid.innerHTML = `
        <div class="empty-feed-box">
          <h3>No matching dispatches</h3>
          <p class="card-summary">Try another section pill or clear your filter text.</p>
          <button type="button" class="btn-secondary" id="reset-empty-btn">Show All Updates</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-empty-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeSection = "All Updates";
          state.filterQuery = "";
          el.filterInput.value = "";
          el.clearFilterBtn.hidden = true;
          renderFeed();
        });
      }
      return;
    }

    const cardsToRender = remaining.length ? remaining : filtered;
    el.bentoFeedGrid.innerHTML = cardsToRender.map(renderVariedCard).join("");
  }

  /* ------------------------------------------------------------------------
     Reader Slide-Over Sheet
     ------------------------------------------------------------------------ */
  function openReaderSheet(id) {
    const article = state.articles.find((a) => a.id === id);
    if (!article) return;

    state.activeReaderArticleId = id;
    el.readerCategory.textContent = article.category;
    el.readerUrgent.hidden = !article.urgent;
    el.readerSample.hidden = !article.isSample;
    el.readerSource.textContent = article.source;
    el.readerNoticeId.textContent = article.noticeId || "DISPATCH";
    el.readerDate.textContent = article.dateLabel;
    el.readerHeadline.textContent = article.headline;
    el.readerSummary.textContent = article.summary || "";
    el.readerSummary.hidden = !article.summary;
    el.readerVisual.innerHTML = getArticleVisualHTML(article);
    el.readerProse.innerHTML = article.body.map((p) => `<p>${escapeHTML(p)}</p>`).join("");

    const loc = state.locations.find((l) => l.id === article.locationId);
    if (loc) {
      el.readerLocationBox.hidden = false;
      el.readerLocationName.textContent = loc.name;
      el.readerOpenGuideBtn.dataset.locationId = loc.id;
    } else {
      el.readerLocationBox.hidden = true;
    }

    el.readerAdminControls.hidden = !state.isAdmin;
    el.readerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    el.readerCloseBtn.focus();
  }

  function closeReaderSheet() {
    el.readerBackdrop.hidden = true;
    state.activeReaderArticleId = null;
    if (el.deskBackdrop.hidden && el.loginModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  async function copyDispatchLink() {
    if (!state.activeReaderArticleId) return;
    const url = `${window.location.href.split("#")[0]}#dispatch=${encodeURIComponent(state.activeReaderArticleId)}`;
    window.history.replaceState(null, "", `#dispatch=${encodeURIComponent(state.activeReaderArticleId)}`);
    try {
      await navigator.clipboard.writeText(url);
      showToast("Dispatch link copied to clipboard.");
    } catch {
      showToast("URL updated with dispatch link.");
    }
  }

  /* ------------------------------------------------------------------------
     Campus Lens ("Snap & Explore Campus" + Verified Campus Guide)
     ------------------------------------------------------------------------ */
  function openCampusLens(locationId) {
    state.viewMode = "lens";
    if (locationId && state.locations.some((l) => l.id === locationId)) {
      state.selectedLocationId = locationId;
      const loc = state.locations.find((l) => l.id === locationId);
      state.lensMatchNote = `Viewing verified directory entry for ${loc.name}`;
    }
    renderFeed();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderVerifiedZones() {
    el.verifiedZonesGrid.innerHTML = state.locations
      .map((loc) => {
        const selected = loc.id === state.selectedLocationId;
        return `
          <button type="button" class="zone-card-btn ${selected ? "is-selected" : ""}" data-select-zone="${escapeHTML(loc.id)}">
            <div class="zone-thumb">${renderVectorPlate(loc.plate, loc.name)}</div>
            <div>
              <strong>${escapeHTML(loc.name)}</strong>
              <span>${escapeHTML(loc.zone)}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderVerifiedGuideSheet() {
    const loc = state.locations.find((l) => l.id === state.selectedLocationId) || state.locations[0];
    if (!loc) return;

    const options = state.locations
      .map((l) => `<option value="${escapeHTML(l.id)}" ${l.id === loc.id ? "selected" : ""}>${escapeHTML(l.name)}</option>`)
      .join("");

    const taggedUpdates = state.articles.filter((a) => a.locationId === loc.id);

    el.verifiedGuideSheet.innerHTML = `
      <div class="guide-match-row">
        <span><strong>Directory Match:</strong> ${escapeHTML(state.lensMatchNote)}</span>
        <label>
          <span class="sr-only">Switch campus zone</span>
          <select id="guide-zone-select" aria-label="Switch verified campus zone">${options}</select>
        </label>
      </div>

      <div class="guide-head">
        <div class="guide-plate-box">${renderVectorPlate(loc.plate, loc.name)}</div>
        <div>
          <span class="mono-pill">${escapeHTML(loc.zone)}</span>
          <h3 class="guide-place-name">${escapeHTML(loc.name)}</h3>
          <span class="mono-label">${escapeHTML(loc.verifiedBy || "Verified Campus Space")}</span>
        </div>
      </div>

      <div class="guide-blocks-stack">
        <div class="guide-info-box">
          <h4>Block / Floor Info</h4>
          <p>${escapeHTML(loc.blockFloor)}</p>
        </div>

        <div class="guide-info-box">
          <h4>Departments &amp; Facilities</h4>
          <ul>
            ${loc.facilities.map((f) => `<li>${escapeHTML(f)}</li>`).join("")}
          </ul>
        </div>

        <div class="guide-info-box">
          <h4>Open Hours</h4>
          <p>${escapeHTML(loc.openHours)}</p>
        </div>

        <div class="guide-info-box">
          <h4>Recent Official Updates Tagged Here (${taggedUpdates.length})</h4>
          ${
            taggedUpdates.length
              ? `<ul>${taggedUpdates
                  .map(
                    (a) =>
                      `<li><button type="button" class="text-btn" data-open-article="${escapeHTML(a.id)}">${escapeHTML(a.headline)}</button> <span class="mono-label">(${escapeHTML(a.dateLabel)})</span></li>`
                  )
                  .join("")}</ul>`
              : `<p>No recent updates tagged to this space.</p>`
          }
        </div>
      </div>
    `;

    const selectEl = document.getElementById("guide-zone-select");
    if (selectEl) {
      selectEl.addEventListener("change", (e) => {
        state.selectedLocationId = e.target.value;
        const chosen = state.locations.find((l) => l.id === state.selectedLocationId);
        state.lensMatchNote = `Selected ${chosen ? chosen.name : "campus space"} from directory`;
        renderVerifiedZones();
        renderVerifiedGuideSheet();
      });
    }
  }

  function matchLocalDirectory(file) {
    const nameLower = (file.name || "").toLowerCase();
    for (const loc of state.locations) {
      if ((loc.keywords || []).some((kw) => nameLower.includes(kw))) {
        return {
          locationId: loc.id,
          note: `Matched "${loc.name}" from image filename cues — confirm via dropdown if needed`
        };
      }
    }
    return {
      locationId: state.selectedLocationId,
      note: "Photo attached — select the matching verified campus zone from the directory"
    };
  }

  async function matchWithGeminiVision(apiKey, base64Data) {
    const directoryList = state.locations
      .map((l) => `${l.id}: ${l.name} (${l.zone})`)
      .join("\n");

    const prompt = [
      "You are assisting with a campus facility directory for Amrita Vishwa Vidyapeetham, Chennai Campus.",
      "Identify ONLY visible architectural, classroom, laboratory, library, dining, sports, hostel, or bus-bay features in the image.",
      "Match the image strictly to ONE locationId from this admin-verified directory:",
      directoryList,
      "Do NOT guess or fabricate room numbers, schedules, history, or facts not visible.",
      'Respond ONLY with valid JSON: {"locationId": "<id>", "reason": "<brief 8-12 word description of visible features>"}'
    ].join("\n");

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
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

    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Unstructured response");
    const parsed = JSON.parse(match[0]);
    const validLoc = state.locations.find((l) => l.id === parsed.locationId);
    if (!validLoc) throw new Error("Location ID not in verified directory");

    return {
      locationId: validLoc.id,
      note: `Gemini Vision (visible cues): ${parsed.reason || validLoc.name}`
    };
  }

  async function handleLensFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please select a valid image file.");
      return;
    }

    const dataUrl = await compressImage(file, 960);
    el.dropzoneIdle.hidden = true;
    el.dropzoneActive.hidden = false;
    el.lensPreviewImg.src = dataUrl;
    el.lensFileMeta.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;

    state.lensMatchNote = "Inspecting visible features…";
    renderVerifiedGuideSheet();

    const apiKey = Store.getGeminiApiKey();
    if (apiKey) {
      try {
        const base64 = dataUrl.split(",")[1];
        const visionResult = await matchWithGeminiVision(apiKey, base64);
        state.selectedLocationId = visionResult.locationId;
        state.lensMatchNote = visionResult.note;
        renderVerifiedZones();
        renderVerifiedGuideSheet();
        return;
      } catch {
        // Fallback cleanly to local directory matching without fabricating details
      }
    }

    const localResult = matchLocalDirectory(file);
    state.selectedLocationId = localResult.locationId;
    state.lensMatchNote = localResult.note;
    renderVerifiedZones();
    renderVerifiedGuideSheet();
  }

  function syncGeminiStatus() {
    const key = Store.getGeminiApiKey();
    el.geminiKeyInput.value = key;
    el.geminiStatusText.textContent = key
      ? "Gemini Vision key saved (strict directory matching enabled)"
      : "Local directory matcher active";
  }

  /* ------------------------------------------------------------------------
     Admin Editorial Desk (Articles CRUD & Verified Locations CRUD)
     ------------------------------------------------------------------------ */
  function populateLocationSelectOptions() {
    el.artLocation.innerHTML = state.locations
      .map((l) => `<option value="${escapeHTML(l.id)}">${escapeHTML(l.name)}</option>`)
      .join("");
  }

  function resetArticleEditorForm() {
    el.articleEditorForm.reset();
    el.editArticleId.value = "";
    state.pendingArticlePhoto = null;
    el.artPhotoPreviewWrap.hidden = true;
    el.artFormError.hidden = true;
    el.artSubmitBtn.textContent = "Publish Verified Dispatch";
    el.artDate.value = new Date().toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function loadArticleIntoEditor(id) {
    const art = state.articles.find((a) => a.id === id);
    if (!art) return;
    switchDeskTab("articles");
    el.editArticleId.value = art.id;
    el.artHeadline.value = art.headline;
    el.artCategory.value = art.category;
    el.artFormat.value = art.format || "slip";
    el.artSource.value = art.source;
    el.artNoticeId.value = art.noticeId || "";
    el.artDate.value = art.dateLabel;
    el.artLocation.value = art.locationId || state.locations[0]?.id || "";
    el.artSummary.value = art.summary || "";
    el.artBody.value = art.body.join("\n\n");
    el.artUrgent.checked = Boolean(art.urgent);
    el.artPinned.checked = Boolean(art.pinned);

    if (art.photoDataUrl) {
      state.pendingArticlePhoto = art.photoDataUrl;
      el.artPhotoPreview.src = art.photoDataUrl;
      el.artPhotoPreviewWrap.hidden = false;
    } else {
      state.pendingArticlePhoto = null;
      el.artPhotoPreviewWrap.hidden = true;
    }

    el.artFormError.hidden = true;
    el.artSubmitBtn.textContent = "Save Dispatch Changes";
    openEditorialDesk();
  }

  function renderDeskArticlesList() {
    el.deskArticlesList.innerHTML = state.articles
      .map(
        (a) => `
      <li class="manage-item-row">
        <div class="manage-item-info">
          <strong>${escapeHTML(a.headline)}</strong>
          <span>${escapeHTML(a.category)} • ${escapeHTML(a.source)}${a.isSample ? " • Sample Template" : ""}</span>
        </div>
        <div class="manage-item-btns">
          <button type="button" class="text-btn" data-edit-article="${escapeHTML(a.id)}">Edit</button>
          <button type="button" class="text-btn" data-delete-article="${escapeHTML(a.id)}">Delete</button>
        </div>
      </li>
    `
      )
      .join("");
  }

  function resetLocationEditorForm() {
    el.locationEditorForm.reset();
    el.editLocationId.value = "";
    el.locFormError.hidden = true;
    el.locSubmitBtn.textContent = "Save Verified Place";
  }

  function loadLocationIntoEditor(id) {
    const loc = state.locations.find((l) => l.id === id);
    if (!loc) return;
    switchDeskTab("locations");
    el.editLocationId.value = loc.id;
    el.locName.value = loc.name;
    el.locZone.value = loc.zone;
    el.locBlock.value = loc.blockFloor;
    el.locFacilities.value = loc.facilities.join("\n");
    el.locHours.value = loc.openHours;
    el.locPlate.value = loc.plate || "academic";
    el.locVerifiedBy.value = loc.verifiedBy || "";
    el.locFormError.hidden = true;
    el.locSubmitBtn.textContent = "Update Campus Place";
  }

  function renderDeskLocationsList() {
    el.deskLocationsList.innerHTML = state.locations
      .map(
        (l) => `
      <li class="manage-item-row">
        <div class="manage-item-info">
          <strong>${escapeHTML(l.name)}</strong>
          <span>${escapeHTML(l.zone)} • ${escapeHTML(l.openHours)}</span>
        </div>
        <div class="manage-item-btns">
          <button type="button" class="text-btn" data-edit-location="${escapeHTML(l.id)}">Edit</button>
          <button type="button" class="text-btn" data-delete-location="${escapeHTML(l.id)}">Delete</button>
        </div>
      </li>
    `
      )
      .join("");
  }

  function switchDeskTab(tabName) {
    const isArticles = tabName === "articles";
    el.deskArticlesPanel.hidden = !isArticles;
    el.deskLocationsPanel.hidden = isArticles;
    el.deskTabs.forEach((t) => {
      const active = t.dataset.deskTab === tabName;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
  }

  function openEditorialDesk() {
    if (!state.isAdmin) {
      openLoginModal();
      return;
    }
    populateLocationSelectOptions();
    renderDeskArticlesList();
    renderDeskLocationsList();
    el.deskBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeEditorialDesk() {
    el.deskBackdrop.hidden = true;
    if (el.readerBackdrop.hidden && el.loginModalBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      state.viewMode = "feed";
      state.activeSection = "All Updates";
      renderFeed();
    });

    el.sectionTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.viewMode = "feed";
        state.activeSection = tab.dataset.section;
        renderFeed();
      });
    });

    el.filterInput.addEventListener("input", () => {
      state.filterQuery = el.filterInput.value;
      el.clearFilterBtn.hidden = !state.filterQuery;
      if (state.viewMode === "lens") state.viewMode = "feed";
      renderFeed();
    });

    el.clearFilterBtn.addEventListener("click", () => {
      state.filterQuery = "";
      el.filterInput.value = "";
      el.clearFilterBtn.hidden = true;
      renderFeed();
      el.filterInput.focus();
    });

    el.navLensBtn.addEventListener("click", () => {
      if (state.viewMode === "lens") {
        state.viewMode = "feed";
        renderFeed();
      } else {
        openCampusLens();
      }
    });

    el.lensBackBtn.addEventListener("click", () => {
      state.viewMode = "feed";
      renderFeed();
    });

    el.footerLensBtn.addEventListener("click", () => openCampusLens());

    // Admin auth triggers
    el.headerAdminBtn.addEventListener("click", () => {
      if (state.isAdmin) logoutAdmin();
      else openLoginModal();
    });
    el.footerAdminBtn.addEventListener("click", () => {
      if (state.isAdmin) openEditorialDesk();
      else openLoginModal();
    });
    el.openDeskBtn.addEventListener("click", openEditorialDesk);
    el.bannerNewPostBtn.addEventListener("click", () => {
      resetArticleEditorForm();
      switchDeskTab("articles");
      openEditorialDesk();
    });
    el.bannerClearSamplesBtn.addEventListener("click", () => {
      state.articles = Store.clearSampleTemplates();
      syncAdminUI();
      renderFeed();
      renderDeskArticlesList();
      showToast("Removed all [Sample Template] posts.");
    });

    el.loginCloseBtn.addEventListener("click", closeLoginModal);
    el.loginCancelBtn.addEventListener("click", closeLoginModal);
    el.loginModalBackdrop.addEventListener("click", (e) => {
      if (e.target === el.loginModalBackdrop) closeLoginModal();
    });

    el.adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (Store.verifyAdminPasscode(el.adminPasscodeInput.value)) {
        state.isAdmin = true;
        Store.setAdminLoggedIn(true);
        closeLoginModal();
        syncAdminUI();
        renderFeed();
        resetArticleEditorForm();
        openEditorialDesk();
        showToast("Editorial Desk unlocked.");
      } else {
        el.loginError.textContent = "Incorrect passcode. Check ADMIN_PASSCODE in data.js (demo: AMRITA2026).";
        el.loginError.hidden = false;
      }
    });

    // Editorial Desk controls
    el.deskLogoutBtn.addEventListener("click", logoutAdmin);
    el.deskCloseBtn.addEventListener("click", closeEditorialDesk);
    el.deskBackdrop.addEventListener("click", (e) => {
      if (e.target === el.deskBackdrop) closeEditorialDesk();
    });

    el.deskTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchDeskTab(tab.dataset.deskTab));
    });

    el.artPhoto.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const compressed = await compressImage(file, 960);
        state.pendingArticlePhoto = compressed;
        el.artPhotoPreview.src = compressed;
        el.artPhotoPreviewWrap.hidden = false;
      } catch {
        showToast("Could not process attached image.");
      }
    });

    el.artPhotoRemoveBtn.addEventListener("click", () => {
      state.pendingArticlePhoto = null;
      el.artPhoto.value = "";
      el.artPhotoPreviewWrap.hidden = true;
    });

    el.artResetFormBtn.addEventListener("click", resetArticleEditorForm);

    el.articleEditorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.isAdmin) return;

      const headline = el.artHeadline.value.trim();
      const source = el.artSource.value.trim();
      const dateLabel = el.artDate.value.trim();
      const bodyRaw = el.artBody.value.trim();

      if (!headline || !source || !dateLabel || !bodyRaw) {
        el.artFormError.textContent = "Please complete Headline, Official Source, Date Label, and Full Dispatch Text.";
        el.artFormError.hidden = false;
        return;
      }

      const paragraphs = bodyRaw.split(/\n+/).map((p) => p.trim()).filter(Boolean);
      const locId = el.artLocation.value;
      const locObj = state.locations.find((l) => l.id === locId);
      const existingId = el.editArticleId.value;

      const articleObj = {
        id: existingId || `dispatch-${Date.now()}`,
        isSample: false,
        pinned: el.artPinned.checked,
        format: el.artFormat.value,
        category: el.artCategory.value,
        urgent: el.artUrgent.checked,
        noticeId: el.artNoticeId.value.trim() || `AVV-${String(Date.now()).slice(-4)}`,
        headline,
        summary: el.artSummary.value.trim() || paragraphs[0].slice(0, 165),
        source,
        dateLabel,
        locationId: locId,
        plate: (locObj && locObj.plate) || "academic",
        photoDataUrl: state.pendingArticlePhoto || null,
        body: paragraphs
      };

      state.articles = Store.upsertArticle(articleObj);
      resetArticleEditorForm();
      syncAdminUI();
      renderDeskArticlesList();
      renderFeed();
      showToast(existingId ? "Dispatch updated." : "Verified dispatch published.");
    });

    el.deskClearSamplesBtn.addEventListener("click", () => {
      state.articles = Store.clearSampleTemplates();
      syncAdminUI();
      renderDeskArticlesList();
      renderFeed();
      showToast("All [Sample Template] posts deleted.");
    });

    el.deskRestoreSamplesBtn.addEventListener("click", () => {
      state.articles = Store.restoreStarterTemplates();
      syncAdminUI();
      renderDeskArticlesList();
      renderFeed();
      showToast("Starter templates restored.");
    });

    el.locResetFormBtn.addEventListener("click", resetLocationEditorForm);

    el.locationEditorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.isAdmin) return;

      const name = el.locName.value.trim();
      const zone = el.locZone.value.trim();
      const blockFloor = el.locBlock.value.trim();
      const facilities = el.locFacilities.value.split(/\n+/).map((f) => f.trim()).filter(Boolean);
      const openHours = el.locHours.value.trim();

      if (!name || !zone || !blockFloor || !facilities.length || !openHours) {
        el.locFormError.textContent = "Please fill in all verified location fields.";
        el.locFormError.hidden = false;
        return;
      }

      const existingId = el.editLocationId.value;
      const slug = existingId || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `loc-${Date.now()}`;
      const existing = state.locations.find((l) => l.id === slug);

      const locObj = {
        id: slug,
        name,
        zone,
        blockFloor,
        facilities,
        openHours,
        plate: el.locPlate.value,
        keywords: existing?.keywords || name.toLowerCase().split(/\s+/),
        verifiedBy: el.locVerifiedBy.value.trim() || "Verified by Campus Admin"
      };

      state.locations = Store.upsertLocation(locObj);
      state.selectedLocationId = locObj.id;
      resetLocationEditorForm();
      populateLocationSelectOptions();
      syncAdminUI();
      renderDeskLocationsList();
      renderFeed();
      showToast(`Saved "${locObj.name}" to Verified Campus Guide.`);
    });

    // Reader Sheet
    el.readerCloseBtn.addEventListener("click", closeReaderSheet);
    el.readerBackdrop.addEventListener("click", (e) => {
      if (e.target === el.readerBackdrop) closeReaderSheet();
    });
    el.readerShareBtn.addEventListener("click", copyDispatchLink);
    el.readerOpenGuideBtn.addEventListener("click", () => {
      const locId = el.readerOpenGuideBtn.dataset.locationId;
      closeReaderSheet();
      openCampusLens(locId);
    });
    el.readerEditBtn.addEventListener("click", () => {
      const id = state.activeReaderArticleId;
      closeReaderSheet();
      if (id) loadArticleIntoEditor(id);
    });
    el.readerDeleteBtn.addEventListener("click", () => {
      if (!state.isAdmin || !state.activeReaderArticleId) return;
      state.articles = Store.deleteArticle(state.activeReaderArticleId);
      closeReaderSheet();
      syncAdminUI();
      renderDeskArticlesList();
      renderFeed();
      showToast("Dispatch deleted.");
    });

    // Campus Lens upload & camera
    el.lensChooseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lensFileInput.click();
    });
    el.lensSnapBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lensCameraInput.click();
    });
    el.lensDropzone.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (el.dropzoneActive.hidden) el.lensFileInput.click();
    });
    el.lensDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.lensDropzone.classList.add("is-dragover");
    });
    el.lensDropzone.addEventListener("dragleave", () => {
      el.lensDropzone.classList.remove("is-dragover");
    });
    el.lensDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.lensDropzone.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleLensFile(file);
    });
    el.lensFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) handleLensFile(file);
    });
    el.lensCameraInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) handleLensFile(file);
    });
    el.lensClearBtn.addEventListener("click", () => {
      el.lensFileInput.value = "";
      el.lensCameraInput.value = "";
      el.dropzoneActive.hidden = true;
      el.dropzoneIdle.hidden = false;
      el.lensPreviewImg.removeAttribute("src");
      state.lensMatchNote = "Photo cleared — select any verified campus zone below.";
      renderVerifiedGuideSheet();
    });
    el.saveGeminiKeyBtn.addEventListener("click", () => {
      Store.setGeminiApiKey(el.geminiKeyInput.value);
      syncGeminiStatus();
      showToast(Store.getGeminiApiKey() ? "Gemini Vision key saved locally." : "API key cleared.");
    });

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const openArt = e.target.closest("[data-open-article]");
      if (openArt) {
        openReaderSheet(openArt.dataset.openArticle);
        return;
      }

      const zoneBtn = e.target.closest("[data-select-zone]");
      if (zoneBtn) {
        state.selectedLocationId = zoneBtn.dataset.selectZone;
        const loc = state.locations.find((l) => l.id === state.selectedLocationId);
        state.lensMatchNote = `Selected ${loc ? loc.name : "campus space"}`;
        renderVerifiedZones();
        renderVerifiedGuideSheet();
        return;
      }

      if (!state.isAdmin) return;

      const editArt = e.target.closest("[data-edit-article]");
      if (editArt) {
        loadArticleIntoEditor(editArt.dataset.editArticle);
        return;
      }

      const delArt = e.target.closest("[data-delete-article]");
      if (delArt) {
        state.articles = Store.deleteArticle(delArt.dataset.deleteArticle);
        syncAdminUI();
        renderDeskArticlesList();
        renderFeed();
        showToast("Dispatch removed.");
        return;
      }

      const editLoc = e.target.closest("[data-edit-location]");
      if (editLoc) {
        loadLocationIntoEditor(editLoc.dataset.editLocation);
        return;
      }

      const delLoc = e.target.closest("[data-delete-location]");
      if (delLoc) {
        if (state.locations.length <= 1) {
          showToast("Keep at least one campus zone in the directory.");
          return;
        }
        state.locations = Store.deleteLocation(delLoc.dataset.deleteLocation);
        if (state.selectedLocationId === delLoc.dataset.deleteLocation) {
          state.selectedLocationId = state.locations[0].id;
        }
        populateLocationSelectOptions();
        syncAdminUI();
        renderDeskLocationsList();
        renderFeed();
        showToast("Location entry deleted.");
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest("[data-open-article][role='button']")) {
        e.preventDefault();
        openReaderSheet(e.target.closest("[data-open-article]").dataset.openArticle);
      }
      if (e.key === "Escape") {
        if (!el.loginModalBackdrop.hidden) closeLoginModal();
        else if (!el.deskBackdrop.hidden) closeEditorialDesk();
        else if (!el.readerBackdrop.hidden) closeReaderSheet();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    formatLiveDate();
    syncAdminUI();
    syncGeminiStatus();
    populateLocationSelectOptions();
    renderFeed();
    bindEvents();

    // Open shared dispatch if URL has #dispatch=<id>
    const hash = window.location.hash;
    if (hash && hash.startsWith("#dispatch=")) {
      const targetId = decodeURIComponent(hash.slice("#dispatch=".length));
      if (state.articles.some((a) => a.id === targetId)) {
        openReaderSheet(targetId);
      }
    }
  }

  init();
})();
