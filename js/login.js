/* Cek jika sudah login sebelumnya, pre-fill form jika mahasiswa */
const sesiSaatIni = ambilSesi();
if (sesiSaatIni && sesiSaatIni.peran === 'mahasiswa') {
  document.getElementById('input-nama').value = sesiSaatIni.nama;
  document.getElementById('input-nim').value = sesiSaatIni.nim;
}

function arahkanSetelahMasuk() {
  const tujuan = param('kembali', 'index.html');
  location.href = tujuan;
}

/* Login Mahasiswa dengan mencocokkan ke data MAHASISWA di data.js */
document.getElementById('form-login').addEventListener('submit', (e) => {
  e.preventDefault();
  const namaInput = document.getElementById('input-nama').value.trim();
  const nimInput = document.getElementById('input-nim').value.trim();
  const elGalat = document.getElementById('login-galat');

  if (!namaInput || !nimInput) {
    elGalat.textContent = 'Nama lengkap dan NIM wajib diisi.';
    elGalat.hidden = false;
    return;
  }

  // Cari mahasiswa berdasarkan NIM dan kecocokan nama (case-insensitive)
  const mhsValid = MAHASISWA.find(
    m => m.nim === nimInput && m.nama.toLowerCase() === namaInput.toLowerCase()
  );

  if (!mhsValid) {
    elGalat.textContent = 'Nama Lengkap atau NIM tidak terdaftar di sistem.';
    elGalat.hidden = false;
    return;
  }

  elGalat.hidden = true;
  simpan.tulis('rk_user', {
    peran: 'mahasiswa',
    nama: mhsValid.nama, // Gunakan penulisan nama resmi dari data.js
    nim: mhsValid.nim,
    prodi: mhsValid.prodi
  });
  arahkanSetelahMasuk();
});

/* Masuk sebagai Tamu */
document.getElementById('btn-tamu').addEventListener('click', () => {
  simpan.tulis('rk_user', {
    peran: 'tamu',
    nama: 'Tamu',
    nim: null
  });
  arahkanSetelahMasuk();
});