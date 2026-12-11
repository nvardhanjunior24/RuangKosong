/* 1. Hash map: index[ruang][hari] = jadwal terurut berdasarkan jam mulai (dibuat sekali) */
function bangunIndeks() {
  const index = {};
  for (const j of JADWAL) {
    ((index[j.ruang] ??= {})[j.hari] ??= []).push({
      mulai: keMenit(j.mulai),
      selesai: keMenit(j.selesai),
      nama: j.matkul
    });
  }

  // blok tambahan dari admin (insidental), hanya berlaku di HARI_DEMO
  const ubahan = simpan.baca('rk_ubahan', {});
  for (const id in ubahan) {
    if (ubahan[id].status === 'dipakai') {
      ((index[id] ??= {})[HARI_DEMO] ??= []).push({
        mulai: ubahan[id].mulai,
        selesai: ubahan[id].selesai,
        nama: ubahan[id].ket || 'Kegiatan insidental',
        insidental: true
      });
    }
  }

  for (const r in index) {
    for (const h in index[r]) {
      index[r][h].sort((a, b) => a.mulai - b.mulai);
    }
  }
  return index;
}

/* 2. Binary search: indeks jadwal terakhir yang mulainya <= t. O(log k). Hasil -1 jika tidak ada */
function terakhirMulaiSebelum(daftar, t) {
  let kiri = 0, kanan = daftar.length - 1, hasil = -1;
  while (kiri <= kanan) {
    const tengah = (kiri + kanan) >> 1;
    if (daftar[tengah].mulai <= t) {
      hasil = tengah;
      kiri = tengah + 1;
    } else {
      kanan = tengah - 1;
    }
  }
  return hasil;
}

/* 3. Overlap: A bentrok dengan B jika mulaiA < selesaiB dan mulaiB < selesaiA.
   4. Gap scanning: jika kosong, 'sampai' = mulai jadwal berikutnya (atau jam tutup). */
function cekRuang(daftar, a, b) {
  const i = terakhirMulaiSebelum(daftar, a);
  if (i >= 0 && daftar[i].selesai > a) return { kosong: false, pemakai: daftar[i] };
  const berikut = daftar[i + 1];
  if (berikut && berikut.mulai < b) return { kosong: false, pemakai: berikut };
  return { kosong: true, sampai: berikut ? berikut.mulai : JAM_TUTUP };
}

/* Pencarian utama: filter dulu, lalu hash map + binary search per ruang */
function cariRuang(index, hari, jamMulai, durasi, filter = {}, urutkan = 'terlama') {
  const a = jamMulai * 60, b = a + durasi * 60;
  if (a < JAM_BUKA || b > JAM_TUTUP) return [];
  const hasil = [];
  for (const r of RUANG) {
    if (filter.kapasitasMin && r.kapasitas < filter.kapasitasMin) continue;
    if (filter.jenis && r.jenis !== filter.jenis) continue;
    if (filter.gedung && r.gedung !== filter.gedung) continue;
    const daftar = (index[r.id] && index[r.id][hari]) || [];
    const cek = cekRuang(daftar, a, b);
    if (cek.kosong) hasil.push({ ...r, sampai: cek.sampai });
  }
  if (urutkan === 'nama') {
    return hasil.sort((x, y) => x.id.localeCompare(y.id, 'id', { numeric: true }));
  }
  return hasil.sort((x, y) => y.sampai - x.sampai); // kosong terlama dulu
}

/* Status satu ruang pada satu menit tertentu (dipakai Dashboard) */
function statusSekarang(index, id, hari, menit) {
  const daftar = (index[id] && index[id][hari]) || [];
  const i = terakhirMulaiSebelum(daftar, menit);
  if (i >= 0 && daftar[i].selesai > menit) {
    return { kosong: false, sampai: daftar[i].selesai, blok: daftar[i] };
  }
  const berikut = daftar[i + 1];
  return { kosong: true, sampai: berikut ? berikut.mulai : JAM_TUTUP };
}

/* Potongan garis waktu 07.00-17.00 untuk halaman Detail */
function buatSegmen(daftar) {
  const segmen = [];
  let kursor = JAM_BUKA;
  for (const j of daftar) {
    if (j.mulai > kursor) {
      segmen.push({ mulai: kursor, selesai: j.mulai, pakai: false });
    }
    segmen.push({
      mulai: Math.max(j.mulai, kursor),
      selesai: j.selesai,
      pakai: true,
      nama: j.nama
    });
    kursor = Math.max(kursor, j.selesai);
  }
  if (kursor < JAM_TUTUP) {
    segmen.push({ mulai: kursor, selesai: JAM_TUTUP, pakai: false });
  }
  return segmen;
}

/* Pembanding (linear search) untuk bukti efisiensi di proposal */
function cariLinear(hari, jamMulai, durasi) {
  const a = jamMulai * 60, b = a + durasi * 60;
  return RUANG.filter(r => !JADWAL.some(j =>
    j.ruang === r.id &&
    j.hari === hari &&
    keMenit(j.mulai) < b &&
    a < keMenit(j.selesai)
  ));
}