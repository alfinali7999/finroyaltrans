// scripts/generate-travel.js
// Jalankan: node scripts/generate-travel.js
// Menghasilkan 32 file HTML statis di katalog/travel/

const fs = require('fs');
const path = require('path');

const ROUTES = [
  { slug: 'kualanamu-kisaran',           tujuan: 'Kisaran',         kab: 'Kabupaten Asahan',              km: 200, jam: '3 jam' },
  { slug: 'kualanamu-limapuluh',         tujuan: 'Limapuluh',       kab: 'Kabupaten Batu Bara',           km: 130, jam: '2 jam' },
  { slug: 'kualanamu-sidikalang',        tujuan: 'Sidikalang',      kab: 'Kabupaten Dairi',               km: 180, jam: '3 jam' },
  { slug: 'kualanamu-lubuk-pakam',       tujuan: 'Lubuk Pakam',     kab: 'Kabupaten Deli Serdang',        km: 50,  jam: '1 jam' },
  { slug: 'kualanamu-doloksanggul',      tujuan: 'Doloksanggul',    kab: 'Kabupaten Humbang Hasundutan',  km: 240, jam: '4 jam' },
  { slug: 'kualanamu-kabanjahe',         tujuan: 'Kabanjahe',       kab: 'Kabupaten Karo',                km: 180, jam: '3 jam' },
  { slug: 'kualanamu-rantau-prapat',     tujuan: 'Rantau Prapat',   kab: 'Kabupaten Labuhanbatu',         km: 300, jam: '4,5–5 jam' },
  { slug: 'kualanamu-kota-pinang',       tujuan: 'Kota Pinang',     kab: 'Kabupaten Labuhanbatu Selatan', km: 340, jam: '5 jam' },
  { slug: 'kualanamu-aek-kanopan',       tujuan: 'Aek Kanopan',     kab: 'Kabupaten Labuhanbatu Utara',   km: 280, jam: '4,5 jam' },
  { slug: 'kualanamu-stabat',            tujuan: 'Stabat',          kab: 'Kabupaten Langkat',             km: 110, jam: '2 jam' },
  { slug: 'kualanamu-panyabungan',       tujuan: 'Panyabungan',     kab: 'Kabupaten Mandailing Natal',    km: 300, jam: '5 jam' },
  { slug: 'kualanamu-sibuhuan',          tujuan: 'Sibuhuan',        kab: 'Kabupaten Padang Lawas',        km: 320, jam: '5 jam' },
  { slug: 'kualanamu-gunung-tua',        tujuan: 'Gunung Tua',      kab: 'Kabupaten Padang Lawas Utara',  km: 320, jam: '5 jam' },
  { slug: 'kualanamu-salak',             tujuan: 'Salak',           kab: 'Kabupaten Pakpak Bharat',       km: 220, jam: '4 jam' },
  { slug: 'kualanamu-pangururan',        tujuan: 'Pangururan',      kab: 'Kabupaten Samosir',             km: 260, jam: '4 jam' },
  { slug: 'kualanamu-sei-rampah',        tujuan: 'Sei Rampah',      kab: 'Kabupaten Serdang Bedagai',     km: 80,  jam: '1,5 jam' },
  { slug: 'kualanamu-raya',              tujuan: 'Raya',            kab: 'Kabupaten Simalungun',          km: 150, jam: '2,5 jam' },
  { slug: 'kualanamu-sipirok',           tujuan: 'Sipirok',         kab: 'Kabupaten Tapanuli Selatan',    km: 380, jam: '6 jam' },
  { slug: 'kualanamu-pandan',            tujuan: 'Pandan',          kab: 'Kabupaten Tapanuli Tengah',     km: 400, jam: '6–7 jam' },
  { slug: 'kualanamu-tarutung',          tujuan: 'Tarutung',        kab: 'Kabupaten Tapanuli Utara',      km: 260, jam: '4 jam' },
  { slug: 'kualanamu-balige',            tujuan: 'Balige',          kab: 'Kabupaten Toba',                km: 240, jam: '4 jam' },
  { slug: 'kualanamu-binjai',            tujuan: 'Binjai',          kab: 'Kota Binjai',                   km: 80,  jam: '1,5–2 jam' },
  { slug: 'kualanamu-gunungsitoli',      tujuan: 'Gunungsitoli',    kab: 'Kota Gunungsitoli',             km: 500, jam: '8 jam + ferry' },
  { slug: 'kualanamu-medan',             tujuan: 'Medan',           kab: 'Kota Medan',                    km: 70,  jam: '1–2 jam' },
  { slug: 'kualanamu-padangsidimpuan',   tujuan: 'Padangsidimpuan', kab: 'Kota Padangsidimpuan',          km: 380, jam: '6 jam' },
  { slug: 'kualanamu-siantar',           tujuan: 'Pematangsiantar', kab: 'Kota Pematangsiantar',          km: 160, jam: '2,5–3 jam' },
  { slug: 'kualanamu-sibolga',           tujuan: 'Sibolga',         kab: 'Kota Sibolga',                  km: 400, jam: '6–7 jam' },
  { slug: 'kualanamu-tanjungbalai',      tujuan: 'Tanjungbalai',    kab: 'Kota Tanjungbalai',             km: 220, jam: '3,5 jam' },
  { slug: 'kualanamu-tebing-tinggi',     tujuan: 'Tebing Tinggi',   kab: 'Kota Tebing Tinggi',            km: 100, jam: '2 jam' },
  { slug: 'kualanamu-perdagangan',       tujuan: 'Perdagangan',     kab: 'Kabupaten Simalungun',          km: 110, jam: '2 jam' },
  { slug: 'kualanamu-parapat',           tujuan: 'Parapat',         kab: 'Kabupaten Simalungun',          km: 220, jam: '3,5 jam' },
  { slug: 'kualanamu-pangkalan-brandan', tujuan: 'Pangkalan Brandan', kab: 'Kabupaten Langkat',           km: 130, jam: '2 jam' },
];

