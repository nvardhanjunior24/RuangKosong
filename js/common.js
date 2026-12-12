const JAM_BUKA = 7 * 60, JAM_TUTUP = 18 * 60;
const HARI_DEMO = 2;                 // Rabu: hari yang dipakai untuk demo dan perubahan admin
const WAKTU_DEMO = 13 * 60 + 5;      // 13.05, sama seperti di desain
const NAMA_HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
const HARI_PENDEK = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];

function keMenit(teks) {
  const [j, m] = teks.split(':').map(Number);
  return j * 60 + m;
}

function format(menit) {
  return String(Math.floor(menit / 60)).padStart(2, '0') + '.' + String(menit % 60).padStart(2, '0');
}

function param(nama, awal) {
  const v = new URLSearchParams(location.search).get(nama);
  return v === null ? awal : v;
}

function buatEl(tag, kelas, teks) {
  const e = document.createElement(tag);
  if (kelas) e.className = kelas;
  if (teks !== undefined) e.textContent = teks;
  return e;
}

/* localStorage dengan pengaman (bisa gagal jika dinonaktifkan) */
const simpan = {
  baca(kunci, awal) {
    try {
      const v = localStorage.getItem(kunci);
      return v === null ? awal : JSON.parse(v);
    } catch {
      return awal;
    }
  },
  tulis(kunci, nilai) {
    try {
      localStorage.setItem(kunci, JSON.stringify(nilai));
    } catch {
      /* abaikan */
    }
  }
};

/* Laporan mahasiswa: nilai awal sama dengan desain */
function ambilLaporan() {
  return simpan.baca('rk_laporan', [
    { ruang: 'RK-203', teks: 'dilaporkan sedang dipakai · 5 menit lalu' },
    { ruang: 'RK-204', teks: 'dilaporkan benar-benar kosong · 12 menit lalu' }
  ]);
}

/* Baca waktu asli dari jam komputer tanpa memaksa ke waktu demo */
function infoWaktuSistem() {
  const d = new Date();
  const hariAsli = d.getDay(); // 0 = Minggu, 1 = Senin ... 6 = Sabtu
  const menitAsli = d.getHours() * 60 + d.getMinutes();
  const namaHariAsli = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][hariAsli];
  const indeksHariKerja = hariAsli >= 1 && hariAsli <= 5 ? hariAsli - 1 : null;
  const dalamJamAkademik = menitAsli >= JAM_BUKA && menitAsli < JAM_TUTUP;
  const aktifAkademik = indeksHariKerja !== null && dalamJamAkademik;

  return {
    hariAsli,
    namaHariAsli,
    menitAsli,
    indeksHariKerja,
    dalamJamAkademik,
    aktifAkademik
  };
}

/* Kompatibilitas pemanggil lama: tetap kembalikan hari & menit aktual */
function waktuSekarang() {
  const w = infoWaktuSistem();
  return {
    hari: w.indeksHariKerja ?? HARI_DEMO,
    menit: w.menitAsli,
    aktifAkademik: w.aktifAkademik
  };
}

/* Manajemen Sesi Pengguna (Default: Tamu) */
function ambilSesi() {
  const sesi = simpan.baca('rk_user', { peran: 'tamu', nama: 'Tamu', nim: null });
  const sesiAdmin = simpan.baca('rk_admin', null);

  if (sesi.peran === 'admin' && (!sesiAdmin || !sesiAdmin.login)) {
    const tamu = { peran: 'tamu', nama: 'Tamu', nim: null };
    simpan.tulis('rk_user', tamu);
    return tamu;
  }

  if (sesi.peran === 'admin' && sesiAdmin?.login && (!sesi.nama || sesi.nama === 'Admin') && sesiAdmin.nama) {
    const diperbarui = { ...sesi, nama: sesiAdmin.nama };
    simpan.tulis('rk_user', diperbarui);
    return diperbarui;
  }

  return sesi;
}

