// ===== HEADER SCROLL & BACK TO TOP =====
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    if (backToTop) backToTop.classList.toggle('show', window.scrollY > 400);
});

// ===== MOBILE MENU (HAMBURGER) =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
    });
}

// ===== LOGIKA DROPDOWN MENU (PC & MOBILE) =====
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        if (window.innerWidth > 768) return;
        const parentDropdown = this.parentElement;
        if (!parentDropdown.classList.contains('active')) {
            e.preventDefault();
            parentDropdown.classList.add('active');
        }
    });
});

// Close menu when regular link clicked (KECUALI dropdown-toggle)
document.querySelectorAll('.nav-menu ul li a:not(.dropdown-toggle)').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
        }
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if (sections.length > 0) {
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    });
}

// ===== KATALOG FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            carCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hide');
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
    document.head.appendChild(style);
}

// ===== CONTACT FORM LAMA → WHATSAPP =====
const oldContactForm = document.getElementById('contactForm');
if (oldContactForm) {
    oldContactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('nama') ? document.getElementById('nama').value.trim() : '';
        const telepon = document.getElementById('telepon') ? document.getElementById('telepon').value.trim() : '';
        const mobilEl = document.getElementById('mobil');
        const mobil = mobilEl ? mobilEl.value : '-';
        const pesan = document.getElementById('pesan') ? document.getElementById('pesan').value.trim() : '';

        const text = `Halo FIN ROYAL TRANS,%0A%0ASaya ingin sewa mobil:%0A%0A` +
            `*Nama:* ${nama}%0A` +
            `*No. WhatsApp:* ${telepon}%0A` +
            `*Mobil:* ${mobil}%0A` +
            `*Pesan:* ${pesan}`;

        window.open(`https://wa.me/6285835916366?text=${text}`, '_blank');
    });
}

// ===== BACK TO TOP =====
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== SMOOTH SCROLL (fallback) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.classList.contains('dropdown-toggle')) return;
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== ANIMATION ON SCROLL =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .car-card, .artikel-card, .kontak-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== GALERI LIGHTBOX (halaman galeri) =====
document.addEventListener("DOMContentLoaded", () => {
    const galeriItems = document.querySelectorAll('.galeri-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    if (!lightbox) return;

    let currentIndex = 0;
    const images = [];

    galeriItems.forEach((item, index) => {
        const img = item.querySelector('.galeri-img');
        if (img) {
            images.push(img.src);
            item.addEventListener('click', () => {
                currentIndex = index;
                showImage(currentIndex);
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; 
            });
        }
    });

    function showImage(index) {
        if (lightboxImg) lightboxImg.src = images[index];
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex + 1) % images.length;
            showImage(currentIndex);
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            showImage(currentIndex);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowRight') {
                currentIndex = (currentIndex + 1) % images.length;
                showImage(currentIndex);
            } else if (e.key === 'ArrowLeft') {
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                showImage(currentIndex);
            } else if (e.key === 'Escape') {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });
});

// ===== FETCH GALERI BERANDA =====
document.addEventListener("DOMContentLoaded", () => {
    const galeriSlot = document.getElementById('galeri-home-slot');
    
    if (galeriSlot) {
        fetch('/partials/galeri-home.html')
            .then(res => res.text())
            .then(html => {
                galeriSlot.innerHTML = html;
                initLightbox();
            })
            .catch(err => console.error('Gagal load galeri:', err));
    }
    
    function initLightbox() {
        const galeriItems = document.querySelectorAll('.galeri-item');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');

        if (!lightbox || galeriItems.length === 0) return;

        let currentIndex = 0;
        const images = [];

        galeriItems.forEach((item, index) => {
            const img = item.querySelector('.galeri-img');
            if (img) {
                images.push(img.src);
                item.addEventListener('click', () => {
                    currentIndex = index;
                    showImage(currentIndex);
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden'; 
                });
            }
        });

        function showImage(index) {
            if (lightboxImg) lightboxImg.src = images[index];
        }

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = (currentIndex + 1) % images.length;
                showImage(currentIndex);
            });
        }

        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                showImage(currentIndex);
            });
        }

        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'ArrowRight') {
                    currentIndex = (currentIndex + 1) % images.length;
                    showImage(currentIndex);
                } else if (e.key === 'ArrowLeft') {
                    currentIndex = (currentIndex - 1 + images.length) % images.length;
                    showImage(currentIndex);
                } else if (e.key === 'Escape') {
                    lightbox.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            }
        });
    }
});

