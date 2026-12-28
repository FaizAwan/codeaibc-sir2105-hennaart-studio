"use strict";
const WA = "923012481127";
const $ = (s) => document.querySelector(s);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const STYLES = {
  arabic:  { name: "Arabic",  ar: "عربي",  price: 120, mins: 45,  img: "assets/arabic1.jpg",
             blurb: "Bold flowing vines and open space — the Gulf classic." },
  indian:  { name: "Indian",  ar: "هندي",  price: 150, mins: 60,  img: "assets/indian1.jpg",
             blurb: "Fine lacework, paisleys and dense fingertip detail." },
  bridal:  { name: "Bridal",  ar: "عروس",  price: 450, mins: 180, img: "assets/bridal1.jpg",
             blurb: "Full hands to the forearm, front and back, for the big day." },
  minimal: { name: "Minimal", ar: "بسيط",  price: 70,  mins: 25,  img: "assets/minimal1.jpg",
             blurb: "A single mandala, a trailing vine — quiet and modern." }
};

const DESIGNS = [
  { name: "Sharjah Vine",      style: "arabic",  img: "assets/arabic1.jpg",  note: "Flowing Arabic vines across the back of the hand." },
  { name: "Palm Garden",       style: "arabic",  img: "assets/arabic2.jpg",  note: "Full palm florals with a chained wrist finish." },
  { name: "Mandala Palms",     style: "indian",  img: "assets/indian1.jpg",  note: "Twin mandalas with lacework to the forearm." },
  { name: "Peacock Lace",      style: "indian",  img: "assets/indian2.jpg",  note: "Dense Indian detail, fingertip to elbow." },
  { name: "The Full Bridal",   style: "bridal",  img: "assets/bridal1.jpg",  note: "Our signature bridal — both arms, front and back." },
  { name: "Bridal Density",    style: "bridal",  img: "assets/bridal2.jpg",  note: "Deep-stain bridal work photographed at peak colour." },
  { name: "Single Mandala",    style: "minimal", img: "assets/minimal1.jpg", note: "One mandala, one trailing line to the finger." },
  { name: "Wrist Trail",       style: "minimal", img: "assets/minimal2.jpg", note: "A delicate vine that wraps the wrist." },
  { name: "Bold Vine Palms",   style: "arabic",  img: "assets/detail.jpg",   note: "Statement florals filling both palms." }
];

const PACKAGES = [
  { id: "eid",    name: "Eid Glow",        ar: "العيد",   price: 199, img: "assets/arabic2.jpg",
    blurb: "Both hands in Arabic or minimal style, plus aftercare oil to take home." },
  { id: "bridal", name: "Bridal Signature", ar: "العروس", price: 899, img: "assets/hero.jpg",
    blurb: "Full bridal hands and forearms, a trial motif, and a touch-up visit." },
  { id: "duo",    name: "Party Duo",       ar: "صديقات",  price: 299, img: "assets/detail.jpg",
    blurb: "Two guests, one hand each, any style except bridal. Chai on us." },
  { id: "care",   name: "Aftercare Kit",   ar: "عناية",   price: 49,  img: "assets/minimal2.jpg",
    blurb: "Stain oil, lemon-sugar sealant and a care card in a linen pouch." }
];

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:30"];
const state = { style: "arabic", hands: 2, date: "", time: "" };
const cart = new Map();

const aed = (n) => "AED " + n.toLocaleString("en-AE");
function fmtDuration(mins) {
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h && m) return "About " + h + " hr " + m + " min";
  if (h) return "About " + h + (h === 1 ? " hr" : " hrs");
  return "About " + m + " min";
}
function fmtDate(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}
function bookingPrice() { return STYLES[state.style].price * state.hands; }

