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
        // Jika layar PC/Desktop, biarkan link berjalan normal (hover CSS sudah menangani)
        if (window.innerWidth > 768) return;

        // --- LOGIKA UNTUK MOBILE/HP ---
        const parentDropdown = this.parentElement;
        
        // Jika menu belum terbuka, cegah pindah halaman dan buka submenu
        if (!parentDropdown.classList.contains('active')) {
            e.preventDefault(); // Mencegah browser pindah ke /katalog
            parentDropdown.classList.add('active');
        } 
        // Jika sudah terbuka (active), biarkan klik berjalan (pindah ke /katalog)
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

    // Add fadeIn animation
    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`;
    document.head.appendChild(style);
}

// ===== CONTACT FORM → WHATSAPP =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nama = document.getElementById('nama').value.trim();
        const telepon = document.getElementById('telepon').value.trim();
        const mobil = document.getElementById('mobil').value;
        const pesan = document.getElementById('pesan').value.trim();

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
        // Abaikan jika ini adalah tombol dropdown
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

// ===== GALERI LIGHTBOX =====
document.addEventListener("DOMContentLoaded", () => {
    const galeriItems = document.querySelectorAll('.galeri-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    if (!lightbox) return; // Berhenti jika elemen lightbox tidak ada di halaman ini

    let currentIndex = 0;
    const images = [];

    // Kumpulkan semua URL gambar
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

    // Fungsi Menampilkan Gambar
    function showImage(index) {
        if (lightboxImg) lightboxImg.src = images[index];
    }

    // Tombol Tutup (X)
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Klik area luar gambar untuk menutup
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Tombol Navigasi Kanan Kiri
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

    // Fitur Keyboard (Kanan, Kiri, Esc)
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
                
                // Aktifkan fungsi Lightbox setelah gambar dimuat
                initLightbox();
            })
            .catch(err => console.error('Gagal load galeri:', err));
    }
    
    // Fungsi Lightbox dipindahkan ke dalam fungsi agar bisa dipanggil ulang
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
        
        // ... (sisa kode tombol navigasi lightbox prev/next dan keyboard sama seperti sebelumnya)
    }
});
