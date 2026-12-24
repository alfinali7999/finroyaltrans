(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  let partial = '/partials/katalog-footer.html';

  if (path.includes('/katalog/lepaskunci')) {
    partial = '/partials/katalog-lepaskunci.html';
  } else if (path.includes('/katalog/dengandriver')) {
    partial = '/partials/katalog-dengandriver.html';
  } else if (path.includes('/katalog/antarjemput')) {
    partial = '/partials/katalog-antarjemput.html';
  } else if (path.includes('/katalog/tourwisata')) {
    partial = '/partials/katalog-tourwisata.html';
  } else if (path.includes('/katalog/antarprovinsi')) {
    partial = '/partials/katalog-antarprovinsi.html';
  } else if (path.includes('/katalog/travel')) {
    partial = '/partials/katalog-travel.html';
  }

  fetch(partial, { cache: 'no-store' })
    .then((res) => {
      if (!res.ok) throw new Error('Gagal load katalog: ' + res.status);
      return res.text();
    })
    .then((html) => {
      slot.innerHTML = html;

      // Jalankan <script> inline yang ada di dalam partial (jika ada)
      slot.querySelectorAll('script').forEach((oldScript) => {
        const s = document.createElement('script');
        if (oldScript.src) {
          s.src = oldScript.src;
        } else {
          s.textContent = oldScript.textContent;
        }
        oldScript.parentNode.replaceChild(s, oldScript);
      });

      const isHomePage = path === '/' || path === '/index.html';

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
      } else {
        const navMenu = document.getElementById('navMenu');
        if (navMenu) navMenu.style.display = 'none';

        const ctaBottom = slot.querySelector('.katalog-cta-bottom');
        if (ctaBottom) ctaBottom.style.display = 'none';
      }

      if (path.includes('/katalog/travel') && !path.includes('/katalog/antarprovinsi')) {
        fillTravelSumutCards();
      }

      initKatalogFilter(slot);
      initProvinsiFilter(slot);
    })
    .catch((err) => {
      console.error(err);
      slot.innerHTML = '<p style="text-align:center;padding:2rem;">Gagal memuat katalog. <a href="/katalog">Klik di sini</a> untuk melihat.</p>';
    });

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

  function initProvinsiFilter(root) {
    const buttons = root.querySelectorAll('.provinsi-filter .filter-btn');
    const groups = root.querySelectorAll('.rute-group');
    if (!buttons.length || !groups.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.style.background = '#fff';
          b.style.color = '#0f172a';
          b.style.borderColor = '#e2e8f0';
        });
        btn.classList.add('active');
        btn.style.background = '#0a2540';
        btn.style.color = '#fff';
        btn.style.borderColor = '#0a2540';

        groups.forEach((g) => {
          const grp = g.getAttribute('data-group');
          g.style.display = (filter === 'all' || filter === grp) ? 'block' : 'none';
        });
      });
    });
  }

  function fillTravelSumutCards() {
    const DESTINATIONS = [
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

    const BASE = "https://finroyaltrans.vercel.app/assets/travel/assets/travel/antarkota/";

    function cards(originKey, originLabel) {
      return DESTINATIONS.map((d) => {
        const imgLabel = d.imgName || d.name;
        const src = BASE + encodeURIComponent(originLabel + " → " + imgLabel) + ".webp";
        const fb = BASE + encodeURIComponent("Kualanamu → " + imgLabel) + ".webp";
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

    const k = document.getElementById("carGridKualanamu");
    const m = document.getElementById("carGridMedan");
    if (k && !k.children.length) k.innerHTML = cards("kualanamu", "Kualanamu");
    if (m && !m.children.length) m.innerHTML = cards("medan", "Medan");
  }
})();
