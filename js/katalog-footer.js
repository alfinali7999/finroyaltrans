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
