/* ============================================================
   الرسلان للسيارات بيع وتأجير — منطق الواجهة
   ============================================================ */
(function () {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  const state = { type: "all", city: "all", search: "" };

  const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const waLink = (number, message) =>
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  /* ---------------- الهيرو سلايدر ---------------- */
  function initHero() {
    const container = $("#heroSlides");
    const dotsBox = $("#heroDots");
    if (!container || !window.HERO_SLIDES) return;

    const slides = window.HERO_SLIDES;
    slides.forEach((slide, i) => {
      const div = document.createElement("div");
      div.className = "hero-slide" + (i === 0 ? " active" : "");
      div.style.backgroundImage = `url("${slide.image}")`;
      div.setAttribute("aria-hidden", i === 0 ? "false" : "true");
      container.appendChild(div);

      const dot = document.createElement("button");
      dot.className = "hero-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `الشريحة ${i + 1}: ${slide.title}`);
      dot.addEventListener("click", () => goTo(i));
      dotsBox.appendChild(dot);
    });

    const slideEls = $$(".hero-slide");
    const dotEls = $$(".hero-dot");
    let index = 0;
    let timer;

    function goTo(next) {
      index = (next + slides.length) % slides.length;
      slideEls.forEach((el, i) => {
        el.classList.toggle("active", i === index);
        el.setAttribute("aria-hidden", i === index ? "false" : "true");
      });
      dotEls.forEach((el, i) => el.classList.toggle("active", i === index));
      restart();
    }

    function restart() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), 5500);
    }

    $("#heroPrev").addEventListener("click", () => goTo(index - 1));
    $("#heroNext").addEventListener("click", () => goTo(index + 1));
    $(".hero").addEventListener("mouseenter", () => clearInterval(timer));
    $(".hero").addEventListener("mouseleave", restart);
    restart();
  }

  /* ---------------- بطاقات السيارات ---------------- */
  const waIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2m0 18.12a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.36c0-4.52 3.68-8.2 8.2-8.2a8.2 8.2 0 0 1 8.2 8.2 8.2 8.2 0 0 1-8.17 8.22m4.5-6.14c-.25-.13-1.46-.72-1.68-.8-.23-.09-.39-.13-.56.13-.16.25-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.05-.39-2-1.23a7.55 7.55 0 0 1-2.78-2.51c-.21-.29-.22-.54-.02-.7.17-.15.38-.4.57-.6.19-.2.25-.34.38-.56.12-.23.06-.43-.03-.6-.09-.16-.56-1.35-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.02 2.6c.13.16 1.77 2.7 4.28 3.79.6.26 1.06.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.15-1.17-.06-.11-.23-.17-.48-.29"/></svg>';
  const phoneIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg>';

  function carCard(car) {
    const c = window.CONTACTS;
    const kind = car.type === "sale" ? "للبيع" : "للإيجار";
    const message = `مرحبًا، أستفسر عن سيارة ${car.name.trim()} (${kind}) في فرع ${car.city}`;
    const priceLabel = car.type === "sale" ? "USD" : "USD / يوم";

    return `
      <article class="car-card">
        <div class="car-image-wrap">
          <img src="${escapeHtml(car.image)}" alt="${escapeHtml(car.name)}" loading="lazy">
          <div class="car-badges">
            <span class="badge badge-${car.type}">${kind}</span>
            <span class="badge badge-city">${escapeHtml(car.city)}</span>
          </div>
          ${car.demo ? '<span class="badge-demo">صورة تعريفية</span>' : ""}
          ${car.gallery && car.gallery.length > 1 ? `<div class="car-gallery-dots">${car.gallery.map((src, i) => `<button class="gallery-dot${i === 0 ? " active" : ""}" data-src="${escapeHtml(src)}" aria-label="عرض الصورة ${i + 1}"></button>`).join("")}</div>` : ""}
        </div>
        <div class="car-body">
          <div class="car-title">
            <h3>${escapeHtml(car.name)}</h3>
            <span class="car-year">${escapeHtml(car.year)}</span>
          </div>
          <div class="car-price">${Number(car.price).toLocaleString("en-US")} <small>${priceLabel}</small></div>
          <div class="car-specs">
            <span>⛽ ${escapeHtml(car.fuel)}</span>
            <span>⚙️ ${escapeHtml(car.gearbox)}</span>
            <span>🔧 ${escapeHtml(car.engine)}</span>
          </div>
          <div class="car-actions">
            <a class="contact-btn wa-btn" href="${waLink(c.sy1, message)}" target="_blank" rel="noopener">${waIcon} واتساب 1</a>
            <a class="contact-btn wa-btn" href="${waLink(c.sy2, message)}" target="_blank" rel="noopener">${waIcon} واتساب 2</a>
            <a class="contact-btn call-btn" href="tel:00963984307849">${phoneIcon} اتصال</a>
          </div>
        </div>
      </article>`;
  }

  function renderCars() {
    const grid = $("#carsGrid");
    if (!grid || !window.CARS) return;

    const q = state.search.trim().toLowerCase();
    const list = window.CARS.filter((car) => {
      if (state.type !== "all" && car.type !== state.type) return false;
      if (state.city !== "all" && car.city !== state.city) return false;
      if (q && !`${car.name} ${car.city} ${car.fuel} ${car.gearbox}`.toLowerCase().includes(q)) return false;
      return true;
    });

    grid.innerHTML = list.map(carCard).join("");
    $("#emptyState").hidden = list.length > 0;
    $("#resultsCount").textContent = `عرض ${list.length} من ${window.CARS.length} سيارة`;
  }

  function setFilterButtons(container, attr, value) {
    $$(container + " .filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset[attr] === value);
    });
  }

  function applyLinkFilter(type) {
    state.type = type;
    setFilterButtons("#typeFilters", "type", type);
    renderCars();
  }

  function initFilters() {
    $("#typeFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.type = btn.dataset.type;
      setFilterButtons("#typeFilters", "type", state.type);
      renderCars();
    });

    $("#cityFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.city = btn.dataset.city;
      setFilterButtons("#cityFilters", "city", state.city);
      renderCars();
    });

    $("#carSearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCars();
    });

    $("#resetFilters").addEventListener("click", () => {
      state.type = "all";
      state.city = "all";
      state.search = "";
      $("#carSearch").value = "";
      setFilterButtons("#typeFilters", "type", "all");
      setFilterButtons("#cityFilters", "city", "all");
      renderCars();
    });

    $$("[data-filter-link]").forEach((link) => {
      link.addEventListener("click", () => applyLinkFilter(link.dataset.filterLink));
    });
  }

  /* ---------------- معرض صور البطاقة ---------------- */
  function initGallery() {
    $("#carsGrid").addEventListener("click", (e) => {
      const dot = e.target.closest(".gallery-dot");
      if (!dot) return;
      const wrap = dot.closest(".car-image-wrap");
      const img = wrap.querySelector("img");
      if (img) img.src = dot.dataset.src;
      wrap.querySelectorAll(".gallery-dot").forEach((d) => d.classList.toggle("active", d === dot));
    });
  }

  /* ---------------- القائمة على الجوال ---------------- */
  function initMobileNav() {
    const toggle = $("#menuToggle");
    const nav = $("#mainNav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-link").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
    $$(".nav-link").forEach((link) => link.classList.remove("active"));
    const homeLink = $('.nav-link[href="#home"]');
    if (homeLink) homeLink.classList.add("active");
  }

  /* ---------------- زر واتساب العائم ---------------- */
  function initFloatingWa() {
    const main = $("#waMain");
    const menu = $("#waMenu");
    main.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("open");
      main.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      menu.classList.remove("open");
      main.setAttribute("aria-expanded", "false");
    });
    menu.addEventListener("click", (e) => e.stopPropagation());
  }

  /* ---------------- إقلاع ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("#year").textContent = new Date().getFullYear();
    initHero();
    initFilters();
    initGallery();
    renderCars();
    initMobileNav();
    initFloatingWa();
  });
})();
