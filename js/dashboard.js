/* Lindungi halaman dashboard: wajib login admin */
const sesiAdmin = simpan.baca('rk_admin', null);
if (!sesiAdmin || !sesiAdmin.login) {
  location.replace('admin-login.html');
} else {
  simpan.tulis('rk_user', {
    peran: 'admin',
    nama: sesiAdmin.nama || 'Admin Akademik',
    nim: null
  });
}

/* Bersihkan sesi admin saat klik tombol Keluar di navbar */
const tombolKeluar = document.querySelector('header.navbar a[href="index.html"].btn');
if (tombolKeluar) {
  tombolKeluar.addEventListener('click', () => {
    try {
      localStorage.removeItem('rk_admin');
    } catch {
      /* abaikan */
    }
  });
}

/* Dashboard memakai waktu demo yang tetap (Rabu 13.05) supaya hasilnya sama dengan desain */
let idEdit = null, statusEdit = 'dipakai';
const modal = document.getElementById('modal-ubah');
const tombolStatus = modal.querySelectorAll('[data-status]');

function bukaUbah(id) {
  idEdit = id;
  statusEdit = 'dipakai';
  document.getElementById('ubah-judul').textContent = 'Ubah Status ' + id;
  document.getElementById('ubah-mulai').value = '15:00';
  document.getElementById('ubah-selesai').value = '17:00';
  document.getElementById('ubah-ket').value = 'Kuliah pengganti';
  document.getElementById('ubah-galat').hidden = true;
  tandaiStatus();
  modal.showModal();
}

function tandaiStatus() {
  tombolStatus.forEach(b => b.classList.toggle('is-active', b.dataset.status === statusEdit));
}

tombolStatus.forEach(b => b.addEventListener('click', () => {
  statusEdit = b.dataset.status;
  tandaiStatus();
}));

function gambar() {
  const index = bangunIndeks();
  const ubahan = simpan.baca('rk_ubahan', {});
  const laporan = ambilLaporan();
  let nKosong = 0, nDipakai = 0;

  const baris = document.getElementById('baris');
  baris.replaceChildren();

  for (const r of RUANG) {
    const st = statusSekarang(index, r.id, HARI_DEMO, WAKTU_DEMO);
    const u = ubahan[r.id];
    let ket, warna, teksBadge;

    if (st.kosong) nKosong++;
    else nDipakai++;

    if (u) {
      ket = u.status === 'dipakai'
        ? `${u.ket || 'Kegiatan insidental'} \u00b7 ${format(u.mulai)}\u2013${format(u.selesai)}`
        : 'Dipastikan kosong oleh admin';
      warna = 'kuning';
      teksBadge = 'Diubah admin';
    } else if (st.kosong) {
      ket = 'Kosong s.d. ' + format(st.sampai);
      warna = 'hijau';
      teksBadge = 'Kosong';
    } else {
      ket = 'Dipakai s.d. ' + format(st.sampai);
      warna = 'merah';
      teksBadge = 'Dipakai';
    }

    const tombol = buatEl('button', 'btn btn-secondary btn-sm', 'Ubah');
    tombol.type = 'button';
    tombol.addEventListener('click', () => bukaUbah(r.id));

    const sel = buatEl('span');
    sel.append(buatEl('span', 'badge badge-' + warna, teksBadge));

    const row = buatEl('div', 'row');
    row.append(
      buatEl('strong', '', r.id),
      buatEl('span', '', r.kapasitas),
      sel,
      buatEl('span', 'small', ket),
      tombol
    );
    baris.append(row);
  }

  const daftar = document.getElementById('daftar-laporan');
  daftar.replaceChildren();

  for (const l of laporan) {
    const kiri = buatEl('div');
    kiri.append(buatEl('strong', '', l.ruang), buatEl('span', 'small', l.teks));

    const tinjau = buatEl('button', 'badge badge-kuning', 'Tinjau');
    tinjau.type = 'button';
    tinjau.addEventListener('click', () => bukaUbah(l.ruang));

    const item = buatEl('div', 'item-laporan');
    item.append(kiri, tinjau);
    daftar.append(item);
  }

  document.getElementById('laporan-kosong').hidden = laporan.length > 0;
  document.getElementById('n-kosong').textContent = nKosong;
  document.getElementById('n-dipakai').textContent = nDipakai;
  document.getElementById('n-laporan').textContent = laporan.length;
}

document.getElementById('btn-simpan').addEventListener('click', () => {
  const mulai = keMenit(document.getElementById('ubah-mulai').value || '00:00');
  const selesai = keMenit(document.getElementById('ubah-selesai').value || '00:00');

  if (selesai <= mulai) {
    document.getElementById('ubah-galat').hidden = false;
    return;
  }

  const ubahan = simpan.baca('rk_ubahan', {});
  ubahan[idEdit] = {
    status: statusEdit,
    mulai,
    selesai,
    ket: document.getElementById('ubah-ket').value.trim()
  };
  simpan.tulis('rk_ubahan', ubahan);
  simpan.tulis('rk_laporan', ambilLaporan().filter(l => l.ruang !== idEdit)); // laporan dianggap sudah ditinjau
  modal.close();
  gambar();
});

gambar();