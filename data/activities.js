/* Data diambil dari Daily report internship.xlsx. Periksa kembali ejaan sebelum dikumpulkan. */
const activities = [
  {
    "date": "2026-10-01",
    "day": "Kamis",
    "student": "Debby",
    "activity": "Breafing  dan pengarahan dari HRD",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Kegiatan sesuai uraian pekerjaan telah dilaksanakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-01",
    "day": "Kamis",
    "student": "Zianka",
    "activity": "Pengarahan HRD dan tour guide  mengenal perusahaan dan merapikan file item",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-02",
    "day": "Jumat",
    "student": "Debby",
    "activity": "Mempelajari tentang ROF dan melatih  sl menegtik",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Kegiatan sesuai uraian pekerjaan telah dilaksanakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-02",
    "day": "Jumat",
    "student": "Zianka",
    "activity": "Merapihkan outner di ruang Marketing",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-05",
    "day": "Senin",
    "student": "Debby",
    "activity": "Scan berkas , input dokumen excel",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-05",
    "day": "Senin",
    "student": "Zianka",
    "activity": "Menginput daily report dan merapikan  update ROF excel",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-06",
    "day": "Selasa",
    "student": "Debby",
    "activity": "Ngescan berkas input dokument - excel",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-06",
    "day": "Selasa",
    "student": "Zianka",
    "activity": "Scan berita acara dan list kontainer box",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-07",
    "day": "Rabu",
    "student": "Debby",
    "activity": "List ROF 2023 , membantu scan dokument  pelengkap ROF meng ordner dokument",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-07",
    "day": "Rabu",
    "student": "Zianka",
    "activity": "Melanjutkan daily report",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Pembaruan atau pencatatan data dikerjakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-08",
    "day": "Kamis",
    "student": "Debby",
    "activity": "Membuat ROF 212 PT Guang dong ,  membantu sales memasuki dokuent ke box",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-08",
    "day": "Kamis",
    "student": "Zianka",
    "activity": "Mendata list kontainer per divisi",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-09",
    "day": "Jumat",
    "student": "Debby",
    "activity": "Membat ROF ke manufaterang , mengscan  bukti pembayaran meng list ordner",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-09",
    "day": "Jumat",
    "student": "Zianka",
    "activity": "Merapikan document HRD",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-12",
    "day": "Senin",
    "student": "Debby",
    "activity": "Membantu scan an fotocopy  dokument  ROF , membantu sales merapikan dokument",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-12",
    "day": "Senin",
    "student": "Zianka",
    "activity": "Membantu merapikan document HRD",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-13",
    "day": "Selasa",
    "student": "Debby",
    "activity": "Membantu list ordner 2026 mengscan dan fotocopy berkas dan bukti pembayaran",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-13",
    "day": "Selasa",
    "student": "Zianka",
    "activity": "Melanjutkan list kontainer",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-14",
    "day": "Rabu",
    "student": "Debby",
    "activity": "Membantu list ordner 2026 bulan jan - mart memasukan dokumen invoice ke ordner",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-14",
    "day": "Rabu",
    "student": "Zianka",
    "activity": "Scan invoice dan menyusun document",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-15",
    "day": "Kamis",
    "student": "Debby",
    "activity": "Membantu accounting scan berkas,lem  bukti pembayaran , melanjutkan list  ordner jan - mar",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-15",
    "day": "Kamis",
    "student": "Zianka",
    "activity": "Merapikan  ATK HRD",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-16",
    "day": "Jumat",
    "student": "Debby",
    "activity": "Menglist dan mengscan invoice ROF 2026",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-16",
    "day": "Jumat",
    "student": "Zianka",
    "activity": "Mendata list kontainer yg akan di pindahkan  ke PGSA",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-19",
    "day": "Senin",
    "student": "Debby",
    "activity": "Menglist  ROF 2026 dan mengscan invoice  bulan apr - jun , membantu accounting  memasukan berkas ke ordner",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-19",
    "day": "Senin",
    "student": "Zianka",
    "activity": "Merevisi list kontainer box , meeting   untuk rencana pindahan",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-20",
    "day": "Selasa",
    "student": "Debby",
    "activity": "Membuat ROF 0279 payment to cu  anugerah , mengelem invoic",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Kegiatan sesuai uraian pekerjaan telah dilaksanakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-20",
    "day": "Selasa",
    "student": "Zianka",
    "activity": "Email hasil revisi dan pendataan ulang",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-21",
    "day": "Rabu",
    "student": "Debby",
    "activity": "Membuat ROF 0220 payment to cu anugerah  mengelem invoice",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Kegiatan sesuai uraian pekerjaan telah dilaksanakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-21",
    "day": "Rabu",
    "student": "Zianka",
    "activity": "Scan invoice dan membantu proposal merapikan dokumet",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-22",
    "day": "Kamis",
    "student": "Debby",
    "activity": "Membuat ROF 0221 , membantu accounting memasukan berkas ke ordner",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-22",
    "day": "Kamis",
    "student": "Zianka",
    "activity": "Membuat pembatas document dan  memastikan pengiriman box ke pgsa",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-23",
    "day": "Jumat",
    "student": "Debby",
    "activity": "Membantu accounting mengelem invoice list ordner",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Data atau daftar dokumen/kontainer diperbarui.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-23",
    "day": "Jumat",
    "student": "Zianka",
    "activity": "Melanjutkan pembatas documen dan  merapikan document",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-26",
    "day": "Senin",
    "student": "Debby",
    "activity": "Membuat ROF payment 10 PT Wajia polotindo  sejahtera , membantu accaunting",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Kegiatan sesuai uraian pekerjaan telah dilaksanakan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-26",
    "day": "Senin",
    "student": "Zianka",
    "activity": "Menyusun document ,scan dan fotocopy",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-27",
    "day": "Selasa",
    "student": "Debby",
    "activity": "Membatu scan berkas ROF , melajutkan list  ordner dan scan invoice .",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-27",
    "day": "Selasa",
    "student": "Zianka",
    "activity": "Melanjutkan pembatas dokument dan  menyusun dokument , memastikan  pindahan barang\" ke pgsa",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-28",
    "day": "Rabu",
    "student": "Debby",
    "activity": "Membantu mengelem invoice membantu scan  po ( purchase order )",
    "description": "Kegiatan magang Debby berdasarkan catatan daily report.",
    "result": "Berkas hasil scan/fotokopi tersedia untuk proses pengarsipan.",
    "division": "Administrasi / sesuai penugasan"
  },
  {
    "date": "2026-10-28",
    "day": "Rabu",
    "student": "Zianka",
    "activity": "Merapikan document dan memasukan   ke outdner baru",
    "description": "Kegiatan magang Zianka berdasarkan catatan daily report.",
    "result": "Dokumen/barang tertata sesuai pekerjaan yang dilakukan.",
    "division": "Administrasi / sesuai penugasan"
  }
];
