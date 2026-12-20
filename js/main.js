/* Website behaviour — you normally don't need to edit this file. */
(function () {
  const S = (typeof SITE !== "undefined" && SITE) || {};

  // 1. Fill in company details from config.js
  document.querySelectorAll("[data-site]").forEach(el => {
    const v = S[el.dataset.site];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  const digits = s => (s || "").replace(/[^\d+]/g, "");
  const links = {
    tel: S.phone && "tel:" + digits(S.phone),
    tel2: S.phone2 && "tel:" + digits(S.phone2),
    mail: S.email && "mailto:" + S.email,
    wa: S.whatsapp && "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent("Hello, " + (S.name || "") + "."),
    map: S.address && "https://maps.google.com/?q=" + encodeURIComponent(S.address),
    directions: S.address && "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(S.address),
    instagram: S.instagram, facebook: S.facebook, tiktok: S.tiktok
  };
  document.querySelectorAll("[data-link]").forEach(el => {
    const v = links[el.dataset.link];
    if (v) el.href = v;
    else if (["instagram", "facebook", "tiktok"].includes(el.dataset.link)) el.closest("li, a").style.display = "none";
  });
  // Remove rows whose detail is left empty in config.js
  document.querySelectorAll("[data-needs]").forEach(el => { if (!S[el.dataset.needs]) el.remove(); });
  const map = document.querySelector(".map iframe");
  if (map && S.address) map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(S.address) + "&z=15&output=embed";

  // 2. Hide photos that haven't been uploaded yet (a metal-coloured block shows instead)
  document.querySelectorAll(".ph img").forEach(img => {
    const drop = () => img.remove();
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener("error", drop);
  });

  // 3. Mobile menu
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
    nav.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  // Slow, smooth glide when a button or link jumps to a part of the page
  const GLIDE_MS = 1400;
  const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.getAttribute("href"), location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === "#") return;
    const target = document.querySelector(url.hash);
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(target).scrollMarginTop) || 86;
    const from = scrollY, to = Math.max(0, target.getBoundingClientRect().top + scrollY - offset);
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / GLIDE_MS);
      scrollTo(0, from + (to - from) * ease(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    history.pushState(null, "", url.hash);
  });

  // 4. Hero slider
  const slides = [...document.querySelectorAll(".slide")];
  if (slides.length) {
    const dotsBox = document.querySelector(".dots");
    let i = 0, timer;
    const dots = slides.map((_, n) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Slide " + (n + 1));
      b.addEventListener("click", () => go(n));
      dotsBox.appendChild(b);
      return b;
    });
    const go = n => {
      slides[i].classList.remove("on"); dots[i].classList.remove("on");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("on"); dots[i].classList.add("on");
      clearInterval(timer); timer = setInterval(() => go(i + 1), 6500);
    };
    document.querySelector(".arrow.prev")?.addEventListener("click", () => go(i - 1));
    document.querySelector(".arrow.next")?.addEventListener("click", () => go(i + 1));
    go(0);
    // Restart the zoom once each photo has finished loading, so the first slide zooms too
    slides.forEach(sl => {
      const img = sl.querySelector(".ph img");
      if (!img) return;
      const restart = () => { img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; };
      if (!img.complete) img.addEventListener("load", restart);
    });
  }

  // 5. Projects carousel arrows
  const track = document.querySelector(".track");
  if (track) {
    const step = () => (track.querySelector(".proj")?.offsetWidth || 300) + 24;
    document.querySelector(".car-prev")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    document.querySelector(".car-next")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  // 6. Reveal sections + count-up numbers when they scroll into view
  const countUp = el => {
    const target = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const seen = el => {
    el.classList.add("in");
    if (el.dataset.count) countUp(el);
    el.querySelectorAll("[data-count]").forEach(countUp);
  };
  const io = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { seen(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : seen(el));

  // 7. Project filters (projects page)
  const filterBtns = document.querySelectorAll(".filters button");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".pgrid .proj").forEach(p => p.classList.toggle("hide", f !== "all" && p.dataset.cat !== f));
  }));

  // Grid photos use a small preview copy; if a preview is missing, fall back to the full photo
  document.querySelectorAll("img[data-full]").forEach(img => {
    const fallback = () => { if (img.getAttribute("src") !== img.dataset.full) img.src = img.dataset.full; };
    img.addEventListener("error", fallback);
    if (img.complete && img.naturalWidth === 0) fallback();
  });

  // Hero fills the screen below the top bar and menu: measure their height
  const heroEl = document.querySelector(".hero");
  if (heroEl) {
    const setHead = () => document.documentElement.style.setProperty("--head", heroEl.offsetTop + "px");
    setHead(); addEventListener("resize", setHead); addEventListener("load", setHead);
  }

  // 8. Lightbox — click a photo to view it large; arrows (or ← → keys) step through the others
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const box = lb.querySelector(".box"), cap = lb.querySelector("p");
    const prev = document.createElement("button"), next = document.createElement("button");
    prev.className = "lb-prev"; prev.textContent = "←"; prev.setAttribute("aria-label", "Previous photo");
    next.className = "lb-next"; next.textContent = "→"; next.setAttribute("aria-label", "Next photo");
    lb.append(prev, next);
    let list = [], at = 0;
    const show = n => {
      at = (n + list.length) % list.length;
      const p = list[at], img = p.querySelector("img");
      box.innerHTML = img ? `<img src="${img.dataset.full || img.getAttribute("src")}" alt="${img.alt}">` : "";
      cap.textContent = p.querySelector("h4")?.textContent || "";
      prev.hidden = next.hidden = list.length < 2;
    };
    document.querySelectorAll(".proj").forEach(p => p.addEventListener("click", () => {
      list = [...p.parentElement.querySelectorAll(".proj")].filter(x => !x.classList.contains("hide"));
      show(list.indexOf(p));
      lb.classList.add("show");
    }));
    const close = () => lb.classList.remove("show");
    prev.addEventListener("click", e => { e.stopPropagation(); show(at - 1); });
    next.addEventListener("click", e => { e.stopPropagation(); show(at + 1); });
    lb.addEventListener("click", e => { if (e.target === lb || e.target.getAttribute("aria-label") === "Close") close(); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("show")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
  }

  // 9. Contact form — opens WhatsApp with the request written out (or email if no WhatsApp number)
  const form = document.querySelector("#quote-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const text = `New quote request\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\nDetails: ${d.get("details")}`;
    const url = S.whatsapp
      ? "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text)
      : "mailto:" + S.email + "?subject=" + encodeURIComponent("Quote request") + "&body=" + encodeURIComponent(text);
    window.open(url, "_blank");
  });
})();
