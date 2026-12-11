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

const btnManual = document.getElementById('btn-manual');
if (btnManual) {
  btnManual.addEventListener('click', () => {
    location.href = 'manual.html';
  });
}

const btnSekarang = document.getElementById('btn-sekarang');
const sapaanEl = document.getElementById('sapaan');
const infoSistem = infoWaktuSistem();

sapaanEl.textContent = `Sekarang ${infoSistem.namaHariAsli}, ${format(infoSistem.menitAsli)}`;

if (!infoSistem.aktifAkademik) {
  btnSekarang.disabled = true;
  btnSekarang.setAttribute('aria-disabled', 'true');

  let alasan = 'di luar jam kegiatan akademik (07.00–18.00)';
  if (infoSistem.indeksHariKerja === null) {
    alasan = `hari ${infoSistem.namaHariAsli} (tidak ada kegiatan akademik)`;
  } else if (infoSistem.menitAsli >= JAM_TUTUP) {
    alasan = 'sudah melewati pukul 18.00 (tidak ada kegiatan akademik)';
  } else if (infoSistem.menitAsli < JAM_BUKA) {
    alasan = 'belum memasuki pukul 07.00 (kegiatan akademik belum dimulai)';
  }

  let peringatanEl = document.getElementById('peringatan-akademik');
  if (!peringatanEl) {
    peringatanEl = buatEl('p', 'small galat');
    peringatanEl.id = 'peringatan-akademik';
    peringatanEl.setAttribute('role', 'status');
    peringatanEl.style.marginTop = '4px';
    sapaanEl.insertAdjacentElement('afterend', peringatanEl);
  }
  peringatanEl.textContent = `Saat ini ${alasan}. Fitur "Kosong Sekarang" dinonaktifkan; gunakan pencarian manual di samping.`;
} else {
  btnSekarang.addEventListener('click', () => {
    const jamMulai = Math.min(Math.floor(infoSistem.menitAsli / 60), 17);
    keHasil(infoSistem.indeksHariKerja, jamMulai, 1);
  });
}