/* ---------- booking ---------- */
function renderStyles() {
  $("#style-grid").innerHTML = Object.entries(STYLES).map(([key, s]) =>
    '<button type="button" class="style-card' + (key === state.style ? " active" : "") + '" data-style="' + key + '" aria-pressed="' + (key === state.style) + '">' +
      '<img src="' + s.img + '" alt="' + s.name + ' henna design on hands" loading="lazy">' +
      '<span class="sc-body" style="display:block"><h4>' + s.name + '<span class="ar" lang="ar">' + s.ar + "</span></h4>" +
      "<p>" + s.blurb + '</p><span class="sc-price">' + aed(s.price) + " per hand</span></span></button>"
  ).join("");
  document.querySelectorAll(".style-card").forEach((b) =>
    b.addEventListener("click", () => { state.style = b.dataset.style; renderStyles(); updateSummary(); }));
}
function renderTimes() {
  $("#time-grid").innerHTML = TIMES.map((t) =>
    '<button type="button" class="time-slot' + (t === state.time ? " active" : "") + '" data-time="' + t + '" aria-pressed="' + (t === state.time) + '">' + t + "</button>"
  ).join("");
  document.querySelectorAll(".time-slot").forEach((b) =>
    b.addEventListener("click", () => { state.time = b.dataset.time; renderTimes(); updateSummary(); }));
}
function updateSummary() {
  const s = STYLES[state.style];
  $("#sum-img").src = s.img;
  $("#sum-img").alt = s.name + " henna design preview";
  $("#sum-style").textContent = s.name + " henna";
  $("#sum-hands").textContent = state.hands === 2 ? "Both hands" : "One hand";
  $("#sum-date").textContent = state.date ? fmtDate(state.date) : "Not chosen yet";
  $("#sum-time").textContent = state.time || "Not chosen yet";
  $("#sum-duration").textContent = fmtDuration(s.mins * state.hands);
  $("#sum-price").textContent = aed(bookingPrice());
  const helper = $("#helper"), btn = $("#wa-book");
  if (!state.date && !state.time) helper.textContent = "Choose a date and time to complete your booking.";
  else if (!state.date) helper.textContent = "Almost there — pick a date for your " + s.name + " design.";
  else if (!state.time) helper.textContent = fmtDate(state.date) + " is set — now choose a time slot.";
  else helper.textContent = "Ready: " + s.name + " henna, " + (state.hands === 2 ? "both hands" : "one hand") +
    ", " + fmtDate(state.date) + " at " + state.time + ". Send it and the studio will confirm.";
  btn.disabled = !(state.date && state.time);
}
$("#hands-seg").addEventListener("click", (e) => {
  const b = e.target.closest("[data-hands]"); if (!b) return;
  state.hands = Number(b.dataset.hands);
  document.querySelectorAll("#hands-seg button").forEach((x) => x.classList.toggle("active", x === b));
  updateSummary();
});
const dateInput = $("#date-input");
dateInput.min = new Date().toISOString().slice(0, 10);
dateInput.addEventListener("change", () => { state.date = dateInput.value; updateSummary(); });
$("#wa-book").addEventListener("click", () => {
  if (!state.date || !state.time) return;
  const name = $("#name-input").value.trim();
  const lines = [
    "Hello HennaArt Studio, I would like to book henna.",
    name ? "Name: " + name : null,
    "Style: " + STYLES[state.style].name,
    "Hands: " + (state.hands === 2 ? "Both hands" : "One hand"),
    "Date: " + fmtDate(state.date),
    "Time: " + state.time,
    "Total: " + aed(bookingPrice()) + " (demo price)",
    "Please confirm my appointment. Thank you!"
  ].filter(Boolean).join("\n");
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines), "_blank");
});

/* ---------- designs rail ---------- */
function renderRail(filter) {
  const list = DESIGNS.filter((d) => filter === "all" || d.style === filter);
  $("#rail").innerHTML = list.map((d) =>
    '<article class="design-card"><div class="dc-img"><img src="' + d.img + '" alt="' + d.name + ' — ' + STYLES[d.style].name + ' henna on hands" loading="lazy"></div>' +
    '<div class="dc-body"><p class="dc-style">' + STYLES[d.style].name + " · " + STYLES[d.style].ar + "</p><h3>" + d.name + "</h3><p>" + d.note + "</p>" +
    '<div class="dc-foot"><span class="dc-price">from ' + aed(STYLES[d.style].price) + '</span>' +
    '<button class="dc-book" data-book-style="' + d.style + '">Book this style</button></div></div></article>'
  ).join("");
  document.querySelectorAll("[data-book-style]").forEach((b) =>
    b.addEventListener("click", () => {
      state.style = b.dataset.bookStyle; renderStyles(); updateSummary();
      const bookEl = document.getElementById("book");
      if (bookEl.scrollIntoView) bookEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      toast(STYLES[state.style].name + " style loaded into your booking");
    }));
}
$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-filter]"); if (!b) return;
  document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
  renderRail(b.dataset.filter);
});
const rail = $("#rail");
$("#rail-prev").addEventListener("click", () => rail.scrollBy({ left: -380, behavior: reduced ? "auto" : "smooth" }));
$("#rail-next").addEventListener("click", () => rail.scrollBy({ left: 380, behavior: reduced ? "auto" : "smooth" }));
(function dragRail() {
  let down = false, startX = 0, startScroll = 0, moved = false;
  rail.addEventListener("pointerdown", (e) => { down = true; moved = false; startX = e.clientX; startScroll = rail.scrollLeft; rail.classList.add("dragging"); });
  rail.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    rail.scrollLeft = startScroll - dx;
  });
  const end = () => { down = false; rail.classList.remove("dragging"); };
  rail.addEventListener("pointerup", end);
  rail.addEventListener("pointercancel", end);
  rail.addEventListener("pointerleave", end);
  rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
})();

