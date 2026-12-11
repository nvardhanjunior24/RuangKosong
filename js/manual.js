const indexRuang = bangunIndeks();
const ubahanAdmin = simpan.baca('rk_ubahan', {});
const filterManual = { kata: '', gedung: '', jenis: '', statusSekarang: '' };
let urutkanManual = 'nama'; // 'nama' | 'terlama'

const NAMA_HARI_PENUH = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const NAMA_BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function formatTanggalLengkap(tgl) {
  return `${NAMA_HARI_PENUH[tgl.getDay()]}, ${tgl.getDate()} ${NAMA_BULAN_PENDEK[tgl.getMonth()]} ${tgl.getFullYear()}`;
}

function buatDaftar14Hari() {
  const mulai = new Date();
  mulai.setHours(0, 0, 0, 0);
  const daftar = [];

  for (let i = 0; i < 14; i++) {
    const tgl = new Date(mulai);
    tgl.setDate(mulai.getDate() + i);
    const dayOfWeek = tgl.getDay(); // 0 = Minggu ... 6 = Sabtu
    const indeksAkademik = dayOfWeek >= 1 && dayOfWeek <= 5 ? dayOfWeek - 1 : null;

    daftar.push({
      urutan: i,
      tanggal: tgl,
      labelTanggal: formatTanggalLengkap(tgl),
      isHariIni: i === 0,
      isAkhirPekan: indeksAkademik === null,
      indeksAkademik
    });
  }
  return daftar;
}

function renderChipManual(idGrup, kunci, opsi) {
  const grup = document.getElementById(idGrup);
  if (!grup) return;
  grup.replaceChildren();
  for (const o of opsi) {
    const aktif = filterManual[kunci] === o.nilai;
    const btn = buatEl('button', 'chip' + (aktif ? ' is-active' : ''), o.teks);
    btn.type = 'button';
    btn.disabled = Boolean(o.disabled);
    btn.setAttribute('aria-pressed', aktif);
    btn.addEventListener('click', () => {
      filterManual[kunci] = o.nilai;
      renderDaftarRuang();
    });
    grup.append(btn);
  }
}

function renderUrutkanManual() {
  const bar = document.querySelector('#view-daftar .bar-urut');
  if (!bar) return;
  let kontrol = bar.querySelector('#manual-kontrol-urut');
  if (!kontrol) {
    kontrol = buatEl('span');
    kontrol.id = 'manual-kontrol-urut';
    kontrol.style.cssText = 'display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap;';
    bar.lastElementChild.replaceWith(kontrol);
  }
  kontrol.replaceChildren();
  kontrol.append('Urutkan: ');

  const opsiUrut = [
    { nilai: 'terlama', teks: 'Kosong terlama' },
    { nilai: 'nama', teks: 'Nama ruang' }
  ];

  for (const o of opsiUrut) {
    const aktif = urutkanManual === o.nilai;
    const btn = buatEl('button', 'chip btn-sm' + (aktif ? ' is-active' : ''), o.teks);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', aktif);
    btn.addEventListener('click', () => {
      urutkanManual = o.nilai;
      renderDaftarRuang();
    });
    kontrol.append(btn);
  }
}

