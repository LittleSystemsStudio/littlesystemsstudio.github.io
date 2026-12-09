/* ==========================================================================
   Little Systems Studio: theme toggle, header state, product grid, copy email.
   ========================================================================== */
(function () {
  "use strict";

  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: light)");

  /* ---------- Theme ---------- */
  function storedTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function resolvedTheme() {
    const t = root.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return media.matches ? "light" : "dark";
  }
  function syncToggle() {
    const resolved = resolvedTheme();
    root.setAttribute("data-theme-resolved", resolved);
    const btn = document.querySelector(".theme-toggle");
    if (btn) {
      const next = resolved === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
      btn.setAttribute("title", "Switch to " + next + " mode");
    }
  }
  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const next = resolvedTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
      syncToggle();
    });
  }
  media.addEventListener("change", function () {
    if (!storedTheme()) syncToggle();
  });
  syncToggle();

  /* ---------- Header border once the page scrolls ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Product grid ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function card(p, base) {
    const img = base + p.image;
    const small = base + (p.imageSmall || p.image);
    const href = base + p.page;
    const tags = (p.tags || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    return (
      '<li class="card product-card' + (p.featured ? " is-featured" : "") + '">' +
        '<div class="media">' +
          '<img src="' + esc(img) + '" srcset="' + esc(small) + " 640w, " + esc(img) + ' 1200w" ' +
          'sizes="(min-width: 900px) 640px, 100vw" width="1200" height="800" loading="lazy" decoding="async" alt="' + esc(p.imageAlt) + '">' +
        "</div>" +
        '<div class="body">' +
          "<div>" +
            '<p class="platform">' + esc(p.platform) + "</p>" +
            '<h3><a href="' + esc(href) + '">' + esc(p.name) + "</a></h3>" +
            '<p class="subtitle">' + esc(p.subtitle) + "</p>" +
          "</div>" +
          '<p class="summary">' + esc(p.summary) + "</p>" +
          (tags ? '<ul class="tags" aria-label="Topics">' + tags + "</ul>" : "") +
          '<div class="foot">' +
            '<span class="status" data-status="' + esc(p.status) + '">' + esc(p.statusText) + "</span>" +
            (p.status === "available" && p.storeUrl
              ? '<a class="more store" href="' + esc(p.storeUrl) + '">Get it →</a>'
              : '<span class="more" aria-hidden="true">Details →</span>') +
          "</div>" +
        "</div>" +
      "</li>"
    );
  }
  const grid = document.getElementById("product-grid");
  if (grid && Array.isArray(window.PRODUCTS)) {
    const base = grid.getAttribute("data-base") || "";
    const kinds = (grid.getAttribute("data-kind") || "").split(" ").filter(Boolean);
    const html = window.PRODUCTS
      .filter(function (p) { return !kinds.length || kinds.indexOf(p.kind || "tool") !== -1; })
      .map(function (p) { return card(p, base); }).join("");
    grid.insertAdjacentHTML("afterbegin", html);
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    const label = btn.textContent;
    const status = document.getElementById(btn.getAttribute("aria-describedby") || "");
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      const done = function (ok) {
        if (!ok) {
          // Clipboard blocked: select the address so it can be copied by hand.
          const link = btn.parentElement && btn.parentElement.querySelector("a");
          if (link) {
            const range = document.createRange();
            range.selectNodeContents(link);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          }
        }
        btn.textContent = ok ? "Copied" : "Selected";
        if (status) status.textContent = ok ? "Email address copied." : "";
        setTimeout(function () { btn.textContent = label; if (status) status.textContent = ""; }, 2000);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });
})();
