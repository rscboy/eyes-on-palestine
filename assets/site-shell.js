(function () {
  if (window.__echoesSiteShellLoaded) return;
  window.__echoesSiteShellLoaded = true;

  const isAdmin = /\/admin(?:\.html)?$/i.test(window.location.pathname);
  if (isAdmin) return;

  const isTimeline = /\/timeline(?:\.html)?$/i.test(window.location.pathname);
  const isArchiveWorkspace = document.body?.dataset.archiveWorkspace === "timeline";
  const isVoices = /\/blog(?:\/|\.html|$)/i.test(window.location.pathname);
  const brand = `<a href="/" class="site-shell-logo"><img src="/assets/favicon.png" alt="" width="48" height="48">Echoes of Gaza</a>`;
  const navHtml = `
    <header class="site-shell-header" data-site-shell="header">
      <div class="site-shell-inner">
        ${brand}
        <nav class="site-shell-nav" aria-label="Main navigation">
          <span class="site-shell-menu-wrap">
            <button class="site-shell-menu-button" type="button">Archive</button>
            <span class="site-shell-menu">
              <span class="site-shell-menu-panel">
                <a href="/#articles">Articles</a>
                <a href="/primary">Primary sources</a>
                <a href="/timeline.html">Archive timeline</a>
                <a href="/#books">Books</a>
                <a href="/#videos">Interviews</a>
                <a href="/#films">Documentaries</a>
              </span>
            </span>
          </span>
          <span class="site-shell-menu-wrap">
            <button class="site-shell-menu-button" type="button">Tools</button>
            <span class="site-shell-menu">
              <span class="site-shell-menu-panel">
                <a href="/#narrative-test-section">Narratives</a>
                <a href="/#casualty-graph">Casualty timeline</a>
                <a href="/#bias-tool-controls">Racial Bias Tool</a>
              </span>
            </span>
          </span>
          <a href="/timeline.html"${isTimeline ? ' class="is-current" aria-current="page"' : ""}>Timeline</a>
          <a href="/blog"${isVoices ? ' class="is-current"' : ""} ${isVoices ? 'aria-current="page"' : ""}>Voices</a>
          <a href="/#victims">Victims</a>
          <span class="site-shell-menu-wrap">
            <button class="site-shell-menu-button" type="button">Resources</button>
            <span class="site-shell-menu">
              <span class="site-shell-menu-panel">
                <a href="/#geolocation">Maps & Geolocation</a>
                <a href="/#quotes">Quotes & Resources</a>
                <a href="/events">Events</a>
                <a href="/toolkit">Toolkit</a>
                <a href="/podcast">Podcast</a>
                <a href="/about">About</a>
                <a href="/about#faq">FAQ</a>
              </span>
            </span>
          </span>
          <a href="/collab" class="site-shell-submit">Submit evidence</a>
        </nav>
        <button class="site-shell-mobile-button" type="button" aria-label="Open menu" aria-expanded="false">
          <span class="site-shell-mobile-button-text">Menu</span>
          <span class="site-shell-mobile-button-mark" aria-hidden="true"></span>
        </button>
      </div>
    </header>
    <div class="site-shell-mobile" data-site-shell="mobile" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true" inert>
      <div class="site-shell-mobile-top">
        ${brand}
        <button class="site-shell-mobile-close" type="button" aria-label="Close menu"><span></span><span></span></button>
      </div>
      <nav class="site-shell-mobile-links" aria-label="Mobile navigation">
        <a href="/#articles">Archive</a>
        <a href="/primary">Primary sources</a>
        <a href="/blog"${isVoices ? ' class="is-current"' : ""} ${isVoices ? 'aria-current="page"' : ""}>Voices</a>
        <a href="/timeline.html"${isTimeline ? ' class="is-current" aria-current="page"' : ""}>Archive timeline</a>
        <a href="/#casualty-graph">Casualty timeline</a>
        <a href="/#bias-tool-controls">Racial Bias Tool</a>
        <a href="/#victims">Victims</a>
        <a href="/#geolocation">Maps</a>
        <a href="/events">Events</a>
        <a href="/toolkit">Toolkit</a>
        <a href="/podcast">Podcast</a>
        <a href="/about">About</a>
        <span class="site-shell-mobile-divider" aria-hidden="true"></span>
        <a href="/collab" class="site-shell-submit">Submit evidence</a>
      </nav>
    </div>`;

  const footerHtml = `
    <footer class="site-shell-footer" data-site-shell="footer">
      <div class="site-shell-footer-inner">
        <div class="site-shell-footer-main">
          <div class="site-shell-footer-brand">
            ${brand}
            <p>Preserving truth, resisting erasure.</p>
            <div class="site-shell-social" aria-label="Echoes of Gaza social media">
              <a href="https://www.instagram.com/echoesofgaza" target="_blank" rel="noopener noreferrer" aria-label="Echoes of Gaza on Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="1"></circle>
                </svg>
                <span>Instagram</span>
              </a>
              <a href="https://www.facebook.com/p/Echoes-of-Gaza-A-Historical-Archive-61584294577441/" target="_blank" rel="noopener noreferrer" aria-label="Echoes of Gaza on Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.6.4-1 1-1Z"></path>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
            <div class="site-shell-language-picker" aria-label="Translate this page">
              <span class="site-shell-language-label">Read in</span>
              <div class="site-shell-language-actions" role="group" aria-label="Choose a language">
                <button type="button" class="site-shell-language-button" data-translate-language="en" aria-pressed="true">English</button>
                <button type="button" class="site-shell-language-button" data-translate-language="ar" lang="ar" dir="rtl">العربية</button>
                <button type="button" class="site-shell-language-button" data-translate-language="iw" lang="he" dir="rtl">עברית</button>
              </div>
              <div id="google_translate_element" class="site-shell-translate-fallback" aria-label="More translation options"></div>
            </div>
          </div>
          <div class="site-shell-footer-grid">
            <div>
              <h4>Archive</h4>
              <ul>
                <li><a href="/#articles">Articles</a></li>
                <li><a href="/timeline.html">Archive timeline</a></li>
                <li><a href="/#victims">Victims</a></li>
                <li><a href="/primary">Primary sources</a></li>
              </ul>
            </div>
            <div>
              <h4>Resources</h4>
              <ul>
                <li><a href="/#quotes">Quotes</a></li>
                <li><a href="/#geolocation">Maps & Geolocation</a></li>
                <li><a href="/about">About & FAQ</a></li>
                <li><a href="https://data.techforpalestine.org/api/v2/killed-in-gaza.min.json" target="_blank" rel="noopener noreferrer">Raw Data</a></li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="https://buymeacoffee.com/echoesofgaza" target="_blank" rel="noopener noreferrer">Donate</a></li>
                <li><a href="https://www.patreon.com/c/EchoesofGaza" target="_blank" rel="noopener noreferrer">Monthly Support</a></li>
              </ul>
            </div>
            <div class="site-shell-footer-mobile-only">
              <h4>More of the Archive</h4>
              <ul>
                <li><a href="/#books">Books</a></li>
                <li><a href="/#videos">Interviews</a></li>
                <li><a href="/#films">Documentaries</a></li>
                <li><a href="/#narrative-test-section">Narratives</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div class="site-shell-footer-bottom">
          <p>© 2026 Echoes of Gaza. <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>.</p>
          <a href="/privacy">Privacy</a>
          <a href="/admin.html">Admin Portal</a>
        </div>
      </div>
    </footer>`;

  function removeExistingShell() {
    const hadExistingGlobalHeader = Boolean(document.querySelector("header.nav-glass, header[data-site-shell='header'], #mobile-menu"));
    document.querySelectorAll("header.nav-glass, [data-site-shell], #mobile-menu").forEach((el) => el.remove());
    document.querySelectorAll("body > header").forEach((header) => {
      if (header.nextElementSibling && header.nextElementSibling.id === "app-root") header.remove();
    });
    document.querySelectorAll("footer#footer, body > footer").forEach((el) => el.remove());
    return hadExistingGlobalHeader;
  }

  function setupMobileMenu() {
    const openButton = document.querySelector(".site-shell-mobile-button");
    const closeButton = document.querySelector(".site-shell-mobile-close");
    const mobile = document.querySelector(".site-shell-mobile");
    if (!openButton || !closeButton || !mobile) return;
    let previousOverflow = "";
    let inertElements = [];
    const setOpen = (open) => {
      if (open) {
        previousOverflow = document.body.style.overflow;
        inertElements = [...document.body.children].filter(el => el !== mobile && !el.inert && !["SCRIPT", "STYLE"].includes(el.tagName));
        inertElements.forEach(el => el.inert = true);
      } else {
        inertElements.forEach(el => el.inert = false);
        inertElements = [];
      }
      mobile.inert = !open;
      mobile.classList.toggle("is-open", open);
      mobile.setAttribute("aria-hidden", String(!open));
      openButton.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : previousOverflow;
      if (open) closeButton.focus();
      else openButton.focus();
    };
    mobile.addEventListener("keydown", event => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); }
      if (event.key !== "Tab") return;
      const items = [...mobile.querySelectorAll("a, button")];
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 800 && mobile.classList.contains("is-open")) setOpen(false);
    });
    openButton.addEventListener("click", () => setOpen(true));
    closeButton.addEventListener("click", () => setOpen(false));
    mobile.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  }

  function setupTranslate() {
    window.googleTranslateElementInit = function () {
      const TranslateElement = window.google?.translate?.TranslateElement;
      if (typeof TranslateElement !== "function" || !document.getElementById("google_translate_element")) return;
      const inlineLayout = TranslateElement.InlineLayout;
      new TranslateElement({
        pageLanguage: "en",
        // Google Translate's legacy widget uses "iw" for Hebrew.
        includedLanguages: "en,ar,iw",
        layout: inlineLayout ? inlineLayout.SIMPLE : undefined
      }, "google_translate_element");
    };

    if (window.google?.translate) {
      window.googleTranslateElementInit();
      return;
    }

    if (!document.querySelector('script[src*="translate.google.com/translate_a/element.js"]')) {
      const script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      document.body.appendChild(script);
    }
  }

  function setupTranslateWhenNeeded() {
    // Honor an existing language choice immediately; otherwise wait until the
    // footer's language controls are near the viewport before loading Google.
    if (/googtrans=\/?en\/(?:ar|iw|he)(?:;|$)/.test(document.cookie)) {
      setupTranslate();
      return;
    }
    const controls = document.querySelector('.site-shell-language-picker');
    if (!controls || !('IntersectionObserver' in window)) {
      setupTranslate();
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      setupTranslate();
    }, { rootMargin: '200px' });
    observer.observe(controls);
  }

  function setTranslation(language) {
    document.querySelectorAll("[data-translate-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.translateLanguage === language));
    });

    const select = document.querySelector("select.goog-te-combo");
    if (select) {
      select.value = language;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    // The Google widget has not loaded yet. Store its standard preference so it
    // is applied when the page reloads.
    const value = language === "en" ? "/en/en" : `/en/${language}`;
    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
    window.location.reload();
  }

  function setupLanguageButtons() {
    window.eogSetTranslation = setTranslation;
    document.querySelectorAll("[data-translate-language]").forEach((button) => {
      button.addEventListener("click", () => setTranslation(button.dataset.translateLanguage));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const hadExistingGlobalHeader = removeExistingShell();
    const skip = document.querySelector(".tw-skip");
    if (skip) skip.insertAdjacentHTML("afterend", navHtml);
    else document.body.insertAdjacentHTML("afterbegin", navHtml);
    document.body.insertAdjacentHTML("beforeend", footerHtml);
    if (!hadExistingGlobalHeader) document.body.classList.add("site-shell-pad");
    setupMobileMenu();
    if (isArchiveWorkspace) {
      document.querySelector(".site-shell-language-picker")?.remove();
    } else {
      setupLanguageButtons();
      setupTranslateWhenNeeded();
    }
  });
})();
