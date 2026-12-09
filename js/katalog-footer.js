(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  // Ambil data katalog
  fetch('/partials/katalog-footer.html')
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
        // Di beranda, sembunyikan tombol Lihat Selengkapnya (karena kita sudah punya menu kategori di atas)
        const ctaBottom = slot.querySelector('.katalog-cta-bottom');
        if (ctaBottom) ctaBottom.style.display = 'none'; 
      } 

      // 2. Logika Halaman Katalog (/katalog/lepaskunci, dll)
      if (!isHomePage) {
        // Sembunyikan menu kategori di halaman kategori (agar tidak double)
        const navMenu = slot.querySelector('.katalog-kategori-menu');
        if (navMenu) navMenu.style.display = 'none';

        // Sembunyikan tombol "Lihat Selengkapnya"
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
