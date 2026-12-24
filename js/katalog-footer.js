(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  // ============================================================
  // TAMBAHAN: Pilih partial berdasarkan URL halaman
  // - /katalog/lepaskunci   -> katalog-lepaskunci.html
  // - /katalog/dengandriver -> katalog-dengandriver.html
  // - /katalog/antarjemput  -> katalog-antarjemput.html
  // - /katalog/tourwisata   -> katalog-tourwisata.html
  // - /katalog/travel       -> katalog-travel.html
  // - selain itu (beranda)  -> katalog-footer.html (default)
  // ============================================================
  const path = window.location.pathname;
  let partial = '/partials/katalog-footer.html';

  if (path.includes('/katalog/lepaskunci')) {
    partial = '/partials/katalog-lepaskunci.html';
  } else if (path.includes('/katalog/dengandriver')) {
    partial = '/partials/katalog-dengandriver.html';
  } else if (path.includes('/katalog/antarjemput')) {
    partial = '/partials/katalog-antarjemput.html';
  } else if (path.includes('/katalog/tourwisata')) {
    partial = '/partials/katalog-tourwisata.html';
  } else if (path.includes('/katalog/travel')) {
    partial = '/partials/katalog-travel.html';
  }

  // Ambil data katalog
  fetch(partial)
    .then((res) => {
      if (!res.ok) throw new Error('Gagal load katalog: ' + res.status);
      return res.text();
    })
    .then((html) => {
      slot.innerHTML = html;

      const currentPath = window.location.pathname;
      const isHomePage = currentPath === '/' || currentPath === '/index.html' || currentPath === '';

      // 1. Logika Beranda: Batasi 6 Mobil
      if (isHomePage) {
        const allCards = slot.querySelectorAll('.car-card');
        if (allCards.length > 6) {
          for (let i = 6; i < allCards.length; i++) {
            allCards[i].style.display = 'none';
            allCards[i].classList.add('hidden-on-home'); 
          }
        }
        const ctaBottom = slot.querySelector('.katalog-cta-bottom');
        if (ctaBottom) ctaBottom.style.display = 'none'; 
      } 

      // 2. Logika Halaman Katalog (/katalog/lepaskunci, dll)
      if (!isHomePage) {
        if (navMenu) navMenu.style.display = 'none';

        const ctaBottom = slot.querySelector('.katalog-cta-bottom');
        if (ctaBottom) ctaBottom.style.display = 'none'; 
      }

      initKatalogFilter(slot);
    })
    .catch((err) => {
      console.error(err);
      slot.innerHTML = '<p style="text-align:center;padding:2rem;">Gagal memuat katalog. <a href="/katalog">Klik di sini</a> untuk melihat.</p>';
    });

  // Fungsi Filter
  function initKatalogFilter(root) {
    const buttons = root.querySelectorAll('[data-katalog-filter] .filter-btn');
    const cards = root.querySelectorAll('#carGrid .car-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        
        cards.forEach((card) => {
          if (card.classList.contains('hidden-on-home')) return; 
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }
})();

// Taruh di akhir katalog_footer.js (setelah SLOT_KATALOG selesai di-inject)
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

  var BASE = "https://finroyaltrans.vercel.app/assets/travel/assets/travel/antarkota/";

  function cards(originKey, originLabel) {
    return DESTINATIONS.map(function (d) {
      var imgLabel = d.imgName || d.name;
      var src = BASE + encodeURIComponent(originLabel + " → " + imgLabel) + ".webp";
      var fb = BASE + encodeURIComponent("Kualanamu → " + imgLabel) + ".webp";
      return (
        '<a href="/katalog/travel/' + originKey + '-' + d.slug + '" class="car-card" data-category="travel" data-origin="' + originKey + '" style="text-decoration:none;color:inherit;">' +
          '<div class="car-img"><img src="' + src + '" onerror="this.onerror=null;this.src=\'' + fb + '\';" alt="Travel ' + originLabel + ' ' + d.name + '" loading="lazy"></div>' +
          '<div class="car-body">' +
            '<h3>' + originLabel + ' → ' + d.name + '</h3>' +
            '<div class="car-specs"><span><i class="fas fa-road"></i> ' + d.dist + '</span><span><i class="fas fa-clock"></i> ' + d.time + '</span></div>' +
            '<p style="font-size:0.9rem;color:#475569;margin:8px 0;">' + d.region + '.</p>' +
            '<div class="car-footer"><span class="btn-wa-booking" style="width:100%;justify-content:center;"><i class="fas fa-list"></i> Lihat Harga</span></div>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  function fill() {
    var k = document.getElementById("carGridKualanamu");
    var m = document.getElementById("carGridMedan");
    if (!k || !m) return;
    if (!k.children.length) k.innerHTML = cards("kualanamu", "Kualanamu");
    if (!m.children.length) m.innerHTML = cards("medan", "Medan");
  }

  fill();
  setTimeout(fill, 300);
})();

(function () {
  var slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  var path = window.location.pathname;
  var partialUrl = '/partials/katalog-travel.html';

  if (path.indexOf('/katalog/antarprovinsi') !== -1) {
    partialUrl = '/partials/katalog-antarprovinsi.html';
  }

  fetch(partialUrl)
    .then(function (res) { return res.text(); })
    .then(function (html) {
      slot.innerHTML = html;

      // Aktifkan filter tombol Semua / Kualanamu / Medan
      var buttons = slot.querySelectorAll('.provinsi-filter .filter-btn');
      var groups = slot.querySelectorAll('.rute-group');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            b.classList.remove('active');
            b.style.background = '#fff';
            b.style.color = '#0f172a';
            b.style.borderColor = '#e2e8f0';
          });
          btn.classList.add('active');
          btn.style.background = '#0a2540';
          btn.style.color = '#fff';
          btn.style.borderColor = '#0a2540';

          groups.forEach(function (g) {
            var grp = g.getAttribute('data-group');
            g.style.display = (filter === 'all' || filter === grp) ? 'block' : 'none';
          });
        });
      });
    });
})();
