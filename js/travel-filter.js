(function () {
  var DESTINATIONS = [
    { slug: "kisaran", name: "Kisaran", region: "Kabupaten Asahan", dist: "±200 km", time: "3 jam" },
    { slug: "limapuluh", name: "Limapuluh", region: "Kabupaten Batu Bara", dist: "±130 km", time: "2 jam" },
    { slug: "sidikalang", name: "Sidikalang", region: "Kabupaten Dairi", dist: "±180 km", time: "3 jam" },
    { slug: "lubuk-pakam", name: "Lubuk Pakam", region: "Kabupaten Deli Serdang", dist: "±50 km", time: "1 jam" },
    { slug: "doloksanggul", name: "Doloksanggul", region: "Kabupaten Humbang Hasundutan", dist: "±240 km", time: "4 jam" },
    { slug: "kabanjahe", name: "Kabanjahe", region: "Kabupaten Karo", dist: "±180 km", time: "3 jam" },
    { slug: "rantau-prapat", name: "Rantau Prapat", region: "Kabupaten Labuhanbatu", dist: "±300 km", time: "4,5–5 jam" },
    { slug: "kota-pinang", name: "Kota Pinang", region: "Kabupaten Labuhanbatu Selatan", dist: "±340 km", time: "5 jam" },
    { slug: "aek-kanopan", name: "Aek Kanopan", region: "Kabupaten Labuhanbatu Utara", dist: "±280 km", time: "4,5 jam" },
    { slug: "stabat", name: "Stabat", region: "Kabupaten Langkat", dist: "±110 km", time: "2 jam" },
    { slug: "panyabungan", name: "Panyabungan", region: "Kabupaten Mandailing Natal", dist: "±300 km", time: "5 jam" },
    { slug: "sibuhuan", name: "Sibuhuan", region: "Kabupaten Padang Lawas", dist: "±320 km", time: "5 jam" },
    { slug: "gunung-tua", name: "Gunung Tua", region: "Kabupaten Padang Lawas Utara", dist: "±320 km", time: "5 jam" },
    { slug: "salak", name: "Salak", region: "Kabupaten Pakpak Bharat", dist: "±220 km", time: "4 jam" },
    { slug: "pangururan", name: "Pangururan", region: "Kabupaten Samosir", dist: "±260 km", time: "4 jam" },
    { slug: "sei-rampah", name: "Sei Rampah", region: "Kabupaten Serdang Bedagai", dist: "±80 km", time: "1,5 jam" },
    { slug: "raya", name: "Raya", region: "Kabupaten Simalungun", dist: "±150 km", time: "2,5 jam" },
    { slug: "sipirok", name: "Sipirok", region: "Kabupaten Tapanuli Selatan", dist: "±380 km", time: "6 jam" },
    { slug: "pandan", name: "Pandan", region: "Kabupaten Tapanuli Tengah", dist: "±400 km", time: "6–7 jam" },
    { slug: "tarutung", name: "Tarutung", region: "Kabupaten Tapanuli Utara", dist: "±260 km", time: "4 jam" },
    { slug: "balige", name: "Balige", region: "Kabupaten Toba", dist: "±240 km", time: "4 jam" },
    { slug: "binjai", name: "Binjai", region: "Kota Binjai", dist: "±80 km", time: "1,5–2 jam" },
    { slug: "gunungsitoli", name: "Gunungsitoli", region: "Kota Gunungsitoli", dist: "±500 km", time: "8 jam + ferry" },
    { slug: "medan", name: "Medan", region: "Kota Medan", dist: "±70 km", time: "1–2 jam" },
    { slug: "padangsidimpuan", name: "Padangsidimpuan", region: "Kota Padangsidimpuan", dist: "±380 km", time: "6 jam" },
    { slug: "siantar", name: "Pematangsiantar", region: "Kota Pematangsiantar", dist: "±160 km", time: "2,5–3 jam", imgName: "Pematangsiantar" },
    { slug: "sibolga", name: "Sibolga", region: "Kota Sibolga", dist: "±400 km", time: "6–7 jam" },
    { slug: "tanjungbalai", name: "Tanjungbalai", region: "Kota Tanjungbalai", dist: "±220 km", time: "3,5 jam" },
    { slug: "tebing-tinggi", name: "Tebing Tinggi", region: "Kota Tebing Tinggi", dist: "±100 km", time: "2 jam" },
    { slug: "perdagangan", name: "Perdagangan", region: "Kabupaten Simalungun", dist: "±110 km", time: "2 jam" },
    { slug: "parapat", name: "Parapat", region: "Kabupaten Simalungun", dist: "±220 km", time: "3,5 jam" },
    { slug: "pangkalan-brandan", name: "Pangkalan Brandan", region: "Kabupaten Langkat", dist: "±130 km", time: "2 jam" }
  ];

  var ASSET_BASE = "https://finroyaltrans.vercel.app/assets/travel/assets/travel/antarkota/";

  function cardHTML(originKey, originLabel, dest) {
    var imgLabel = dest.imgName || dest.name;
    var primarySrc = ASSET_BASE + encodeURIComponent(originLabel + " → " + imgLabel) + ".webp";
    var fallbackSrc = ASSET_BASE + encodeURIComponent("Kualanamu → " + imgLabel) + ".webp";
    var href = "/katalog/travel/" + originKey + "-" + dest.slug;

    return (
      '<a href="' + href + '" class="car-card" data-category="travel" data-origin="' + originKey + '" style="text-decoration:none; color:inherit;">' +
        '<div class="car-img"><img src="' + primarySrc + '" onerror="this.onerror=null;this.src=\'' + fallbackSrc + '\';" alt="Travel ' + originLabel + ' ' + dest.name + '" loading="lazy"></div>' +
        '<div class="car-body">' +
          '<h3>' + originLabel + ' → ' + dest.name + '</h3>' +
          '<div class="car-specs"><span><i class="fas fa-road"></i> ' + dest.dist + '</span><span><i class="fas fa-clock"></i> ' + dest.time + '</span></div>' +
          '<p style="font-size:0.9rem; color:#475569; margin:8px 0;">' + dest.region + '.</p>' +
          '<div class="car-footer"><span class="btn-wa-booking" style="width:100%; justify-content:center;"><i class="fas fa-list"></i> Lihat Harga</span></div>' +
        '</div>' +
      '</a>'
    );
  }

  function ensureGridsPopulated() {
    var gridKno = document.getElementById("carGridKualanamu");
    var gridMdn = document.getElementById("carGridMedan");
    if (!gridKno || !gridMdn) return false;

    if (gridKno.querySelectorAll(".car-card").length < 32) {
      gridKno.innerHTML = DESTINATIONS.map(function (d) { return cardHTML("kualanamu", "Kualanamu", d); }).join("");
    }
    if (gridMdn.querySelectorAll(".car-card").length < 32) {
      gridMdn.innerHTML = DESTINATIONS.map(function (d) { return cardHTML("medan", "Medan", d); }).join("");
    }
    return true;
  }

  function applyFilter(filter) {
    ensureGridsPopulated();
    var valid = (filter === "kualanamu" || filter === "medan") ? filter : "all";
    var gridKno = document.getElementById("carGridKualanamu");
    var gridMdn = document.getElementById("carGridMedan");
    var buttons = document.querySelectorAll("#travelOriginFilter .travel-tag-btn");
    var headings = document.querySelectorAll(".travel-group-heading");

    buttons.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === valid;
      btn.classList.toggle("is-active", active);
      btn.style.background = active ? "#0f172a" : "#ffffff";
      btn.style.color = active ? "#ffffff" : "#0f172a";
      btn.style.borderColor = active ? "#0f172a" : "#cbd5e1";
    });

    var showKno = (valid === "all" || valid === "kualanamu");
    var showMdn = (valid === "all" || valid === "medan");

    if (gridKno) gridKno.style.setProperty("display", showKno ? "grid" : "none", "important");
    if (gridMdn) gridMdn.style.setProperty("display", showMdn ? "grid" : "none", "important");

    headings.forEach(function (h) {
      var g = h.getAttribute("data-group");
      var showH = (valid === "all" || valid === g);
      h.style.setProperty("display", showH ? "flex" : "none", "important");
    });
  }

  function boot() {
    if (!ensureGridsPopulated()) return false;
    var h = (location.hash || "").replace(/^#/, "");
    var q = new URLSearchParams(location.search).get("asal");
    applyFilter(q || (h === "kualanamu" || h === "medan" ? h : "all"));
    return true;
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("#travelOriginFilter .travel-tag-btn");
    if (!btn) return;
    ev.preventDefault();
    var filter = btn.getAttribute("data-filter") || "all";
    applyFilter(filter);

    var target =
      filter === "medan" ? document.getElementById("medan")
      : filter === "kualanamu" ? document.getElementById("kualanamu")
      : document.getElementById("travelOriginFilter");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  if (!document.getElementById("carGridKualanamu") || !document.getElementById("carGridMedan")) {
    var obs = new MutationObserver(function () {
      if (boot()) obs.disconnect();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
