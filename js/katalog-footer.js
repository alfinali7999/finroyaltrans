(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return; // Berhenti kalau div-nya gak ada di halaman

  // Ambil file HTML
  fetch('/partials/katalog-footer.html')
    .then((res) => {
      if (!res.ok) throw new Error('Gagal load katalog: ' + res.status);
      return res.text();
    })
    .then((html) => {
      // Masukkan ke dalam div slot
      slot.innerHTML = html;
      // Jalankan fungsi filter
      initKatalogFilter(slot);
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
          const match = filter === 'all' || card.dataset.category === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }
})();
