const hari = +param('hari', HARI_DEMO);
const jam = +param('jam', 13);
const durasi = +param('durasi', 2);

try {
  sessionStorage.setItem('rk_cari', location.search);
} catch {
  /* abaikan */
}

const index = bangunIndeks();
const filter = { kapasitasMin: 0, jenis: '' };

document.getElementById('judul').textContent =
  `Hasil: ${HARI_PENDEK[hari]} ${format(jam * 60)}\u2013${format((jam + durasi) * 60)}`;

function gambarFilter(idGrup, kunci, opsi) {
  const grup = document.getElementById(idGrup);
  grup.replaceChildren();
  for (const o of opsi) {
    const aktif = filter[kunci] === o.nilai;
    const b = buatEl('button', 'chip' + (aktif ? ' is-active' : ''), o.teks);
    b.type = 'button';
    b.setAttribute('aria-pressed', aktif);
    b.addEventListener('click', () => {
      filter[kunci] = o.nilai;
      gambarSemua();
    });
    grup.append(b);
  }
}

function gambarDaftar() {
  const hasil = cariRuang(index, hari, jam, durasi, filter);
  const daftar = document.getElementById('daftar');
  daftar.replaceChildren();
  for (const r of hasil) {
    const kartu = buatEl('a', 'kartu-ruang');
    kartu.href = `detail.html?ruang=${encodeURIComponent(r.id)}&hari=${hari}`;
    const infoGedung = r.gedung ? `Gedung ${r.gedung} \u00b7 ` : '';
    kartu.append(
      buatEl('span', 'nama', r.id),
      buatEl('span', 'small', `${infoGedung}Kapasitas ${r.kapasitas} orang \u00b7 ${r.fasilitas}`),
      buatEl('span', 'badge badge-hijau', 'Kosong s.d. ' + format(r.sampai))
    );
    daftar.append(kartu);
  }
  document.getElementById('jumlah').textContent = hasil.length + ' ruang kosong';
  document.getElementById('pesan-kosong').hidden = hasil.length > 0;
}

function gambarSemua() {
  gambarFilter('filter-kapasitas', 'kapasitasMin', [
    { nilai: 0, teks: 'Semua' },
    { nilai: 30, teks: '30+' },
    { nilai: 40, teks: '40+' }
  ]);
  gambarFilter('filter-jenis', 'jenis', [
    { nilai: '', teks: 'Semua' },
    { nilai: 'Kelas', teks: 'Kelas' },
    { nilai: 'Lab', teks: 'Lab' }
  ]);
  gambarDaftar();
}

gambarSemua();