/* ---------- packages + cart ---------- */
function renderPackages() {
  $("#pack-grid").innerHTML = PACKAGES.map((p) =>
    '<article class="pack-card reveal in"><img src="' + p.img + '" alt="' + p.name + ' package henna" loading="lazy">' +
    '<div class="pack-body"><h3>' + p.name + '<span class="ar" lang="ar">' + p.ar + "</span></h3><p>" + p.blurb + "</p>" +
    '<div class="pack-foot"><span class="pack-price">' + aed(p.price) + '</span>' +
    '<button class="add-btn" data-add="' + p.id + '">Add to bag</button></div></div></article>'
  ).join("");
  document.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", () => {
      cart.set(b.dataset.add, (cart.get(b.dataset.add) || 0) + 1);
      renderCart();
      const p = PACKAGES.find((x) => x.id === b.dataset.add);
      toast(p.name + " added to your bag");
    }));
}
function cartTotal() {
  let total = 0, count = 0;
  cart.forEach((qty, id) => { const p = PACKAGES.find((x) => x.id === id); total += p.price * qty; count += qty; });
  return { total, count };
}
function renderCart() {
  const { total, count } = cartTotal();
  $("#cart-badge").textContent = count;
  $("#cart-total").textContent = aed(total);
  $("#cart-empty").style.display = count ? "none" : "block";
  $("#cart-wa").disabled = !count;
  $("#cart-items").innerHTML = [...cart.entries()].map(([id, qty]) => {
    const p = PACKAGES.find((x) => x.id === id);
    return '<div class="cart-row"><img src="' + p.img + '" alt="' + p.name + '">' +
      "<div><h4>" + p.name + '</h4><span class="cr-price">' + aed(p.price * qty) + "</span>" +
      '<div class="qty"><button data-dec="' + id + '" aria-label="Decrease quantity">−</button><strong>' + qty + '</strong>' +
      '<button data-inc="' + id + '" aria-label="Increase quantity">+</button></div></div>' +
      '<button class="cr-remove" data-remove="' + id + '">Remove</button></div>';
  }).join("");
  document.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => { cart.set(b.dataset.inc, cart.get(b.dataset.inc) + 1); renderCart(); }));
  document.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
    const q = cart.get(b.dataset.dec) - 1;
    if (q <= 0) cart.delete(b.dataset.dec); else cart.set(b.dataset.dec, q);
    renderCart();
  }));
  document.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => { cart.delete(b.dataset.remove); renderCart(); }));
}
function openDrawer(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer-shade").classList.toggle("open", open);
}
$("#cart-btn").addEventListener("click", () => openDrawer(true));
$("#drawer-close").addEventListener("click", () => openDrawer(false));
$("#drawer-shade").addEventListener("click", () => openDrawer(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") openDrawer(false); });
$("#cart-wa").addEventListener("click", () => {
  const { total, count } = cartTotal(); if (!count) return;
  const lines = ["Hello HennaArt Studio, I would like to order:"];
  cart.forEach((qty, id) => { const p = PACKAGES.find((x) => x.id === id); lines.push("• " + p.name + " × " + qty + " — " + aed(p.price * qty)); });
  lines.push("Total: " + aed(total) + " (demo prices)", "Please confirm availability. Thank you!");
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});

let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- nav, hero, reveal ---------- */
$("#burger").addEventListener("click", () => {
  const links = $("#nav-links"), open = links.classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", open);
});
document.querySelectorAll("#nav-links a").forEach((a) => a.addEventListener("click", () => $("#nav-links").classList.remove("open")));

const heroPin = document.querySelector(".hero-pin");
function onScroll() {
  $("#nav").classList.toggle("shrunk", window.scrollY > 40);
  if (reduced) return;
  const total = heroPin.offsetHeight - window.innerHeight;
  const p = Math.min(1, Math.max(0, window.scrollY / Math.max(total, 1)));
  $("#hero-img").style.transform = "scale(" + (1.12 + p * 0.38) + ")";
  $("#hero-text").style.opacity = String(1 - p * 1.6);
  $("#hero-text").style.transform = "translateY(" + (-p * 90) + "px)";
  $("#hero-meta").style.opacity = String(1 - p * 2.2);
  $("#hero-shade").style.opacity = String(0.75 + p * 0.25);
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

if ("IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
    { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}

renderStyles();
renderTimes();
updateSummary();
renderRail("all");
renderPackages();
renderCart();
onScroll();