// Harga sewa per 24 jam (sama seperti sebelumnya)
const SEWA = {
  sigra: 250000, calya: 250000, avanza: 350000, xenia: 350000,
  innova: 550000, hiace_commuter: 800000, hiace_premio: 900000
};

const CAR = {
  sigra:          { name: 'Daihatsu Sigra',        seat: 7,  fuel: 'Bensin', gear: 'Manual/Matic', img: 'Daihatsu-Sigra.webp', bbmPerKm: 833,  sewa: 250000 },
  calya:          { name: 'Toyota Calya',          seat: 7,  fuel: 'Bensin', gear: 'Manual/Matic', img: 'Toyota-Calya.webp',    bbmPerKm: 833,  sewa: 250000 },
  avanza:         { name: 'Toyota Avanza',         seat: 7,  fuel: 'Bensin', gear: 'Manual/Matic', img: 'Toyota-All-New-Avanza.webp', bbmPerKm: 833, sewa: 350000 },
  xenia:          { name: 'Daihatsu Xenia',        seat: 7,  fuel: 'Bensin', gear: 'Manual/Matic', img: 'New-Xenia.webp',       bbmPerKm: 833,  sewa: 350000 },
  innova:         { name: 'Toyota Innova Reborn',  seat: 7,  fuel: 'Diesel', gear: 'Manual/Matic', img: 'Toyota-Innova-Reborn.webp', bbmPerKm: 567, sewa: 550000 },
  hiace_commuter: { name: 'Toyota Hiace Commuter', seat: 15, fuel: 'Diesel', gear: 'Manual',       img: 'Hiace-Commuter.webp',  bbmPerKm: 680,  sewa: 800000 },
  hiace_premio:   { name: 'Toyota Hiace Premio',   seat: 14, fuel: 'Diesel', gear: 'Matic',        img: 'Hiace-Premio.webp',    bbmPerKm: 680,  sewa: 900000 },
};

const SUPIR = 250000;
const PARKIR = 20000;

function hitungTol(km) {
  // Estimasi tol: makin jauh makin besar. Pakai data user.
  if (km <= 80)  return 50000;     // dalam kota / dekat
  if (km <= 120) return 100000;    // Binjai/Perdagangan
  if (km <= 160) return 100000;    // Tebing Tinggi
  if (km <= 200) return 150000;    // Kisaran
  if (km <= 240) return 125000;    // Parapat / Balige
  if (km <= 300) return 150000;    // Rantau Prapat
  if (km <= 450) return 175000;    // Pangkalan Brandan & sejenis
  return 200000;
}

function hitungAllIn(car, km, tol) {
  const bbm = Math.round(km * car.bbmPerKm / 1000) * 1000; // dibulatkan ke ribuan
  return car.sewa + SUPIR + bbm + tol + PARKIR;
}

