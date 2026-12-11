const id = param('ruang', RUANG[0].id);
const hari = +param('hari', HARI_DEMO);
const ruang = RUANG.find(r => r.id === id) || RUANG[0];
const index = bangunIndeks();
const ubahan = simpan.baca('rk_ubahan', {});

document.getElementById('judul-ruang').textContent = ruang.id;
document.getElementById('bc-ruang').textContent = ruang.id;
document.getElementById('info-ruang').textContent = `Kapasitas ${ruang.kapasitas} \u00b7 ${ruang.fasilitas}`;
document.getElementById('judul-jadwal').textContent = 'Jadwal ' + NAMA_HARI[hari];
const waktuKini = waktuSekarang();
document.getElementById('lapor-sub').textContent = `${ruang.id} \u00b7 ${NAMA_HARI[hari]}, ${format(waktuKini.menit)}`;

try {
  document.getElementById('kembali').href = 'hasil.html' + (sessionStorage.getItem('rk_cari') || '');
} catch {
  /* abaikan */
}

const badge = document.getElementById('badge-status');
if (ubahan[ruang.id]) {
  badge.className = 'badge badge-kuning';
  badge.textContent = 'Diubah admin';
}

/* Penggaris jam: 07.00 sampai 18.00 (12 label) */
const ruler = document.getElementById('ruler');
for (let j = 7; j <= 18; j++) {
  ruler.append(buatEl('span', '', String(j).padStart(2, '0') + '.00'));
}

/* Blok jadwal: lebar = durasi (jam) x 72px lewat variabel --jam */
const timeline = document.getElementById('timeline');
for (const s of buatSegmen((index[ruang.id] && index[ruang.id][hari]) || [])) {
  const blok = buatEl('div', 'seg ' + (s.pakai ? 'seg-pakai' : 'seg-kosong'));
  blok.style.setProperty('--jam', (s.selesai - s.mulai) / 60);
  blok.append(
    buatEl('strong', '', s.pakai ? s.nama : 'Kosong'),
    buatEl('small', '', format(s.mulai) + '\u2013' + format(s.selesai))
  );
  timeline.append(blok);
}

/* Pembatasan Akses & Modal Lapor */
const sesi = ambilSesi();
const btnLapor = document.getElementById('btn-lapor');
const modalLapor = document.getElementById('modal-lapor');
const modalTerima = document.getElementById('modal-terima');
const btnKirim = document.getElementById('btn-kirim');
const opsi = modalLapor.querySelectorAll('[data-pilih]');
let terpilih = null;

if (!sesi || sesi.peran !== 'mahasiswa') {
  // Nonaktifkan tombol lapor dan cegah modal terbuka untuk Tamu
  btnLapor.disabled = true;
  btnLapor.setAttribute('aria-disabled', 'true');
  btnLapor.title = 'Khusus mahasiswa yang sudah login';

  const tujuanKembali = encodeURIComponent(`detail.html?ruang=${encodeURIComponent(ruang.id)}&hari=${hari}`);
  const infoBatasan = buatEl('p', 'small');
  infoBatasan.style.cssText = 'margin-top: 6px; line-height: 22px;';
  infoBatasan.innerHTML = `Mode Tamu tidak dapat melapor. <a href="login.html?kembali=${tujuanKembali}" style="color: var(--hijau); font-weight: 600; text-decoration: underline; margin-left: 2px;">Login Mahasiswa</a> untuk melapor.`;
  btnLapor.insertAdjacentElement('afterend', infoBatasan);
} else {
  // Hanya mahasiswa terdaftar yang bisa membuka modal dan mengirim laporan
  btnLapor.addEventListener('click', () => {
    terpilih = null;
    btnKirim.disabled = true;
    opsi.forEach(o => o.classList.remove('is-active'));
    modalLapor.showModal();
  });

  opsi.forEach(o => o.addEventListener('click', () => {
    terpilih = o.dataset.pilih;
    btnKirim.disabled = false;
    opsi.forEach(x => x.classList.toggle('is-active', x === o));
  }));

  btnKirim.addEventListener('click', () => {
    if (!terpilih) return;
    const laporan = ambilLaporan().filter(l => l.ruang !== ruang.id);
    const kondisi = terpilih === 'dipakai' ? 'sedang dipakai' : 'benar-benar kosong';
    laporan.unshift({
      ruang: ruang.id,
      teks: `dilaporkan ${kondisi} oleh ${sesi.nama} (${sesi.nim}) \u00b7 baru saja`
    });
    simpan.tulis('rk_laporan', laporan);
    modalLapor.close();
    modalTerima.showModal();
  });
}