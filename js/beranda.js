const state = { hari: HARI_DEMO, jam: 13, durasi: 2 };

const pilihan = {
  hari: HARI_PENDEK.map((t, i) => ({ nilai: i, teks: t })),
  jam: Array.from({ length: 10 }, (_, i) => ({
    nilai: 7 + i,
    teks: String(7 + i).padStart(2, '0') + '.00'
  })),
  durasi: [1, 2, 3].map(n => ({ nilai: n, teks: n + ' jam' }))
};

function gambarGrup(kunci) {
  const grup = document.getElementById('grup-' + kunci);
  grup.replaceChildren();
  for (const p of pilihan[kunci]) {
    const aktif = state[kunci] === p.nilai;
    const tombol = buatEl('button', 'chip' + (aktif ? ' is-active' : ''), p.teks);
    tombol.type = 'button';
    tombol.setAttribute('aria-pressed', aktif);
    tombol.addEventListener('click', () => {
      state[kunci] = p.nilai;
      gambarGrup(kunci);
    });
    grup.append(tombol);
  }
}

['hari', 'jam', 'durasi'].forEach(gambarGrup);

function keHasil(hari, jam, durasi) {
  location.href = `hasil.html?hari=${hari}&jam=${jam}&durasi=${durasi}`;
}

document.getElementById('form-cari').addEventListener('submit', (e) => {
  e.preventDefault();
  keHasil(state.hari, state.jam, state.durasi);
});

document.getElementById('btn-sekarang').addEventListener('click', () => {
  const w = waktuSekarang();
  const jamMulai = Math.floor(w.menit / 60);
  keHasil(w.hari, jamMulai, 1);
});

document.getElementById('btn-manual').addEventListener('click', () => {
  const form = document.getElementById('form-cari');
  form.scrollIntoView({ behavior: 'smooth' });
  form.querySelector('.chip').focus();
});

const w = waktuSekarang();
document.getElementById('sapaan').textContent = `Sekarang ${NAMA_HARI[w.hari]}, ${format(w.menit)}`;