(function () {
  const slot = document.getElementById('katalog-footer-slot');
  if (!slot) return;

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
      } 

      // 2. Logika Halaman Katalog: Sembunyikan Tombol Bawah
      if (!isHomePage) {
        const ctaBottom = slot.querySelector('.katalog-cta-bottom');
        if (ctaBottom) {
          ctaBottom.style.display = 'none'; 
        }
      }

      // Filter otomatis dihapus karena sudah jadi link kategori
    })
    .catch((err) => {
      console.error(err);
      slot.innerHTML = '<p style="text-align:center;padding:2rem;">Gagal memuat katalog. <a href="/katalog">Klik di sini</a> untuk melihat.</p>';
    });
})();
