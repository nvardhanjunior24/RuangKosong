/* Jika sudah login sebagai admin, langsung arahkan ke dashboard.html */
const sesiAdmin = simpan.baca('rk_admin', null);
if (sesiAdmin && sesiAdmin.login) {
  location.href = 'dashboard.html';
}

document.getElementById('form-admin-login').addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('admin-username').value.trim();
  const password = document.getElementById('admin-password').value;
  const elGalat = document.getElementById('admin-galat');

  // Cocokkan dengan daftar ADMIN di data.js
  const adminValid = ADMIN.find(
    a => a.username === username && a.password === password
  );

  if (adminValid) {
    elGalat.hidden = true;
    simpan.tulis('rk_admin', {
      login: true,
      username: adminValid.username,
      nama: adminValid.nama,
      jabatan: adminValid.jabatan,
      waktuMasuk: Date.now()
    });
    location.href = 'dashboard.html';
  } else {
    elGalat.hidden = false;
  }
});