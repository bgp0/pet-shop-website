// The Wagging Tail — demo interactions (no external dependencies)
(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  var products = [
    { name: "Salmon & Sweet Potato Kibble", pet: "dogs", price: 24.99, glyph: "🦴",
      art: "linear-gradient(140deg,#ffe3c2,#ffc48f)",
      blurb: "Grain-free everyday kibble with omega oils for a shiny coat. 2 kg bag." },
    { name: "Feather Wand Toy", pet: "cats", price: 8.50, glyph: "🪶",
      art: "linear-gradient(140deg,#d8f3dc,#95d5b2)",
      blurb: "Irresistible chase toy with replaceable feathers and a comfy cork handle." },
    { name: "Orthopaedic Dog Bed", pet: "dogs", price: 59.00, glyph: "🛏️",
      art: "linear-gradient(140deg,#fde2e4,#f4acb7)",
      blurb: "Memory-foam support for senior joints, with a washable cover." },
    { name: "Catnip Mouse Trio", pet: "cats", price: 6.99, glyph: "🐭",
      art: "linear-gradient(140deg,#e0c3fc,#b8a9e8)",
      blurb: "Three organic-catnip mice, sized for carrying, kicking and hiding." },
    { name: "Timothy Hay Bundle", pet: "small", price: 11.25, glyph: "🌾",
      art: "linear-gradient(140deg,#fef9c3,#fde68a)",
      blurb: "Sun-cured hay for rabbits and guinea pigs — fibre for happy tummies." },
    { name: "Hamster Adventure Wheel", pet: "small", price: 19.99, glyph: "🎡",
      art: "linear-gradient(140deg,#cffafe,#7dd3e8)",
      blurb: "Whisper-quiet solid wheel that protects tiny feet and your sleep." }
  ];

  var grid = document.getElementById("productGrid");
  var basket = [];

  function money(n) { return "$" + n.toFixed(2); }

  function renderProducts(filter) {
    var shown = products.filter(function (p) { return filter === "all" || p.pet === filter; });
    grid.innerHTML = shown.map(function (p) {
      var idx = products.indexOf(p);
      return '<article class="product-card">' +
        '<div class="product-art" style="background:' + p.art + '">' + p.glyph +
          '<span class="tag">' + p.pet + "</span></div>" +
        '<div class="product-body"><h3>' + p.name + "</h3><p>" + p.blurb + "</p>" +
        '<div class="product-meta"><span class="price">' + money(p.price) + "</span>" +
        '<button class="add-btn" data-add="' + idx + '">Add to basket</button></div></div></article>';
    }).join("");
    grid.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        basket.push(products[Number(btn.dataset.add)]);
        updateBasket();
        btn.textContent = "Added ✓";
        setTimeout(function () { btn.textContent = "Add to basket"; }, 1200);
      });
    });
  }
  renderProducts("all");

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });

  var summary = document.getElementById("basketSummary");
  var totalEl = document.getElementById("basketTotal");
  function updateBasket() {
    var total = basket.reduce(function (s, p) { return s + p.price; }, 0);
    summary.textContent = basket.length === 0
      ? "Your basket is empty — add something tasty."
      : basket.length + (basket.length === 1 ? " item" : " items") + " in your basket" +
        (total >= 35 ? " · free local delivery unlocked 🚚" : " · free delivery over $35");
    totalEl.textContent = money(total);
  }
  document.getElementById("clearBasket").addEventListener("click", function () {
    basket = [];
    updateBasket();
  });
  updateBasket();

  // Grooming price calculator
  var size = document.getElementById("sizeSelect");
  var groomTotal = document.getElementById("groomTotal");
  var groomDetail = document.getElementById("groomDetail");
  var sizeNames = { "0": "Small", "12": "Medium", "25": "Large" };

  function updateGroom() {
    var chosen = document.querySelectorAll(".treat:checked");
    var sum = Number(size.value);
    chosen.forEach(function (c) { sum += Number(c.value); });
    groomTotal.textContent = "$" + sum;
    groomDetail.textContent = sizeNames[size.value] + " pet · " + chosen.length +
      (chosen.length === 1 ? " treatment" : " treatments") +
      (chosen.length === 0 ? " — pick at least one" : "");
  }
  size.addEventListener("change", updateGroom);
  document.querySelectorAll(".treat").forEach(function (c) {
    c.addEventListener("change", updateGroom);
  });
  updateGroom();

  // Booking form validation
  var form = document.getElementById("bookingForm");
  var msg = document.getElementById("formMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var owner = document.getElementById("ownerInput").value.trim();
    var pet = document.getElementById("petInput").value.trim();
    var service = document.getElementById("serviceSelect").value;
    if (!owner) { msg.textContent = "Please add your name so we can say hello properly."; return; }
    if (!pet) { msg.textContent = "And your pet's name — they are the star here."; return; }
    msg.textContent = "Booked in spirit, " + owner.split(" ")[0] + "! " + pet + " is down for: " +
      service.toLowerCase() + ". (Demo only, nothing was sent.)";
    form.reset();
  });
})();
