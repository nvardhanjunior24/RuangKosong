const hari = +param('hari', HARI_DEMO);
const jam = +param('jam', 13);
const durasi = +param('durasi', 2);

try {
  sessionStorage.setItem('rk_cari', location.search);
} catch {
  /* abaikan */
}

const index = bangunIndeks();
const filter = { kapasitasMin: 0, jenis: '', gedung: '' };
let urutkan = 'terlama';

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

function gambarUrutkan() {
  const bar = document.querySelector('.bar-urut');
  if (!bar) return;
  let kontrol = bar.querySelector('#kontrol-urut');
  if (!kontrol) {
    kontrol = buatEl('span');
    kontrol.id = 'kontrol-urut';
    kontrol.style.cssText = 'display: inline-flex; align-items: center; gap: 6px;';
    bar.lastElementChild.replaceWith(kontrol);
  }
  kontrol.replaceChildren();
  kontrol.append('Urutkan: ');

  const opsiUrut = [
    { nilai: 'terlama', teks: 'Kosong terlama' },
    { nilai: 'nama', teks: 'Nama ruang' }
  ];

  for (const o of opsiUrut) {
    const aktif = urutkan === o.nilai;
    const btn = buatEl('button', 'chip btn-sm' + (aktif ? ' is-active' : ''), o.teks);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', aktif);
    btn.addEventListener('click', () => {
      urutkan = o.nilai;
      gambarDaftar();
      gambarUrutkan();
    });
    kontrol.append(btn);
  }
}

function gambarDaftar() {
  const hasil = cariRuang(index, hari, jam, durasi, filter, urutkan);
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
  gambarFilter('filter-gedung', 'gedung', [
    { nilai: '', teks: 'Semua' },
    { nilai: 'A', teks: 'Gedung A' },
    { nilai: 'B', teks: 'Gedung B' }
  ]);
  gambarUrutkan();
  gambarDaftar();
}

gambarSemua();