// ===== HANDLER TOMBOL WHATSAPP & EMAIL (FORM KONTAK BARU) =====
document.addEventListener('DOMContentLoaded', function () {
    const btnWhatsApp = document.getElementById('btnWhatsApp');
    const btnEmail    = document.getElementById('btnEmail');

    if (!btnWhatsApp && !btnEmail) return;

    const WA_NUMBER = '6285835916366';
    const EMAIL_TO  = 'alfinali1997@gmail.com';

    function getFormData() {
        const namaEl    = document.getElementById('nama');
        const teleponEl = document.getElementById('telepon');
        const pesanEl   = document.getElementById('pesan');

        const nama    = namaEl    ? namaEl.value.trim()    : '';
        const telepon = teleponEl ? teleponEl.value.trim() : '';
        const pesan   = pesanEl   ? pesanEl.value.trim()   : '';

        if (!nama) {
            alert('Mohon isi Nama Lengkap.');
            if (namaEl) namaEl.focus();
            return null;
        }
        if (!telepon) {
            alert('Mohon isi Nomor WhatsApp.');
            if (teleponEl) teleponEl.focus();
            return null;
        }
        if (!/^[\d\s\+\-]{8,}$/.test(telepon)) {
            alert('Nomor WhatsApp tidak valid.');
            if (teleponEl) teleponEl.focus();
            return null;
        }
        if (!pesan) {
            alert('Mohon isi pesan Anda.');
            if (pesanEl) pesanEl.focus();
            return null;
        }
        return { nama, telepon, pesan };
    }

    if (btnWhatsApp) {
        btnWhatsApp.addEventListener('click', function () {
            const data = getFormData();
            if (!data) return;

            const text = encodeURIComponent(
                `Halo FIN ROYAL TRANS,\n\n` +
                `*Nama:* ${data.nama}\n` +
                `*No. WhatsApp:* ${data.telepon}\n` +
                `*Pesan:* ${data.pesan}`
            );

            window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener');
        });
    }

    if (btnEmail) {
        btnEmail.addEventListener('click', function () {
            const data = getFormData();
            if (!data) return;

            const subject = encodeURIComponent(`Pesan dari ${data.nama} - FIN ROYAL TRANS`);
            const body    = encodeURIComponent(
                `Nama: ${data.nama}\n` +
                `No. WhatsApp: ${data.telepon}\n\n` +
                `Pesan:\n${data.pesan}`
            );

            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_TO}&su=${subject}&body=${body}`;
            const win = window.open(gmailUrl, '_blank', 'noopener');

            if (!win) {
                window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
        });
    }
});
/* ============================================================
   FIX DROPDOWN MOBILE — KLIK TEKS ITEM MEMBUKA SUBMENU
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
    var toggles = document.querySelectorAll('#navMenu .dropdown-toggle');

    toggles.forEach(function (toggle) {
        toggle.addEventListener('click', function (e) {
            // Hanya di mobile
            if (window.innerWidth > 768) return;

            var li = toggle.closest('li.dropdown');
            if (!li) return;

            // Jika submenu belum aktif → cegah navigasi & buka
            if (!li.classList.contains('active')) {
                e.preventDefault();
                e.stopPropagation();

                // Tutup dropdown lain
                document.querySelectorAll('#navMenu li.dropdown.active').forEach(function (other) {
                    if (other !== li) other.classList.remove('active');
                });

                li.classList.add('active');
            }
            // Jika sudah aktif → biarkan klik berjalan (pindah halaman)
        });
    });
});
