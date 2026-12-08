(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  // Fetch data katalog
  fetch('/partials/katalog-footer.html')
    .then((res) => {
      if (!res.ok) throw new Error('Gagal load katalog: ' + res.status);
      return res.text();
    })
    .then((html) => {
      slot.innerHTML = html;

      // --- LOGIKA PEMBATAS 6 MOBIL ---
      // Cek apakah kita sedang di beranda ('/') atau di halaman lain ('/katalog')
      const isHomePage = window.location.pathname === '/' || window.location.pathname === '/index.html';

      if (isHomePage) {
        const allCards = slot.querySelectorAll('.car-card');
        // Jika lebih dari 6 mobil, sembunyikan sisanya secara permanen di beranda
        if (allCards.length > 6) {
          for (let i = 6; i < allCards.length; i++) {
            allCards[i].style.display = 'none';
            allCards[i].classList.add('hidden-on-home'); // Tandai agar tidak bisa dimunculkan filter
          }
        }
      }
      // ------------------------------

      initKatalogFilter(slot);
    })
    .catch((err) => {
      console.error(err);
      slot.innerHTML =
        '<p style="text-align:center;padding:2rem;">' +
        '<a href="/katalog" class="btn btn-primary">Lihat Katalog Mobil</a></p>';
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
          // Jangan tampilkan mobil ke-7+ di beranda meskipun filternya cocok
          if (card.classList.contains('hidden-on-home')) return; 

          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }
})();
