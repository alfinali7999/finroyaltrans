(function () {
  var ARROW = "\u2192";
  var ASSET_BASE_KUALANAMU = "https://finroyaltrans.vercel.app/assets/travel/assets/travel/antarkota/";
  var ASSET_BASE_MEDAN = "https://finroyaltrans.vercel.app/assets/travel/assets/travel/medan/";

  var DESTINATIONS = [
    { slug: "kisaran", name: "Kisaran", region: "Kabupaten Asahan", dist: "\u00b1200 km", time: "3 jam" },
    { slug: "limapuluh", name: "Limapuluh", region: "Kabupaten Batu Bara", dist: "\u00b1130 km", time: "2 jam" },
    { slug: "sidikalang", name: "Sidikalang", region: "Kabupaten Dairi", dist: "\u00b1180 km", time: "3 jam" },
    { slug: "lubuk-pakam", name: "Lubuk Pakam", region: "Kabupaten Deli Serdang", dist: "\u00b150 km", time: "1 jam" },
    { slug: "doloksanggul", name: "Doloksanggul", region: "Kabupaten Humbang Hasundutan", dist: "\u00b1240 km", time: "4 jam" },
    { slug: "kabanjahe", name: "Kabanjahe", region: "Kabupaten Karo", dist: "\u00b1180 km", time: "3 jam" },
    { slug: "rantau-prapat", name: "Rantau Prapat", region: "Kabupaten Labuhanbatu", dist: "\u00b1300 km", time: "4,5\u20135 jam" },
    { slug: "kota-pinang", name: "Kota Pinang", region: "Kabupaten Labuhanbatu Selatan", dist: "\u00b1340 km", time: "5 jam" },
    { slug: "aek-kanopan", name: "Aek Kanopan", region: "Kabupaten Labuhanbatu Utara", dist: "\u00b1280 km", time: "4,5 jam" },
    { slug: "stabat", name: "Stabat", region: "Kabupaten Langkat", dist: "\u00b1110 km", time: "2 jam" },
    { slug: "panyabungan", name: "Panyabungan", region: "Kabupaten Mandailing Natal", dist: "\u00b1300 km", time: "5 jam" },
    { slug: "sibuhuan", name: "Sibuhuan", region: "Kabupaten Padang Lawas", dist: "\u00b1320 km", time: "5 jam" },
    { slug: "gunung-tua", name: "Gunung Tua", region: "Kabupaten Padang Lawas Utara", dist: "\u00b1320 km", time: "5 jam" },
    { slug: "salak", name: "Salak", region: "Kabupaten Pakpak Bharat", dist: "\u00b1220 km", time: "4 jam" },
    { slug: "pangururan", name: "Pangururan", region: "Kabupaten Samosir", dist: "\u00b1260 km", time: "4 jam" },
    { slug: "sei-rampah", name: "Sei Rampah", region: "Kabupaten Serdang Bedagai", dist: "\u00b180 km", time: "1,5 jam" },
    { slug: "raya", name: "Raya", region: "Kabupaten Simalungun", dist: "\u00b1150 km", time: "2,5 jam" },
    { slug: "sipirok", name: "Sipirok", region: "Kabupaten Tapanuli Selatan", dist: "\u00b1380 km", time: "6 jam" },
    { slug: "pandan", name: "Pandan", region: "Kabupaten Tapanuli Tengah", dist: "\u00b1400 km", time: "6\u20137 jam" },
    { slug: "tarutung", name: "Tarutung", region: "Kabupaten Tapanuli Utara", dist: "\u00b1260 km", time: "4 jam" },
    { slug: "balige", name: "Balige", region: "Kabupaten Toba", dist: "\u00b1240 km", time: "4 jam" },
    { slug: "binjai", name: "Binjai", region: "Kota Binjai", dist: "\u00b180 km", time: "1,5\u20132 jam" },
    { slug: "gunungsitoli", name: "Gunungsitoli", region: "Kota Gunungsitoli", dist: "\u00b1500 km", time: "8 jam + ferry" },
    { slug: "medan", name: "Medan", region: "Kota Medan", dist: "\u00b170 km", time: "1\u20132 jam" },
    { slug: "padangsidimpuan", name: "Padangsidimpuan", region: "Kota Padangsidimpuan", dist: "\u00b1380 km", time: "6 jam" },
    { slug: "siantar", name: "Pematangsiantar", region: "Kota Pematangsiantar", dist: "\u00b1160 km", time: "2,5\u20133 jam", imgName: "Pematangsiantar" },
    { slug: "sibolga", name: "Sibolga", region: "Kota Sibolga", dist: "\u00b1400 km", time: "6\u20137 jam" },
    { slug: "tanjungbalai", name: "Tanjungbalai", region: "Kota Tanjungbalai", dist: "\u00b1220 km", time: "3,5 jam" },
    { slug: "tebing-tinggi", name: "Tebing Tinggi", region: "Kota Tebing Tinggi", dist: "\u00b1100 km", time: "2 jam" },
    { slug: "perdagangan", name: "Perdagangan", region: "Kabupaten Simalungun", dist: "\u00b1110 km", time: "2 jam" },
    { slug: "parapat", name: "Parapat", region: "Kabupaten Simalungun", dist: "\u00b1220 km", time: "3,5 jam" },
    { slug: "pangkalan-brandan", name: "Pangkalan Brandan", region: "Kabupaten Langkat", dist: "\u00b1130 km", time: "2 jam" }
  ];

  function cardHTML(originKey, originLabel, d) {
    var imgLabel = d.imgName || d.name;
    var baseDir = originKey === "medan" ? ASSET_BASE_MEDAN : ASSET_BASE_KUALANAMU;
    var primarySrc = baseDir + encodeURIComponent(originLabel + " " + ARROW + " " + imgLabel) + ".webp";
    var fallbackSrc = ASSET_BASE_KUALANAMU + encodeURIComponent("Kualanamu " + ARROW + " " + imgLabel) + ".webp";

    return (
      '<a href="/katalog/travel/' + originKey + '-' + d.slug + '" class="car-card" data-category="travel" data-origin="' + originKey + '" style="text-decoration:none;color:inherit;">' +
        '<div class="car-img"><img src="' + primarySrc + '" onerror="this.onerror=null;this.src=\'' + fallbackSrc + '\';" alt="Travel ' + originLabel + ' ' + d.name + '" loading="lazy"></div>' +
        '<div class="car-body">' +
          '<h3>' + originLabel + ' ' + ARROW + ' ' + d.name + '</h3>' +
          '<div class="car-specs"><span><i class="fas fa-road"></i> ' + d.dist + '</span><span><i class="fas fa-clock"></i> ' + d.time + '</span></div>' +
          '<p style="font-size:0.9rem;color:#475569;margin:8px 0;">' + d.region + '.</p>' +
          '<div class="car-footer"><span class="btn-wa-booking" style="width:100%;justify-content:center;"><i class="fas fa-list"></i> Lihat Harga</span></div>' +
        '</div>' +
      '</a>'
    );
  }

  function render() {
    var gKno = document.getElementById("carGridKualanamu");
    var gMdn = document.getElementById("carGridMedan");
    if (!gKno || !gMdn) return false;

    gKno.innerHTML = DESTINATIONS.map(function (d) { return cardHTML("kualanamu", "Kualanamu", d); }).join("");
    gMdn.innerHTML = DESTINATIONS.map(function (d) { return cardHTML("medan", "Medan", d); }).join("");
    return true;
  }

  function setFilter(filter) {
    var valid = (filter === "kualanamu" || filter === "medan") ? filter : "all";
    var gKno = document.getElementById("carGridKualanamu");
    var gMdn = document.getElementById("carGridMedan");

    document.querySelectorAll("#travelOriginFilter .travel-tag-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === valid;
      btn.classList.toggle("is-active", active);
      btn.style.background = active ? "#0f172a" : "#ffffff";
      btn.style.color = active ? "#ffffff" : "#0f172a";
      btn.style.borderColor = active ? "#0f172a" : "#cbd5e1";
    });

    if (gKno) gKno.style.setProperty("display", (valid === "all" || valid === "kualanamu") ? "grid" : "none", "important");
    if (gMdn) gMdn.style.setProperty("display", (valid === "all" || valid === "medan") ? "grid" : "none", "important");

    document.querySelectorAll(".travel-group-heading").forEach(function (h) {
      var g = h.getAttribute("data-group");
      h.style.setProperty("display", (valid === "all" || valid === g) ? "flex" : "none", "important");
    });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("#travelOriginFilter .travel-tag-btn");
    if (!btn) return;
    ev.preventDefault();
    var f = btn.getAttribute("data-filter") || "all";
    setFilter(f);
    var target = f === "medan" ? document.getElementById("medan")
      : f === "kualanamu" ? document.getElementById("kualanamu")
      : document.getElementById("travelOriginFilter");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function boot() {
    if (!render()) return false;
    var h = (location.hash || "").replace(/^#/, "");
    setFilter(h === "kualanamu" || h === "medan" ? h : "all");
    return true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  var obs = new MutationObserver(function () {
    if (document.getElementById("carGridKualanamu") && document.getElementById("carGridMedan")) {
      boot();
      obs.disconnect();
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
