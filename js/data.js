/* Daftar Ruang: Gedung A (MI 4 - MI 7) dan Gedung B (sisanya termasuk Lab) */
const RUANG = [
  // Gedung A (Kapasitas 30)
  { id: 'MI 4', gedung: 'A', kapasitas: 30, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan' },
  { id: 'MI 5', gedung: 'A', kapasitas: 30, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan' },
  { id: 'MI 6', gedung: 'A', kapasitas: 30, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan' },
  { id: 'MI 7', gedung: 'A', kapasitas: 30, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan' },

  // Gedung B - Kelas MI lainnya & Ruang Lab (Kapasitas 40)
  { id: 'MI 1', gedung: 'B', kapasitas: 40, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'MI 2', gedung: 'B', kapasitas: 40, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'MI 3', gedung: 'B', kapasitas: 40, jenis: 'Kelas', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab Komputasi', gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab Jaringan',  gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab Multimedia', gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab E-Bisnis',  gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab RPL',       gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' },
  { id: 'Lab Sisop',     gedung: 'B', kapasitas: 40, jenis: 'Lab', fasilitas: 'AC, Proyektor, Colokan, Komputer' }
];

/* Kamus Singkatan Mata Kuliah & Dosen (memudahkan tampilan & pencarian lanjutan) */
const MAP_MATKUL = {
  AKP: 'Aplikasi Komputer Perkantoran',
  BDL: 'Basis Data Lanjut',
  BI: 'Bahasa Indonesia',
  BING1: 'Bahasa Inggris 1',
  BING2: 'Bahasa Inggris 2',
  DP: 'Dasar Pemrograman',
  EPBT: 'Etika Profesi Bidang TI',
  IKO: 'Ilmu Komunikasi Dan Organisasi',
  JK: 'Jaringan Komputer',
  KB: 'Kecerdasan Buatan',
  KKKdL: 'Keselamatan Kesehatan Kerja dan Lingkungan',
  KSDJK: 'Keamanan Sistem Dan Jaringan Komputer',
  MD: 'Matematika Diskrit',
  MP: 'Manajemen Proyek',
  PANC: 'Pancasila',
  PBO: 'Pemrograman Berbasis Objek',
  PLA: 'Proposal Laporan Akhir',
  PML: 'Pemrograman Mobile Lanjut',
  PPBO: 'Praktikum Pemrograman Berbasis Objek',
  PTT: 'Proyek Teknologi Terintegrasi',
  PWL: 'Pemrograman Web Lanjut',
  'S&P': 'Statistik Probabilitas',
  SI: 'Sistem Informasi',
  SMM: 'Sistem Manajemen Mutu',
  SP: 'Statistik Probabilitas'
};

/* Hari: 0 = Senin, 1 = Selasa, 2 = Rabu, 3 = Kamis, 4 = Jumat
   Format jam: "HH:MM" agar langsung terbaca keMenit() di engine.js */
const JADWAL = [
  // ================= KELAS 1A =================
  { ruang: 'Lab Sisop', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'DP', kelas: '1A' },
  { ruang: 'Lab Sisop', hari: 0, mulai: '12:50', selesai: '15:20', matkul: 'DP', kelas: '1A' },
  { ruang: 'Lab Sisop', hari: 0, mulai: '15:30', selesai: '17:10', matkul: 'DP', kelas: '1A' },
  { ruang: 'MI 3', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'IKO', kelas: '1A' },
  { ruang: 'Lab Sisop', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'AKP', kelas: '1A' },
  { ruang: 'Lab Sisop', hari: 1, mulai: '15:30', selesai: '18:00', matkul: 'AKP', kelas: '1A' },
  { ruang: 'MI 4', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'BING1', kelas: '1A' },
  { ruang: 'MI 1', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'MD', kelas: '1A' },
  { ruang: 'MI 5', hari: 3, mulai: '07:00', selesai: '08:40', matkul: 'BI', kelas: '1A' },
  { ruang: 'MI 2', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'KKKdL', kelas: '1A' },
  { ruang: 'MI 4', hari: 4, mulai: '09:40', selesai: '11:20', matkul: 'PANC', kelas: '1A' },

  // ================= KELAS 1B =================
  { ruang: 'MI 3', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'IKO', kelas: '1B' },
  { ruang: 'MI 7', hari: 0, mulai: '09:40', selesai: '11:20', matkul: 'PANC', kelas: '1B' },
  { ruang: 'Lab Sisop', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'AKP', kelas: '1B' },
  { ruang: 'Lab Sisop', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'AKP', kelas: '1B' },
  { ruang: 'MI 5', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'KKKdL', kelas: '1B' },
  { ruang: 'MI 4', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'BING1', kelas: '1B' },
  { ruang: 'MI 1', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'MD', kelas: '1B' },
  { ruang: 'MI 5', hari: 3, mulai: '08:40', selesai: '09:30', matkul: 'BI', kelas: '1B' },
  { ruang: 'MI 5', hari: 3, mulai: '09:40', selesai: '10:30', matkul: 'BI', kelas: '1B' },
  { ruang: 'Lab E-Bisnis', hari: 4, mulai: '07:00', selesai: '14:30', matkul: 'DP', kelas: '1B' },

  // ================= KELAS 1C =================
  { ruang: 'MI 1', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'KKKdL', kelas: '1C' },
  { ruang: 'MI 7', hari: 0, mulai: '11:20', selesai: '12:10', matkul: 'PANC', kelas: '1C' },
  { ruang: 'MI 7', hari: 0, mulai: '12:50', selesai: '13:40', matkul: 'PANC', kelas: '1C' },
  { ruang: 'MI 5', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'MD', kelas: '1C' },
  { ruang: 'Lab Sisop', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'DP', kelas: '1C' },
  { ruang: 'Lab Sisop', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'DP', kelas: '1C' },
  { ruang: 'Lab Sisop', hari: 2, mulai: '12:50', selesai: '14:30', matkul: 'DP', kelas: '1C' },
  { ruang: 'MI 4', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'BING1', kelas: '1C' },
  { ruang: 'MI 5', hari: 3, mulai: '10:30', selesai: '12:10', matkul: 'BI', kelas: '1C' },
  { ruang: 'Lab Komputasi', hari: 3, mulai: '12:50', selesai: '15:20', matkul: 'AKP', kelas: '1C' },
  { ruang: 'Lab Komputasi', hari: 3, mulai: '15:30', selesai: '18:00', matkul: 'AKP', kelas: '1C' },
  { ruang: 'MI 3', hari: 4, mulai: '09:40', selesai: '12:50', matkul: 'IKO', kelas: '1C' },

  // ================= KELAS 1D =================
  { ruang: 'MI 7', hari: 0, mulai: '13:40', selesai: '15:20', matkul: 'PANC', kelas: '1D' },
  { ruang: 'Lab Komputasi', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'AKP', kelas: '1D' },
  { ruang: 'Lab Komputasi', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'AKP', kelas: '1D' },
  { ruang: 'MI 3', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'IKO', kelas: '1D' },
  { ruang: 'MI 5', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'KKKdL', kelas: '1D' },
  { ruang: 'MI 4', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'BING1', kelas: '1D' },
  { ruang: 'Lab Sisop', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'DP', kelas: '1D' },
  { ruang: 'Lab Sisop', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'DP', kelas: '1D' },
  { ruang: 'Lab Sisop', hari: 3, mulai: '12:50', selesai: '14:30', matkul: 'DP', kelas: '1D' },
  { ruang: 'MI 5', hari: 4, mulai: '07:00', selesai: '08:40', matkul: 'BI', kelas: '1D' },
  { ruang: 'MI 6', hari: 4, mulai: '08:40', selesai: '09:30', matkul: 'MD', kelas: '1D' },
  { ruang: 'MI 6', hari: 4, mulai: '09:40', selesai: '11:20', matkul: 'MD', kelas: '1D' },

  // ================= KELAS 1E =================
  { ruang: 'Lab E-Bisnis', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'DP', kelas: '1E' },
  { ruang: 'Lab E-Bisnis', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'DP', kelas: '1E' },
  { ruang: 'Lab E-Bisnis', hari: 0, mulai: '12:50', selesai: '14:30', matkul: 'DP', kelas: '1E' },
  { ruang: 'MI 5', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'MD', kelas: '1E' },
  { ruang: 'MI 3', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'IKO', kelas: '1E' },
  { ruang: 'Lab Komputasi', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'AKP', kelas: '1E' },
  { ruang: 'Lab Komputasi', hari: 1, mulai: '15:30', selesai: '18:00', matkul: 'AKP', kelas: '1E' },
  { ruang: 'MI 2', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'KKKdL', kelas: '1E' },
  { ruang: 'MI 4', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'BING1', kelas: '1E' },
  { ruang: 'MI 5', hari: 4, mulai: '08:40', selesai: '09:30', matkul: 'BI', kelas: '1E' },
  { ruang: 'MI 5', hari: 4, mulai: '09:40', selesai: '10:30', matkul: 'BI', kelas: '1E' },
  { ruang: 'MI 4', hari: 4, mulai: '12:10', selesai: '13:40', matkul: 'PANC', kelas: '1E' },

  // ================= KELAS 2A =================
  { ruang: 'Lab Komputasi', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'BDL', kelas: '2A' },
  { ruang: 'Lab Komputasi', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'BDL', kelas: '2A' },
  { ruang: 'MI 5', hari: 0, mulai: '12:50', selesai: '15:20', matkul: 'S&P', kelas: '2A' },
  { ruang: 'Lab Jaringan', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'JK', kelas: '2A' },
  { ruang: 'Lab Jaringan', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'JK', kelas: '2A' },
  { ruang: 'Lab Jaringan', hari: 1, mulai: '12:50', selesai: '13:40', matkul: 'JK', kelas: '2A' },
  { ruang: 'MI 7', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'SMM', kelas: '2A' },
  { ruang: 'MI 6', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'BING2', kelas: '2A' },
  { ruang: 'Lab RPL', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'PWL', kelas: '2A' },
  { ruang: 'Lab RPL', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'PWL', kelas: '2A' },
  { ruang: 'Lab RPL', hari: 4, mulai: '07:00', selesai: '09:30', matkul: 'PBO', kelas: '2A' },
  { ruang: 'Lab RPL', hari: 4, mulai: '09:40', selesai: '14:30', matkul: 'PPBO', kelas: '2A' },

  // ================= KELAS 2B =================
  { ruang: 'MI 7', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'SMM', kelas: '2B' },
  { ruang: 'MI 5', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'S&P', kelas: '2B' },
  { ruang: 'Lab Komputasi', hari: 0, mulai: '12:50', selesai: '15:20', matkul: 'BDL', kelas: '2B' },
  { ruang: 'Lab Komputasi', hari: 0, mulai: '15:30', selesai: '18:00', matkul: 'BDL', kelas: '2B' },
  { ruang: 'MI 6', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'BING2', kelas: '2B' },
  { ruang: 'Lab E-Bisnis', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'JK', kelas: '2B' },
  { ruang: 'Lab E-Bisnis', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'JK', kelas: '2B' },
  { ruang: 'Lab E-Bisnis', hari: 2, mulai: '12:50', selesai: '13:40', matkul: 'JK', kelas: '2B' },
  { ruang: 'MI 1', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'PBO', kelas: '2B' },
  { ruang: 'Lab RPL', hari: 3, mulai: '12:50', selesai: '15:20', matkul: 'PPBO', kelas: '2B' },
  { ruang: 'Lab RPL', hari: 3, mulai: '15:30', selesai: '17:10', matkul: 'PPBO', kelas: '2B' },
  { ruang: 'Lab Sisop', hari: 4, mulai: '07:00', selesai: '12:50', matkul: 'PWL', kelas: '2B' },

  // ================= KELAS 2C =================
  { ruang: 'Lab Jaringan', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'JK', kelas: '2C' },
  { ruang: 'Lab Jaringan', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'JK', kelas: '2C' },
  { ruang: 'Lab Jaringan', hari: 0, mulai: '12:50', selesai: '13:40', matkul: 'JK', kelas: '2C' },
  { ruang: 'MI 6', hari: 0, mulai: '15:30', selesai: '18:00', matkul: 'BING2', kelas: '2C' },
  { ruang: 'MI 1', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'PBO', kelas: '2C' },
  { ruang: 'Lab RPL', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'PPBO', kelas: '2C' },
  { ruang: 'Lab RPL', hari: 1, mulai: '15:30', selesai: '17:10', matkul: 'PPBO', kelas: '2C' },
  { ruang: 'Lab Komputasi', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'BDL', kelas: '2C' },
  { ruang: 'Lab Komputasi', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'BDL', kelas: '2C' },
  { ruang: 'MI 5', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'SMM', kelas: '2C' },
  { ruang: 'MI 1', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'S&P', kelas: '2C' },
  { ruang: 'Lab Sisop', hari: 4, mulai: '12:50', selesai: '15:20', matkul: 'PWL', kelas: '2C' },
  { ruang: 'Lab Sisop', hari: 4, mulai: '15:30', selesai: '18:00', matkul: 'PWL', kelas: '2C' },

  // ================= KELAS 2D =================
  { ruang: 'Lab RPL', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'PBO', kelas: '2D' },
  { ruang: 'Lab RPL', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'PPBO', kelas: '2D' },
  { ruang: 'Lab RPL', hari: 0, mulai: '12:50', selesai: '14:30', matkul: 'PPBO', kelas: '2D' },
  { ruang: 'Lab RPL', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'PWL', kelas: '2D' },
  { ruang: 'Lab RPL', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'PWL', kelas: '2D' },
  { ruang: 'MI 6', hari: 1, mulai: '15:30', selesai: '18:00', matkul: 'BING2', kelas: '2D' },
  { ruang: 'MI 1', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'S&P', kelas: '2D' },
  { ruang: 'Lab Komputasi', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'BDL', kelas: '2D' },
  { ruang: 'Lab Komputasi', hari: 2, mulai: '15:30', selesai: '18:00', matkul: 'BDL', kelas: '2D' },
  { ruang: 'Lab E-Bisnis', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'JK', kelas: '2D' },
  { ruang: 'Lab E-Bisnis', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'JK', kelas: '2D' },
  { ruang: 'Lab E-Bisnis', hari: 3, mulai: '12:50', selesai: '13:40', matkul: 'JK', kelas: '2D' },
  { ruang: 'MI 1', hari: 4, mulai: '07:00', selesai: '09:30', matkul: 'SMM', kelas: '2D' },

  // ================= KELAS 2E =================
  { ruang: 'MI 6', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'SMM', kelas: '2E' },
  { ruang: 'Lab E-Bisnis', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'PWL', kelas: '2E' },
  { ruang: 'Lab E-Bisnis', hari: 1, mulai: '15:30', selesai: '18:00', matkul: 'PWL', kelas: '2E' },
  { ruang: 'Lab RPL', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'PBO', kelas: '2E' },
  { ruang: 'Lab RPL', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'PPBO', kelas: '2E' },
  { ruang: 'Lab RPL', hari: 2, mulai: '12:50', selesai: '14:30', matkul: 'PPBO', kelas: '2E' },
  { ruang: 'MI 6', hari: 2, mulai: '15:30', selesai: '18:00', matkul: 'BING2', kelas: '2E' },
  { ruang: 'Lab Komputasi', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'BDL', kelas: '2E' },
  { ruang: 'Lab Komputasi', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'BDL', kelas: '2E' },
  { ruang: 'MI 1', hari: 3, mulai: '12:50', selesai: '15:20', matkul: 'S&P', kelas: '2E' },
  { ruang: 'Lab Jaringan', hari: 4, mulai: '07:00', selesai: '13:40', matkul: 'JK', kelas: '2E' },

  // ================= KELAS 3A =================
  { ruang: 'MI 2', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'KB', kelas: '3A' },
  { ruang: 'MI 2', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'KB', kelas: '3A' },
  { ruang: 'Lab E-Bisnis', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'KSDJK', kelas: '3A' },
  { ruang: 'Lab E-Bisnis', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'KSDJK', kelas: '3A' },
  { ruang: 'MI 3', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'MP', kelas: '3A' },
  { ruang: 'MI 6', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'PLA', kelas: '3A' },
  { ruang: 'MI 7', hari: 2, mulai: '14:30', selesai: '15:20', matkul: 'SI', kelas: '3A' },
  { ruang: 'MI 7', hari: 2, mulai: '15:30', selesai: '17:10', matkul: 'SI', kelas: '3A' },
  { ruang: 'MI 7', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'PTT', kelas: '3A' },
  { ruang: 'MI 7', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'PTT', kelas: '3A' },
  { ruang: 'MI 7', hari: 3, mulai: '12:50', selesai: '14:30', matkul: 'PTT', kelas: '3A' },
  { ruang: 'MI 7', hari: 3, mulai: '15:30', selesai: '18:00', matkul: 'EPBT', kelas: '3A' },
  { ruang: 'Lab Multimedia', hari: 4, mulai: '07:00', selesai: '14:30', matkul: 'PML', kelas: '3A' },

  // ================= KELAS 3B =================
  { ruang: 'MI 3', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'MP', kelas: '3B' },
  { ruang: 'MI 4', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'KB', kelas: '3B' },
  { ruang: 'MI 4', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'KB', kelas: '3B' },
  { ruang: 'MI 4', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'PLA', kelas: '3B' },
  { ruang: 'Lab Jaringan', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'KSDJK', kelas: '3B' },
  { ruang: 'Lab Jaringan', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'KSDJK', kelas: '3B' },
  { ruang: 'MI 3', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'SI', kelas: '3B' },
  { ruang: 'Lab Multimedia', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'PML', kelas: '3B' },
  { ruang: 'Lab Multimedia', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'PML', kelas: '3B' },
  { ruang: 'Lab Multimedia', hari: 3, mulai: '12:50', selesai: '14:30', matkul: 'PML', kelas: '3B' },
  { ruang: 'MI 2', hari: 4, mulai: '07:00', selesai: '14:30', matkul: 'PTT', kelas: '3B' },
  { ruang: 'MI 6', hari: 4, mulai: '15:30', selesai: '18:00', matkul: 'EPBT', kelas: '3B' },

  // ================= KELAS 3C =================
  { ruang: 'MI 6', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'PTT', kelas: '3C' },
  { ruang: 'MI 6', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'PTT', kelas: '3C' },
  { ruang: 'MI 6', hari: 0, mulai: '12:50', selesai: '14:30', matkul: 'PTT', kelas: '3C' },
  { ruang: 'Lab Multimedia', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'PML', kelas: '3C' },
  { ruang: 'Lab Multimedia', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'PML', kelas: '3C' },
  { ruang: 'Lab Multimedia', hari: 1, mulai: '12:50', selesai: '14:30', matkul: 'PML', kelas: '3C' },
  { ruang: 'MI 4', hari: 1, mulai: '15:30', selesai: '18:00', matkul: 'EPBT', kelas: '3C' },
  { ruang: 'MI 6', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'PLA', kelas: '3C' },
  { ruang: 'Lab Jaringan', hari: 2, mulai: '12:50', selesai: '15:20', matkul: 'KSDJK', kelas: '3C' },
  { ruang: 'Lab Jaringan', hari: 2, mulai: '15:30', selesai: '18:00', matkul: 'KSDJK', kelas: '3C' },
  { ruang: 'MI 6', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'KB', kelas: '3C' },
  { ruang: 'MI 6', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'KB', kelas: '3C' },
  { ruang: 'MI 5', hari: 3, mulai: '15:30', selesai: '18:00', matkul: 'SI', kelas: '3C' },
  { ruang: 'MI 3', hari: 4, mulai: '07:00', selesai: '09:30', matkul: 'MP', kelas: '3C' },

  // ================= KELAS 3D =================
  { ruang: 'Lab Multimedia', hari: 0, mulai: '07:00', selesai: '09:30', matkul: 'PML', kelas: '3D' },
  { ruang: 'Lab Multimedia', hari: 0, mulai: '09:40', selesai: '12:10', matkul: 'PML', kelas: '3D' },
  { ruang: 'Lab Multimedia', hari: 0, mulai: '12:50', selesai: '14:30', matkul: 'PML', kelas: '3D' },
  { ruang: 'MI 2', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'KB', kelas: '3D' },
  { ruang: 'MI 2', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'KB', kelas: '3D' },
  { ruang: 'MI 2', hari: 1, mulai: '12:50', selesai: '15:20', matkul: 'PLA', kelas: '3D' },
  { ruang: 'MI 2', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'PTT', kelas: '3D' },
  { ruang: 'MI 2', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'PTT', kelas: '3D' },
  { ruang: 'MI 2', hari: 2, mulai: '12:50', selesai: '14:30', matkul: 'PTT', kelas: '3D' },
  { ruang: 'MI 5', hari: 2, mulai: '15:30', selesai: '18:00', matkul: 'SI', kelas: '3D' },
  { ruang: 'Lab Jaringan', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'KSDJK', kelas: '3D' },
  { ruang: 'Lab Jaringan', hari: 3, mulai: '09:40', selesai: '12:10', matkul: 'KSDJK', kelas: '3D' },
  { ruang: 'MI 3', hari: 3, mulai: '12:50', selesai: '15:20', matkul: 'MP', kelas: '3D' },
  { ruang: 'MI 6', hari: 3, mulai: '15:30', selesai: '18:00', matkul: 'EPBT', kelas: '3D' },

  // ================= KELAS 3E =================
  { ruang: 'MI 7', hari: 1, mulai: '07:00', selesai: '09:30', matkul: 'PTT', kelas: '3E' },
  { ruang: 'MI 7', hari: 1, mulai: '09:40', selesai: '12:10', matkul: 'PTT', kelas: '3E' },
  { ruang: 'MI 7', hari: 1, mulai: '12:50', selesai: '14:30', matkul: 'PTT', kelas: '3E' },
  { ruang: 'MI 5', hari: 1, mulai: '14:30', selesai: '15:20', matkul: 'PLA', kelas: '3E' },
  { ruang: 'MI 5', hari: 1, mulai: '15:30', selesai: '17:10', matkul: 'PLA', kelas: '3E' },
  { ruang: 'Lab Multimedia', hari: 2, mulai: '07:00', selesai: '09:30', matkul: 'PML', kelas: '3E' },
  { ruang: 'Lab Multimedia', hari: 2, mulai: '09:40', selesai: '12:10', matkul: 'PML', kelas: '3E' },
  { ruang: 'Lab Multimedia', hari: 2, mulai: '12:50', selesai: '14:30', matkul: 'PML', kelas: '3E' },
  { ruang: 'MI 3', hari: 3, mulai: '07:00', selesai: '09:30', matkul: 'MP', kelas: '3E' },
  { ruang: 'Lab Jaringan', hari: 3, mulai: '12:50', selesai: '15:20', matkul: 'KSDJK', kelas: '3E' },
  { ruang: 'Lab Jaringan', hari: 3, mulai: '15:30', selesai: '18:00', matkul: 'KSDJK', kelas: '3E' },
  { ruang: 'MI 7', hari: 4, mulai: '07:00', selesai: '12:50', matkul: 'KB', kelas: '3E' },
  { ruang: 'MI 6', hari: 4, mulai: '12:50', selesai: '15:20', matkul: 'EPBT', kelas: '3E' },
  { ruang: 'MI 5', hari: 4, mulai: '15:30', selesai: '18:00', matkul: 'SI', kelas: '3E' }
];

/* Daftar akun Mahasiswa yang terdaftar (untuk validasi login.html) */
const MAHASISWA = [
  { nim: '23051204001', nama: 'Budi Santoso', prodi: 'Teknik Informatika' },
  { nim: '23051204002', nama: 'Siti Aminah', prodi: 'Sistem Informasi' },
  { nim: '23051204003', nama: 'Andi Pratama', prodi: 'Teknik Informatika' },
  { nim: '23051204004', nama: 'Dewi Lestari', prodi: 'Pendidikan Teknologi Informasi' },
  { nim: '23051204005', nama: 'Rizky Ramadhan', prodi: 'Sistem Informasi' },
  { nim: "263107030073", nama: "Rifkil Maulana Ardana", prodi: "Manajemen Informatika"}
];

/* Daftar akun Admin yang terdaftar (untuk validasi admin-login.html) */
const ADMIN = [
  { username: 'admin', password: '123', nama: 'Admin Akademik', jabatan: 'Staf Tata Usaha' },
  { username: 'sarpras', password: '123', nama: 'Operator Sarpras', jabatan: 'Koordinator Gedung' }
];