function keluarKeModeTamu() {
  try {
    localStorage.removeItem('rk_admin');
  } catch {
    /* abaikan */
  }
  simpan.tulis('rk_user', { peran: 'tamu', nama: 'Tamu', nim: null });
  location.href = 'index.html';
}

function bukaHalamanAdmin(e) {
  if (e) e.preventDefault();
  const sesiAdmin = simpan.baca('rk_admin', null);
  if (sesiAdmin && sesiAdmin.login) {
    simpan.tulis('rk_user', {
      peran: 'admin',
      nama: sesiAdmin.nama || 'Admin Akademik',
      nim: null
    });
    location.href = 'dashboard.html';
  } else {
    location.href = 'admin-login.html';
  }
}

/* Ikon SVG ringkas untuk tampilan mobile */
const IKON_NAV = {
  rumah: `<svg class="ikon-nav" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>`,
  daftar: `<svg class="ikon-nav" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  dashboard: `<svg class="ikon-nav" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/></svg>`,
  akun: `<svg class="ikon-nav" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`
};

function isiKontenSidebarLogin(aside) {
  const sesi = ambilSesi();
  const sesiAdmin = simpan.baca('rk_admin', null);
  const isMhs = sesi.peran === 'mahasiswa';
  const isAdmin = Boolean(sesiAdmin && sesiAdmin.login) || sesi.peran === 'admin';
  const namaAdmin = sesi.nama && sesi.nama !== 'Admin'
    ? sesi.nama
    : (sesiAdmin?.nama || 'Admin Akademik');

  let statusTeks = 'Status saat ini: Mode Tamu';
  if (isMhs) {
    statusTeks = `Masuk sebagai ${sesi.nama} (${sesi.nim})`;
  } else if (isAdmin) {
    statusTeks = `Masuk sebagai ${namaAdmin} (${sesiAdmin?.username || 'admin'})`;
  }

  const kartuMahasiswa = !isMhs
    ? `
      <a class="sidebar-opsi sidebar-opsi-mhs" href="login.html">
        <strong>Mahasiswa</strong>
        <span class="small">Masuk menggunakan akun mahasiswa untuk melapor status ruang</span>
      </a>
    `
    : '';

  const kartuAdmin = !isAdmin
    ? `
      <a class="sidebar-opsi sidebar-opsi-admin" href="admin-login.html" id="sidebar-link-admin">
        <strong>Admin</strong>
        <span class="small">Masuk ke dashboard admin untuk mengelola jadwal &amp; ruang</span>
      </a>
    `
    : '';

  const opsiKeluarTamu = (isMhs || isAdmin)
    ? `
      <button class="sidebar-opsi" type="button" id="btn-keluar-tamu">
        <strong>Keluar ke Mode Tamu</strong>
        <span class="small">Kembali menggunakan aplikasi sebagai tamu</span>
      </button>
    `
    : '';

  aside.innerHTML = `
    <div class="sidebar-head">
      <div>
        <h2 class="h3">Login Sebagai</h2>
        <p class="small">${statusTeks}</p>
      </div>
      <button class="sidebar-tutup" type="button" id="btn-tutup-sidebar" aria-label="Tutup panel login">&times;</button>
    </div>
    <div class="sidebar-body">
      ${kartuMahasiswa}
      ${kartuAdmin}
      ${opsiKeluarTamu}
    </div>
  `;

  aside.querySelector('#btn-tutup-sidebar')?.addEventListener('click', () => {
    window.__tutupSidebarLogin?.();
  });

  aside.querySelector('#sidebar-link-admin')?.addEventListener('click', (e) => {
    bukaHalamanAdmin(e);
  });

  aside.querySelector('#btn-keluar-tamu')?.addEventListener('click', () => {
    keluarKeModeTamu();
  });
}

function pastikanSidebarLogin() {
  let backdrop = document.getElementById('sidebar-backdrop');
  let aside = document.getElementById('sidebar-login-sebagai');

  if (!backdrop) {
    backdrop = buatEl('div', 'sidebar-backdrop');
    backdrop.id = 'sidebar-backdrop';
    backdrop.hidden = true;
    document.body.append(backdrop);
  }

  if (!aside) {
    aside = buatEl('aside', 'sidebar-login');
    aside.id = 'sidebar-login-sebagai';
    aside.setAttribute('aria-label', 'Login Sebagai');
    aside.setAttribute('aria-hidden', 'true');
    document.body.append(aside);
  }

  isiKontenSidebarLogin(aside);

  const tutupSidebar = () => {
    aside.classList.remove('is-buka');
    aside.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
  };

  const bukaSidebar = () => {
    isiKontenSidebarLogin(aside);
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      aside.classList.add('is-buka');
      aside.setAttribute('aria-hidden', 'false');
    });
  };

  backdrop.onclick = tutupSidebar;
  window.__tutupSidebarLogin = tutupSidebar;
  window.__bukaSidebarLogin = bukaSidebar;

  if (!window.__sidebarEscBound) {
    window.__sidebarEscBound = true;
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && aside.classList.contains('is-buka')) tutupSidebar();
    });
  }
}

/* Perbarui tampilan status akun di navbar pada halaman publik */
function sinkronNavbarUser() {
  const navContainer = document.querySelector('.navbar .container');
  const tombolAdmin = navContainer?.querySelector('a[href="dashboard.html"], a[href="admin-login.html"]');
  if (!navContainer || !tombolAdmin) return;

  const linkBeranda = navContainer.querySelector('a[href="index.html"]:not(.logo)');
  const linkDaftar = navContainer.querySelector('a[href="manual.html"]');

  if (linkBeranda && !linkBeranda.querySelector('.ikon-nav')) {
    const teks = linkBeranda.textContent.trim();
    linkBeranda.innerHTML = `${IKON_NAV.rumah}<span class="teks-nav">${teks}</span>`;
    linkBeranda.setAttribute('aria-label', teks);
  }

  if (linkDaftar && !linkDaftar.querySelector('.ikon-nav')) {
    const teks = linkDaftar.textContent.trim();
    linkDaftar.innerHTML = `${IKON_NAV.daftar}<span class="teks-nav">${teks}</span>`;
    linkDaftar.setAttribute('aria-label', teks);
  }

  const user = ambilSesi();
  const tombolLogin = navContainer.querySelector('a[href="login.html"]');

  navContainer.style.gap = '20px';

  navContainer.querySelectorAll('.grup-aksi-desktop, .btn-trigger-mobile, .btn-dash-mobile, .link-dash-desktop').forEach(el => el.remove());

  if (tombolLogin) {
    tombolLogin.style.display = '';
    tombolLogin.style.marginLeft = '0';
    tombolLogin.classList.remove('sembunyi-mobile');
  }
  tombolAdmin.style.display = '';
  tombolAdmin.style.marginLeft = '0';
  tombolAdmin.classList.remove('sembunyi-mobile');
  tombolAdmin.onclick = bukaHalamanAdmin;

  const grupDesktop = buatEl('div', 'grup-aksi-desktop');
  grupDesktop.style.cssText = 'margin-left: auto; display: inline-flex; align-items: center; gap: 12px;';

  if (user.peran === 'mahasiswa') {
    if (tombolLogin) tombolLogin.remove();
    const badgeMhs = buatEl('span', 'badge badge-hijau', `${user.nama} (${user.nim})`);
    const linkKeluar = buatEl('button', 'small', 'Mode Tamu');
    linkKeluar.type = 'button';
    linkKeluar.style.cssText = 'background: none; border: 0; padding: 0; text-decoration: underline;';
    linkKeluar.addEventListener('click', keluarKeModeTamu);

    const linkGanti = buatEl('a', 'small', 'Ganti Akun');
    linkGanti.href = 'login.html';
    linkGanti.style.textDecoration = 'underline';

    grupDesktop.append(badgeMhs, linkGanti, linkKeluar, tombolAdmin);
  } else if (user.peran === 'admin') {
    const sesiAdmin = simpan.baca('rk_admin', null);
    const namaAdmin = user.nama && user.nama !== 'Admin'
      ? user.nama
      : (sesiAdmin?.nama || 'Admin Akademik');

    if (user.nama !== namaAdmin) {
      simpan.tulis('rk_user', { peran: 'admin', nama: namaAdmin, nim: null });
    }

    tombolAdmin.style.display = 'none';

    // Link "Dashboard" di samping "Daftar Ruang" pada tampilan desktop
    const linkDashSamping = buatEl('a', 'nav-link link-dash-desktop', 'Dashboard');
    linkDashSamping.href = 'dashboard.html';
    if (location.pathname.endsWith('dashboard.html')) {
      linkDashSamping.setAttribute('aria-current', 'page');
    }
    linkDashSamping.onclick = bukaHalamanAdmin;

    if (linkDaftar) {
      linkDaftar.insertAdjacentElement('afterend', linkDashSamping);
    } else {
      navContainer.append(linkDashSamping);
    }

    const badgeAdmin = buatEl('span', 'badge badge-kuning', `Mode Admin · ${namaAdmin}`);
    const linkKeluar = buatEl('button', 'small', 'Keluar Tamu');
    linkKeluar.type = 'button';
    linkKeluar.style.cssText = 'background: none; border: 0; padding: 0; text-decoration: underline;';
    linkKeluar.addEventListener('click', keluarKeModeTamu);

    if (tombolLogin) {
      grupDesktop.append(badgeAdmin, linkKeluar, tombolLogin);
    } else {
      grupDesktop.append(badgeAdmin, linkKeluar);
    }

    // Pintasan ikon Dashboard khusus mobile di navbar saat sudah login admin
    const btnDashMobile = buatEl('a', 'nav-link btn-dash-mobile');
    btnDashMobile.href = 'dashboard.html';
    btnDashMobile.setAttribute('aria-label', 'Dashboard Admin');
    if (location.pathname.endsWith('dashboard.html')) {
      btnDashMobile.setAttribute('aria-current', 'page');
    }
    btnDashMobile.innerHTML = `${IKON_NAV.dashboard}<span class="teks-nav">Dashboard</span>`;
    btnDashMobile.onclick = bukaHalamanAdmin;

    pastikanSidebarLogin();
    const btnMobileAkun = buatEl('button', 'btn btn-secondary btn-trigger-mobile');
    btnMobileAkun.type = 'button';
    btnMobileAkun.setAttribute('aria-label', 'Login Sebagai');
    btnMobileAkun.innerHTML = `${IKON_NAV.akun}<span>Admin</span>`;
    btnMobileAkun.addEventListener('click', () => window.__bukaSidebarLogin?.());

    navContainer.append(grupDesktop, btnDashMobile, btnMobileAkun);
  } else {
    const badgeTamu = buatEl('span', 'badge badge-netral', 'Mode Tamu');
    if (tombolLogin) {
      grupDesktop.append(badgeTamu, tombolLogin, tombolAdmin);
    } else {
      grupDesktop.append(badgeTamu, tombolAdmin);
    }
  }

  if (!navContainer.querySelector('.btn-trigger-mobile')) {
    if (tombolLogin) tombolLogin.classList.add('sembunyi-mobile');
    tombolAdmin.classList.add('sembunyi-mobile');

    pastikanSidebarLogin();
    const labelMobile = user.peran === 'mahasiswa' ? 'Mahasiswa' : 'Mode Tamu';
    const btnMobileAkun = buatEl('button', 'btn btn-secondary btn-trigger-mobile');
    btnMobileAkun.type = 'button';
    btnMobileAkun.setAttribute('aria-label', 'Login Sebagai');
    btnMobileAkun.innerHTML = `${IKON_NAV.akun}<span>${labelMobile}</span>`;
    btnMobileAkun.addEventListener('click', () => window.__bukaSidebarLogin?.());

    navContainer.append(grupDesktop, btnMobileAkun);
  }
}

sinkronNavbarUser();

/* Aksesibilitas modal: tutup dengan tombol dengan atribut data-tutup */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tutup]');
  if (t) t.closest('dialog').close();
});