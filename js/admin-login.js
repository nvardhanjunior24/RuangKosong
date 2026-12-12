document.getElementById('form-admin-login').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('input-admin-user').value.trim();
  const password = document.getElementById('input-admin-pass').value;
  const elGalat = document.getElementById('admin-login-galat');

  if (!username || !password) {
    elGalat.textContent = 'Username dan password wajib diisi.';
    elGalat.hidden = false;
    return;
  }

  const daftarAdmin = typeof ADMIN !== 'undefined' ? ADMIN : [];
  const adminValid = daftarAdmin.find(
    a => a.username.toLowerCase() === username.toLowerCase() && a.password === password
  );

  if (!adminValid) {
    elGalat.textContent = 'Username atau password admin salah.';
    elGalat.hidden = false;
    return;
  }

  elGalat.hidden = true;
  simpan.tulis('rk_admin', {
    login: true,
    username: adminValid.username,
    nama: adminValid.nama,
    jabatan: adminValid.jabatan
  });
  simpan.tulis('rk_user', {
    peran: 'admin',
    nama: adminValid.nama || 'Admin',
    nim: null
  });
  location.replace('dashboard.html');
});

document.getElementById('btn-kembali-tamu').addEventListener('click', () => {
  try {
    localStorage.removeItem('rk_admin');
  } catch {
    /* abaikan */
  }
  simpan.tulis('rk_user', { peran: 'tamu', nama: 'Tamu', nim: null });
  location.href = 'index.html';
});