function bukaDetailRuang(ruangId, dorongHistory = true) {
  const ruang = RUANG.find(r => r.id === ruangId);
  if (!ruang) return;

  if (dorongHistory) {
    const urlBaru = `manual.html?ruang=${encodeURIComponent(ruang.id)}`;
    history.pushState({ ruang: ruang.id }, '', urlBaru);
  }

  document.getElementById('view-daftar').hidden = true;
  document.getElementById('view-detail').hidden = false;

  document.getElementById('manual-bc-ruang').textContent = ruang.id;
  document.getElementById('manual-judul-ruang').textContent = ruang.id;
  document.getElementById('manual-info-ruang').textContent =
    `Gedung ${ruang.gedung} \u00b7 ${ruang.jenis} \u00b7 Kapasitas ${ruang.kapasitas} orang`;
  document.getElementById('manual-fasilitas-ruang').textContent = `Fasilitas: ${ruang.fasilitas}`;

  const badge = document.getElementById('manual-badge-status');
  if (ubahanAdmin[ruang.id]) {
    badge.className = 'badge badge-kuning';
    badge.textContent = 'Diubah admin';
  } else {
    badge.className = 'badge badge-hijau';
    badge.textContent = 'Sesuai jadwal';
  }

  const daftarHari = buatDaftar14Hari();
  document.getElementById('rentang-tanggal').textContent =
    `${daftarHari[0].labelTanggal} \u2013 ${daftarHari[13].labelTanggal}`;

  const wadah = document.getElementById('jadwal-2minggu');
  wadah.replaceChildren();

  for (const h of daftarHari) {
    const kartuHari = buatEl('div', 'hari-14-item' + (h.isHariIni ? ' is-today' : ''));

    const kepala = buatEl('div', 'hari-14-head');
    const judulHari = buatEl('strong', '', h.labelTanggal);
    kepala.append(judulHari);

    if (h.isHariIni) {
      kepala.append(buatEl('span', 'badge badge-hijau', 'Hari Ini'));
    } else if (h.urutan === 7) {
      kepala.append(buatEl('span', 'badge badge-netral', 'Minggu ke-2'));
    }

    kartuHari.append(kepala);

    if (h.isAkhirPekan) {
      const libur = buatEl(
        'div',
        'hari-14-libur',
        'Akhir pekan \u2014 tidak ada kegiatan perkuliahan terjadwal.'
      );
      kartuHari.append(libur);
    } else {
      const ruler = buatEl('div', 'ruler');
      for (let j = 7; j <= 18; j++) {
        ruler.append(buatEl('span', '', String(j).padStart(2, '0') + '.00'));
      }

      const timeline = buatEl('div', 'timeline');
      const segmenHari = buatSegmen((indexRuang[ruang.id] && indexRuang[ruang.id][h.indeksAkademik]) || []);

      for (const s of segmenHari) {
        const blok = buatEl('div', 'seg ' + (s.pakai ? 'seg-pakai' : 'seg-kosong'));
        blok.style.setProperty('--jam', (s.selesai - s.mulai) / 60);
        blok.title = `${s.pakai ? s.nama : 'Kosong'} (${format(s.mulai)}\u2013${format(s.selesai)})`;
        blok.append(
          buatEl('strong', '', s.pakai ? s.nama : 'Kosong'),
          buatEl('small', '', `${format(s.mulai)}\u2013${format(s.selesai)}`)
        );
        timeline.append(blok);
      }

      kartuHari.append(ruler, timeline);
    }

    wadah.append(kartuHari);
  }

  siapkanModalLapor(ruang);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function kembaliKeDaftar(dorongHistory = true) {
  if (dorongHistory) {
    history.pushState({}, '', 'manual.html');
  }
  document.getElementById('view-detail').hidden = true;
  document.getElementById('view-daftar').hidden = false;
  renderDaftarRuang();
}

function renderDaftarRuang() {
  const infoSistem = infoWaktuSistem();

  // Jika di luar jam akademik, reset filter statusSekarang ke '' agar daftar tidak kosong secara keliru
  if (!infoSistem.aktifAkademik && filterManual.statusSekarang) {
    filterManual.statusSekarang = '';
  }

  renderChipManual('manual-filter-gedung', 'gedung', [
    { nilai: '', teks: 'Semua' },
    { nilai: 'A', teks: 'A' },
    { nilai: 'B', teks: 'B' }
  ]);
  renderChipManual('manual-filter-jenis', 'jenis', [
    { nilai: '', teks: 'Semua' },
    { nilai: 'Kelas', teks: 'Kelas' },
    { nilai: 'Lab', teks: 'Lab' }
  ]);
  renderChipManual('manual-filter-status', 'statusSekarang', [
    { nilai: '', teks: 'Semua' },
    { nilai: 'kosong', teks: 'Kosong', disabled: !infoSistem.aktifAkademik },
    { nilai: 'dipakai', teks: 'Tidak kosong', disabled: !infoSistem.aktifAkademik }
  ]);
  renderUrutkanManual();

  const kata = filterManual.kata.trim().toLowerCase();

  const daftarDiperkaya = RUANG
    .filter(r => {
      if (filterManual.gedung && r.gedung !== filterManual.gedung) return false;
      if (filterManual.jenis && r.jenis !== filterManual.jenis) return false;
      if (kata && !r.id.toLowerCase().includes(kata) && !r.fasilitas.toLowerCase().includes(kata)) {
        return false;
      }
      return true;
    })
    .map(r => {
      if (!infoSistem.aktifAkademik) {
        return { ...r, stSekarang: null };
      }
      const st = statusSekarang(indexRuang, r.id, infoSistem.indeksHariKerja, infoSistem.menitAsli);
      return { ...r, stSekarang: st };
    })
    .filter(r => {
      if (!filterManual.statusSekarang || !r.stSekarang) return true;
      if (filterManual.statusSekarang === 'kosong') return r.stSekarang.kosong;
      if (filterManual.statusSekarang === 'dipakai') return !r.stSekarang.kosong;
      return true;
    });

  daftarDiperkaya.sort((a, b) => {
    if (urutkanManual === 'terlama' && infoSistem.aktifAkademik && a.stSekarang && b.stSekarang) {
      if (a.stSekarang.kosong !== b.stSekarang.kosong) {
        return a.stSekarang.kosong ? -1 : 1; // ruang kosong dulu
      }
      if (a.stSekarang.kosong && b.stSekarang.kosong) {
        return b.stSekarang.sampai - a.stSekarang.sampai; // kosong terlama dulu
      }
    }
    return a.id.localeCompare(b.id, 'id', { numeric: true });
  });

  const subTgl = document.getElementById('sub-tanggal');
  const ketJam = infoSistem.aktifAkademik
    ? 'Status real-time aktif'
    : 'Di luar jam akademik (07.00–18.00)';
  subTgl.textContent = `Hari ini ${formatTanggalLengkap(new Date())} (${format(infoSistem.menitAsli)}) \u00b7 ${ketJam}`;

  const grid = document.getElementById('manual-grid-ruang');
  grid.replaceChildren();

  for (const r of daftarDiperkaya) {
    const kartu = buatEl('button', 'kartu-ruang');
    kartu.type = 'button';

    let badgeStatus;
    if (!r.stSekarang) {
      badgeStatus = buatEl('span', 'badge badge-netral', 'Di luar jam kuliah');
    } else if (r.stSekarang.kosong) {
      badgeStatus = buatEl('span', 'badge badge-hijau', `Kosong s.d. ${format(r.stSekarang.sampai)}`);
    } else {
      badgeStatus = buatEl('span', 'badge badge-merah', `Tidak kosong s.d. ${format(r.stSekarang.sampai)}`);
    }

    kartu.append(
      buatEl('span', 'nama', r.id),
      buatEl('span', 'small', `Gedung ${r.gedung} \u00b7 ${r.jenis} \u00b7 Kapasitas ${r.kapasitas} orang`),
      buatEl('span', 'small', r.fasilitas),
      badgeStatus
    );

    kartu.addEventListener('click', () => bukaDetailRuang(r.id, true));
    grid.append(kartu);
  }

  document.getElementById('manual-jumlah').textContent = `${daftarDiperkaya.length} dari ${RUANG.length} ruang`;
  document.getElementById('manual-kosong').hidden = daftarDiperkaya.length > 0;
}

function siapkanModalLapor(ruang) {
  const sesi = ambilSesi();
  const btnLapor = document.getElementById('manual-btn-lapor');
  const modalLapor = document.getElementById('manual-modal-lapor');
  const modalTerima = document.getElementById('manual-modal-terima');
  const btnKirim = document.getElementById('manual-btn-kirim');
  const opsi = modalLapor.querySelectorAll('[data-pilih]');
  const infoSistem = infoWaktuSistem();

  document.getElementById('manual-lapor-sub').textContent =
    `${ruang.id} \u00b7 ${infoSistem.namaHariAsli}, ${format(infoSistem.menitAsli)}`;

  const lamaCatatan = btnLapor.parentElement.querySelector('.catatan-tamu-manual');
  if (lamaCatatan) lamaCatatan.remove();

  if (!sesi || sesi.peran !== 'mahasiswa') {
    btnLapor.disabled = true;
    btnLapor.setAttribute('aria-disabled', 'true');
    const tujuanKembali = encodeURIComponent(`manual.html?ruang=${encodeURIComponent(ruang.id)}`);
    const infoBatasan = buatEl('p', 'small catatan-tamu-manual');
    infoBatasan.style.cssText = 'margin-top: 6px; line-height: 22px;';
    infoBatasan.innerHTML = `Mode Tamu tidak dapat melapor. <a href="login.html?kembali=${tujuanKembali}" style="color: var(--hijau); font-weight: 600; text-decoration: underline;">Login Mahasiswa</a> untuk melapor.`;
    btnLapor.insertAdjacentElement('afterend', infoBatasan);
    return;
  }

  btnLapor.disabled = false;
  btnLapor.removeAttribute('aria-disabled');
  let terpilih = null;

  btnLapor.onclick = () => {
    terpilih = null;
    btnKirim.disabled = true;
    opsi.forEach(o => o.classList.remove('is-active'));
    modalLapor.showModal();
  };

  opsi.forEach(o => {
    o.onclick = () => {
      terpilih = o.dataset.pilih;
      btnKirim.disabled = false;
      opsi.forEach(x => x.classList.toggle('is-active', x === o));
    };
  });

  btnKirim.onclick = () => {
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
  };
}

document.getElementById('input-cari-ruang').addEventListener('input', (e) => {
  filterManual.kata = e.target.value;
  renderDaftarRuang();
});

document.getElementById('btn-kembali-daftar').addEventListener('click', (e) => {
  e.preventDefault();
  kembaliKeDaftar(true);
});

window.addEventListener('popstate', () => {
  const ruangParam = param('ruang', '');
  if (ruangParam) {
    bukaDetailRuang(ruangParam, false);
  } else {
    kembaliKeDaftar(false);
  }
});

/* Inisialisasi awal */
const ruangAwal = param('ruang', '');
if (ruangAwal && RUANG.some(r => r.id === ruangAwal)) {
  bukaDetailRuang(ruangAwal, false);
} else {
  renderDaftarRuang();
}