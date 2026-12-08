// js/katalog-footer.js
// Inject footer katalog ke setiap halaman.
// Cara pakai: tambahkan <div id="katalog-footer-slot"></div> di HTML,
// lalu load script ini setelah script.js.

(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

  fetch('/partials/katalog-footer.html')
    .then((res) => {
      if (!res.ok) throw new Error('Gagal load katalog footer: ' + res.status);
      return res.text();
    })
    .then((html) => {
      slot.innerHTML = html;
      initKatalogFilter(slot);
    })
    .catch((err) => {
      console.error(err);
      // Fallback: tampilkan link ke halaman katalog
      slot.innerHTML =
        '<p style="text-align:center;padding:2rem;">' +
        '<a href="/katalog" class="btn btn-primary">Lihat Katalog Mobil</a></p>';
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
