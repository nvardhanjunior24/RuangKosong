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
  return simpan.baca('rk_user', { peran: 'tamu', nama: 'Tamu', nim: null });
}

/* Perbarui tampilan status akun di navbar pada halaman publik */
/* Perbarui tampilan status akun di navbar pada halaman publik */
function sinkronNavbarUser() {
  const navContainer = document.querySelector('.navbar .container');
  const tombolAdmin = navContainer?.querySelector('a[href="dashboard.html"]');
  if (!navContainer || !tombolAdmin) return;

  const user = ambilSesi();
  const tombolLogin = navContainer.querySelector('a[href="login.html"]');

  // Rapikan jarak antar elemen dan dorong kelompok aksi ke kanan
  navContainer.style.gap = '20px';

  if (user.peran === 'mahasiswa') {
    if (tombolLogin) tombolLogin.remove();

    const grupUser = buatEl('div');
    grupUser.style.cssText = 'margin-left: auto; display: inline-flex; align-items: center; gap: 12px;';

    const badgeMhs = buatEl('span', 'badge badge-hijau', `${user.nama} (${user.nim})`);
    const linkGanti = buatEl('a', 'small', 'Ganti Akun');
    linkGanti.href = 'login.html';
    linkGanti.style.textDecoration = 'underline';

    tombolAdmin.style.marginLeft = '0';
    grupUser.append(badgeMhs, linkGanti, tombolAdmin);
    navContainer.append(grupUser);
  } else {
    const grupTamu = buatEl('div');
    grupTamu.style.cssText = 'margin-left: auto; display: inline-flex; align-items: center; gap: 12px;';

    const badgeTamu = buatEl('span', 'badge badge-netral', 'Mode Tamu');

    tombolAdmin.style.marginLeft = '0';
    if (tombolLogin) {
      tombolLogin.style.marginLeft = '0';
      grupTamu.append(badgeTamu, tombolLogin, tombolAdmin);
    } else {
      grupTamu.append(badgeTamu, tombolAdmin);
    }

    navContainer.append(grupTamu);
  }
}

sinkronNavbarUser();

/* Aksesibilitas modal: tutup dengan tombol dengan atribut data-tutup */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tutup]');
  if (t) t.closest('dialog').close();
});