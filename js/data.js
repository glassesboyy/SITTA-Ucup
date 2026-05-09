// Data Dummy Bahan Ajar SITTA UT
const dataBahanAjar = [
  {
    kodeLokasi: "B0001",
    kode: "MKDU4110",
    judul: "Bahasa Indonesia",
    programStudi: "Semua Program Studi",
    edisi: "01",
    stok: 1250,
    status: "Tersedia"
  },
  {
    kodeLokasi: "B0002",
    kode: "EKMA4111",
    judul: "Pengantar Bisnis",
    programStudi: "Manajemen",
    edisi: "01",
    stok: 840,
    status: "Tersedia"
  },
  {
    kodeLokasi: "B0003",
    kode: "ISIP4130",
    judul: "Pengantar Ilmu Hukum",
    edisi: "01",
    programStudi: "Ilmu Hukum",
    stok: 15,
    status: "Kritis"
  },
  {
    kodeLokasi: "B0004",
    kode: "PDGK4101",
    judul: "Keterampilan Berbahasa Indonesia SD",
    edisi: "01",
    programStudi: "PGSD",
    stok: 0,
    status: "Habis"
  },
  {
    kodeLokasi: "B0005",
    kode: "ADPU4130",
    judul: "Pengantar Ilmu Administrasi Negara",
    programStudi: "Ilmu Administrasi Negara",
    edisi: "01",
    stok: 420,
    status: "Tersedia"
  },
  {
    kodeLokasi: "B0006",
    kode: "PAUD4101",
    judul: "Metode Pengembangan Kognitif",
    programStudi: "PGPAUD",
    edisi: "01",
    stok: 112,
    status: "Tersedia"
  }
];

// Data untuk simulasi tracking DO
const dummyTrackingData = {
  "DO12345678": {
    mahasiswa: "Budi Santoso",
    nim: "041234567",
    ekspedisi: "JNE Express",
    resi: "JN8899223311",
    tanggalKirim: "12 Mei 2026",
    jenisPaket: "Reguler (Buku Cetak)",
    totalPembayaran: "Rp 150.000",
    status: "On Process",
    timeline: [
      { status: "Pesanan Dibuat", tanggal: "10 Mei 2026, 09:00", deskripsi: "Pesanan bahan ajar berhasil dibuat oleh mahasiswa.", state: "completed" },
      { status: "Pembayaran Dikonfirmasi", tanggal: "10 Mei 2026, 14:30", deskripsi: "Pembayaran telah divalidasi oleh sistem.", state: "completed" },
      { status: "Proses Gudang", tanggal: "11 Mei 2026, 10:15", deskripsi: "Bahan ajar sedang dipacking oleh tim gudang UT.", state: "completed" },
      { status: "Diserahkan ke Ekspedisi", tanggal: "12 Mei 2026, 16:00", deskripsi: "Paket telah diserahkan ke pihak kurir JNE.", state: "completed" },
      { status: "Dalam Perjalanan", tanggal: "-", deskripsi: "Paket sedang dalam perjalanan menuju alamat tujuan.", state: "pending" },
      { status: "Pesanan Selesai", tanggal: "-", deskripsi: "Paket telah diterima oleh mahasiswa.", state: "pending" }
    ]
  },
  "DO87654321": {
    mahasiswa: "Siti Aminah",
    nim: "049876543",
    ekspedisi: "Pos Indonesia",
    resi: "POS44556677",
    tanggalKirim: "05 Mei 2026",
    jenisPaket: "Kargo (Buku Cetak)",
    totalPembayaran: "Rp 210.000",
    status: "Delivered",
    timeline: [
      { status: "Pesanan Dibuat", tanggal: "01 Mei 2026, 10:00", deskripsi: "Pesanan bahan ajar berhasil dibuat.", state: "completed" },
      { status: "Pembayaran Dikonfirmasi", tanggal: "01 Mei 2026, 11:00", deskripsi: "Pembayaran divalidasi.", state: "completed" },
      { status: "Proses Gudang", tanggal: "02 Mei 2026, 09:00", deskripsi: "Packing selesai.", state: "completed" },
      { status: "Diserahkan ke Ekspedisi", tanggal: "03 Mei 2026, 14:00", deskripsi: "Diserahkan ke kurir Pos Indonesia.", state: "completed" },
      { status: "Dalam Perjalanan", tanggal: "04 Mei 2026, 08:00", deskripsi: "Paket tiba di hub kota tujuan.", state: "completed" },
      { status: "Pesanan Selesai", tanggal: "05 Mei 2026, 15:30", deskripsi: "Paket diterima oleh Siti Aminah.", state: "completed" }
    ]
  }
};
