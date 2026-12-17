/* ============================================================
   HAMBURGER FIX — BERDIRI SENDIRI
   Tidak bergantung script.js / katalog-footer.js
   ============================================================ */
(function () {
    function bindHamburger() {
        try {
            var hb = document.getElementById('hamburger');
            var nm = document.getElementById('navMenu');
            if (!hb || !nm) return;

            // Hindari binding dobel
            if (hb.getAttribute('data-hb-fix') === '1') return;
            hb.setAttribute('data-hb-fix', '1');

            hb.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                hb.classList.toggle('active');
                nm.classList.toggle('open');
            }, false);

            // Klik pada span garis ikut memicu tombol
            var spans = hb.querySelectorAll('span');
            for (var i = 0; i < spans.length; i++) {
                spans[i].addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    hb.click();
                }, false);
            }
        } catch (err) {
            console.error('[HAMBURGER FIX]', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bindHamburger);
    } else {
        bindHamburger();
    }
    setTimeout(bindHamburger, 300);
    setTimeout(bindHamburger, 1000);
})();