function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function buatKartu(car, r) {
  const tol = hitungTol(r.km);
  const total = hitungAllIn(car, r.km, tol);
  return `
        <div class="car-card" data-category="travel">
          <div class="car-img">
            <img src="https://finroyaltrans.vercel.app/assets/armada/${car.img}" alt="Travel Kualanamu ${r.tujuan} ${car.name}" loading="lazy">
          </div>
          <div class="car-body">
            <h3>${car.name}</h3>
            <div class="car-specs">
              <span><i class="fas fa-users"></i> ${car.seat} Seat</span>
              <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
              <span><i class="fas fa-gear"></i> ${car.gear}</span>
            </div>
            <div class="car-footer">
              <div class="car-price">
                <small>Harga All-In</small>
                <strong>${formatRp(total)}</strong>
              </div>
              <a href="https://wa.me/6285835916366?text=Halo%2C%20saya%20ingin%20travel%20Kualanamu%20ke%20${encodeURIComponent(r.tujuan)}%20dengan%20${encodeURIComponent(car.name)}" class="btn-wa-booking" target="_blank" rel="noopener">
                <i class="fab fa-whatsapp"></i> Booking Unit
              </a>
            </div>
          </div>
        </div>`;
}

function buatFileHtml(r) {
  const carsHtml = Object.values(CAR).map(c => buatKartu(c, r)).join('\n');
  const title = `Travel Kualanamu ke ${r.tujuan} | Harga All-In | FIN ROYAL TRANS`;
  const desc  = `Travel Kualanamu ke ${r.tujuan} (${r.kab}). Harga all-in sudah termasuk BBM, parkir, tol. Pilihan Sigra, Calya, Avanza, Xenia, Innova Reborn, Hiace Commuter, Hiace Premio. Booking via WhatsApp.`;
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="keywords" content="travel kualanamu ${r.tujuan.toLowerCase()}, travel medan ${r.tujuan.toLowerCase()}, travel antarkota sumatera utara, fin royal trans">
  <link rel="canonical" href="https://finroyaltrans.vercel.app/katalog/travel/${r.slug}">

  <meta property="og:title" content="Travel Kualanamu ke ${r.tujuan} | FIN ROYAL TRANS">
  <meta property="og:description" content="Harga all-in sudah termasuk BBM, parkir, dan tol.">
  <meta property="og:url" content="https://finroyaltrans.vercel.app/katalog/travel/${r.slug}">
  <meta property="og:type" content="website">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body class="katalog-page">

  <header class="header" id="header">
    <div class="container nav-container">
      <a href="/" class="logo">
        <img src="https://finroyaltrans.vercel.app/assets/newlogo-finroyaltrans.png" alt="FIN ROYAL TRANS Logo">
      </a>

      <nav class="nav-menu" id="navMenu">
        <ul>
          <li><a href="/" class="nav-link">Home</a></li>
          <li class="dropdown">
            <a href="/katalog" class="nav-link dropdown-toggle active"
               onclick="(function(a){
                   if (window.innerWidth > 768) return;
                   var li = a.closest('li.dropdown');
                   var sub = li ? li.querySelector('.dropdown-menu') : null;
                   if (!sub) return;
                   var isOpen = sub.classList.contains('show');
                   if (!isOpen) {
                       event.preventDefault();
                       event.stopPropagation();
                       document.querySelectorAll('#navMenu .dropdown-menu.show').forEach(function(m){ if(m!==sub) m.classList.remove('show'); });
                       sub.classList.add('show');
                   }
               }).call(this, this)">
              Katalog Mobil <i class="fas fa-chevron-down" style="font-size: 0.8em; margin-left: 4px;"></i>
            </a>
            <ul class="dropdown-menu">
              <li><a href="/katalog/lepaskunci">Lepas Kunci</a></li>
              <li><a href="/katalog/dengandriver">Dengan Driver</a></li>
              <li><a href="/katalog/antarjemput">Antar Jemput</a></li>
              <li><a href="/katalog/tourwisata">Tour Wisata</a></li>
              <li><a href="/katalog/travel">Travel Antarkota</a></li>
            </ul>
          </li>
          <li><a href="/galeri" class="nav-link">Galeri</a></li>
          <li class="dropdown">
            <a href="/#tentang" class="nav-link dropdown-toggle"
               onclick="(function(a){
                   if (window.innerWidth > 768) return;
                   var li = a.closest('li.dropdown');
                   var sub = li ? li.querySelector('.dropdown-menu') : null;
                   if (!sub) return;
                   var isOpen = sub.classList.contains('show');
                   if (!isOpen) {
                       event.preventDefault();
                       event.stopPropagation();
                       document.querySelectorAll('#navMenu .dropdown-menu.show').forEach(function(m){ if(m!==sub) m.classList.remove('show'); });
                       sub.classList.add('show');
                   }
               }).call(this, this)">
              Perusahaan <i class="fas fa-chevron-down" style="font-size: 0.8em; margin-left: 4px;"></i>
            </a>
            <ul class="dropdown-menu">
              <li><a href="/company-profile">Company Profile</a></li>
              <li><a href="/partnership">Partnership</a></li>
              <li><a href="/#tentang">Tentang Kami</a></li>
              <li><a href="/#kontak">Hubungi Kami</a></li>
            </ul>
          </li>
        </ul>
      </nav>

      <a href="https://wa.me/6285835916366?text=Halo%20FIN%20ROYAL%20TRANS%2C%20saya%20ingin%20travel%20Kualanamu%20ke%20${encodeURIComponent(r.tujuan)}"
         class="btn btn-primary btn-nav" target="_blank" rel="noopener">
        <i class="fab fa-whatsapp"></i> Booking
      </a>

      <button class="hamburger" id="hamburger" aria-label="Menu"
              style="position:relative; z-index:2147483647; pointer-events:auto; cursor:pointer; width:48px; height:48px; display:inline-flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; background:transparent; border:none; padding:0; -webkit-tap-highlight-color:transparent; touch-action:manipulation;"
              onclick="(function(btn){
                  event.preventDefault();
                  event.stopPropagation();
                  var existing = document.getElementById('mobileMenuInject');
                  if (existing) { existing.parentNode.removeChild(existing); btn.classList.remove('active'); return; }
                  var menu = document.createElement('div');
                  menu.id = 'mobileMenuInject';
                  menu.setAttribute('role','navigation');
                  menu.style.cssText = 'position:fixed; top:70px; left:0; right:0; background:#fff; z-index:2147483646; box-shadow:0 10px 30px rgba(0,0,0,.15); padding:8px 20px 20px; max-height:calc(100vh - 70px); overflow-y:auto; box-sizing:border-box; font-family:Poppins,sans-serif;';
                  var items = [
                      {label:'Home', href:'/', sub:null},
                      {label:'Katalog Mobil', href:'/katalog', sub:[
                          {label:'Lepas Kunci', href:'/katalog/lepaskunci'},
                          {label:'Dengan Driver', href:'/katalog/dengandriver'},
                          {label:'Antar Jemput', href:'/katalog/antarjemput'},
                          {label:'Tour Wisata', href:'/katalog/tourwisata'},
                          {label:'Travel Antarkota', href:'/katalog/travel'}
                      ]},
                      {label:'Galeri', href:'/galeri', sub:null},
                      {label:'Perusahaan', href:'/#tentang', sub:[
                          {label:'Company Profile', href:'/company-profile'},
                          {label:'Partnership', href:'/partnership'},
                          {label:'Tentang Kami', href:'/#tentang'},
                          {label:'Hubungi Kami', href:'/#kontak'}
                      ]}
                  ];
                  var ul = document.createElement('ul');
                  ul.style.cssText = 'list-style:none; margin:0; padding:0; display:flex; flex-direction:column;';
                  items.forEach(function(item){
                      var li = document.createElement('li');
                      li.style.cssText = 'display:block; width:100%; border-bottom:1px solid #eef2f7;';
                      var a = document.createElement('a');
                      a.href = item.href; a.textContent = item.label;
                      a.style.cssText = 'display:flex; align-items:center; justify-content:space-between; width:100%; padding:14px 4px; color:#0f172a; font-weight:600; font-size:0.98rem; text-decoration:none; box-sizing:border-box;';
                      if (item.sub) {
                          var arrow = document.createElement('span'); arrow.textContent = '\\u25BE';
                          arrow.style.cssText = 'font-size:1rem; color:#0f172a; transition:transform .2s ease;';
                          a.appendChild(arrow);
                          var subUl = document.createElement('ul');
                          subUl.style.cssText = 'display:none; list-style:none; margin:0; padding:4px 0 8px 14px; background:#f8fafc; border-radius:6px;';
                          item.sub.forEach(function(s){
                              var subLi = document.createElement('li'); subLi.style.cssText = 'border-bottom:1px solid #eef2f7;';
                              var subA = document.createElement('a'); subA.href = s.href; subA.textContent = s.label;
                              subA.style.cssText = 'display:block; padding:12px 8px; font-weight:500; font-size:0.94rem; color:#1e293b; text-decoration:none;';
                              subLi.appendChild(subA); subUl.appendChild(subLi);
                          });
                          a.addEventListener('click', function(ev){
                              var isOpen = subUl.style.display === 'block';
                              if (!isOpen) { ev.preventDefault(); ev.stopPropagation(); subUl.style.display = 'block'; arrow.style.transform = 'rotate(180deg)'; }
                          });
                          li.appendChild(a); li.appendChild(subUl);
                      } else { li.appendChild(a); }
                      ul.appendChild(li);
                  });
                  menu.appendChild(ul); document.body.appendChild(menu); btn.classList.add('active');
              }).call(this, this)">
        <span style="display:block;width:26px;height:3px;background:#0a2540;border-radius:3px;pointer-events:none;"></span>
        <span style="display:block;width:26px;height:3px;background:#0a2540;border-radius:3px;pointer-events:none;"></span>
        <span style="display:block;width:26px;height:3px;background:#0a2540;border-radius:3px;pointer-events:none;"></span>
      </button>
    </div>
  </header>

  <section class="hero" style="min-height: 40vh; padding-top: 120px; padding-bottom: 40px;">
    <div class="hero-overlay"></div>
    <div class="container hero-content" style="text-align: center; max-width: 100%;">
      <span class="badge"><i class="fas fa-route"></i> Travel Antarkota</span>
      <h1 style="margin-top: 1rem;">Travel Kualanamu ke <span class="highlight">${r.tujuan}</span></h1>
      <p>Harga all-in sudah termasuk BBM, parkir, dan tol. Pilih mobil, booking via WhatsApp.</p>
    </div>
  </section>

  <section class="footer-katalog" id="katalog" aria-label="Travel Kualanamu ke ${r.tujuan}">
    <div class="container">
      <div class="katalog-kategori-menu" style="display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-bottom: 3rem;">
        <a href="/katalog/lepaskunci" style="padding: 10px 24px; border-radius: 50px; border: 2px solid #e2e8f0; background: white; color: #0f172a; font-weight: 600; text-decoration: none; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);"><i class="fas fa-key" style="color: #d1a02e; margin-right: 5px;"></i> Lepas Kunci</a>
        <a href="/katalog/dengandriver" style="padding: 10px 24px; border-radius: 50px; border: 2px solid #e2e8f0; background: white; color: #0f172a; font-weight: 600; text-decoration: none; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);"><i class="fas fa-user-tie" style="color: #d1a02e; margin-right: 5px;"></i> Dengan Driver</a>
        <a href="/katalog/antarjemput" style="padding: 10px 24px; border-radius: 50px; border: 2px solid #e2e8f0; background: white; color: #0f172a; font-weight: 600; text-decoration: none; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);"><i class="fas fa-plane-arrival" style="color: #d1a02e; margin-right: 5px;"></i> Antar Jemput</a>
        <a href="/katalog/tourwisata" style="padding: 10px 24px; border-radius: 50px; border: 2px solid #e2e8f0; background: white; color: #0f172a; font-weight: 600; text-decoration: none; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);"><i class="fas fa-map-marked-alt" style="color: #d1a02e; margin-right: 5px;"></i> Tour Wisata</a>
        <a href="/katalog/travel" style="padding: 10px 24px; border-radius: 50px; border: 2px solid #e2e8f0; background: white; color: #0f172a; font-weight: 600; text-decoration: none; transition: 0.3s; box-shadow: 0 4px 10px rgba(0,0,0,0.05);"><i class="fas fa-route" style="color: #d1a02e; margin-right: 5px;"></i> Travel Antarkota</a>
      </div>

      <div class="footer-katalog-header" style="text-align: center; display: flex; flex-direction: column; align-items: center; margin-bottom: 2rem;">
        <span class="section-subtitle" style="color: #d1a02e; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; font-size: 0.9rem;">Travel Antarkota</span>
        <h2 class="section-title" style="font-size: 2.5rem; margin: 0.5rem 0; color: #0f172a;">Travel Kualanamu → ${r.tujuan}</h2>
        <p class="section-desc" style="color: #64748b; max-width: 640px;">${r.kab}. Harga all-in sudah termasuk BBM, parkir, dan tol.</p>
        <div style="margin-top: 14px; display: inline-flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
          <span style="background:#eef6ff; color:#1e40af; border:1px solid #bfdbfe; border-radius:999px; padding:6px 14px; font-size:0.85rem; font-weight:600;"><i class="fas fa-road" style="margin-right:6px;"></i> ±${r.km} km</span>
          <span style="background:#fff7e6; color:#92400e; border:1px solid #f5d08a; border-radius:999px; padding:6px 14px; font-size:0.85rem; font-weight:600;"><i class="fas fa-clock" style="margin-right:6px;"></i> ±${r.jam}</span>
          <span style="background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; border-radius:999px; padding:6px 14px; font-size:0.85rem; font-weight:600;"><i class="fas fa-tags" style="margin-right:6px;"></i> All-In (BBM + Tol + Parkir)</span>
        </div>
      </div>

      <div class="car-grid" id="carGrid">${carsHtml}
      </div>

      <div class="katalog-cta-bottom" style="text-align: center; margin-top: 3rem; margin-bottom: 1rem;">
        <a href="/katalog/travel" class="btn btn-primary" style="padding: 1rem 3rem; font-size: 1.1rem;">
          <i class="fas fa-arrow-left" style="margin-right: 8px;"></i> Lihat Rute Lain
        </a>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-logo"><img src="https://finroyaltrans.vercel.app/assets/logofinroyaltrans.png" alt="FIN ROYAL TRANS"></div>
          <p>Rental mobil terpercaya di Medan &amp; Kualanamu. Melayani sewa mobil harian, antar jemput bandara, dan paket wisata.</p>
          <div class="sosmed-links">
            <a href="https://web.facebook.com/finroyaltrans" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/finroyaltrans" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="https://www.tiktok.com/@finroyaltrans" target="_blank" rel="noopener" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
            <a href="https://wa.me/6285835916366" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Menu Cepat</h4>
          <ul>
            <li><a href="/">Home</a></li><li><a href="/katalog">Katalog Mobil</a></li><li><a href="/galeri">Galeri</a></li>
            <li><a href="/companyprofile">Company Profile</a></li><li><a href="/partnership">Partnership</a></li>
            <li><a href="/#tentang">Tentang Kami</a></li><li><a href="/#kontak">Hubungi Kami</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Layanan</h4>
          <ul>
            <li><a href="/katalog/lepaskunci">Rental Lepas Kunci</a></li>
            <li><a href="/katalog/dengandriver">Rental Dengan Driver</a></li>
            <li><a href="/katalog/antarjemput">Antar Jemput Bandara</a></li>
            <li><a href="/katalog/tourwisata">Tour Wisata</a></li>
            <li><a href="/katalog/travel">Travel Antarkota</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Kontak</h4>
          <ul class="footer-contact">
            <li><i class="fas fa-map-marker-alt"></i> Medan &amp; Kualanamu, Sumatera Utara</li>
            <li><i class="fab fa-whatsapp"></i> <a href="https://wa.me/6285835916366">+62 858-3591-6366</a></li>
            <li><i class="fas fa-envelope"></i> <a href="mailto:alfinali1997@gmail.com">alfinali1997@gmail.com</a></li>
            <li><i class="fas fa-clock"></i> 24 Jam / 7 Hari</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 FIN ROYAL TRANS. All Rights Reserved.</p>
        <p>Dibuat oleh: <a href="https://api.whatsapp.com/send/?phone=6281377515200&text&type=phone_number&app_absent=0">Muhamad Alfin Ali</a></p>
      </div>
    </div>
  </footer>

  <a href="https://wa.me/6285835916366?text=Halo%20FIN%20ROYAL%20TRANS%2C%20saya%20ingin%20travel%20Kualanamu%20ke%20${encodeURIComponent(r.tujuan)}" class="float-wa" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
  <button class="back-to-top" id="backToTop" aria-label="Kembali ke atas"><i class="fas fa-arrow-up"></i></button>

  <script src="/js/script.js"></script>
</body>
</html>`;
}

// Generate semua file
const outDir = path.join(__dirname, '..', 'katalog', 'travel');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

ROUTES.forEach(r => {
  const file = path.join(outDir, `${r.slug}.html`);
  fs.writeFileSync(file, buatFileHtml(r), 'utf8');
  console.log('✅ ' + r.slug + '.html');
});

console.log(`\nSelesai. ${ROUTES.length} file dibuat di ${outDir}`);
