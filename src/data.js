// Semua isi halaman ada di sini, kecuali teks hero dan sambutan (bagian.jsx).
// Foto berita dan majalah: simpan berkas di public/foto lalu tambahkan `foto: '/foto/nama-berkas.jpg'` pada itemnya.
// `contoh: true` = isi karangan, tampil dengan label "Contoh". Hapus tandanya setelah diganti data asli.
import { Award, BookOpen, CalendarDays, Medal, Mic, Palette, School, Trophy, Video } from 'lucide-react'

export const TAHUN_AJARAN = '2027/2028'

// Setelah waktu ini, info potongan biaya di halaman SPMB hilang sendiri
export const batasPotongan = '2026-12-31T23:59+08:00'

export const kontak = {
  alamat: 'Jl. Poros Tamanyeleng, Perumahan Tambora Land 3, Desa Tamanyeleng, Kec. Barombong, Kabupaten Gowa, Sulawesi Selatan',
  peta: 'https://www.google.com/maps/search/?api=1&query=-5.20180,119.41340',
  whatsapp: '+62 811-4441-1102', // dari bio Instagram @sit_alqalam_gowa, Desember 2026
  email: 'sit.alqalam.gowa@gmail.com',
  instagram: 'sit_alqalam_gowa',
  jam: 'Senin–Jumat, 08.00–15.00 WITA', // contoh
  formulir: 'https://bit.ly/SPMBAQG2728', // dari poster SPMB SMPIT
}

// Sumber: daftarsekolah.net (19 Des 2026) dan data-sekolah.zekolah.id, keduanya mengutip data Kemendikdasmen
export const identitas = [
  ['Nama resmi', 'SMPIT Al Qalam Gowa Boarding School'],
  ['NPSN', '70006275'],
  ['Status', 'Swasta'],
  ['Penyelenggara', 'Yayasan Pendidikan Akasyah'],
  ['Tanggal berdiri', '26 November 2020 (SK 1143/SK/DT/XI/2020)'],
  ['Izin operasional', '16 Desember 2020 (SK 800/1132/DISDIK/XII/2020)'],
  ['Akreditasi', 'A, 15 Oktober 2021 (SK 994/BAN-SM/SK/2021)'],
  ['Luas lahan', '3.608 m²'],
]

// Sumber: profil SDIT Al Qalam Gowa, 2020 (sditalqalamgowa.blogspot.com)
export const visi = 'Menjadi lembaga pendidikan yang menghasilkan generasi Qur’ani, intelek, dan berakhlak mulia.'
export const misi = [
  'Melaksanakan pendidikan nasional yang terintegrasi dengan nilai-nilai keislaman',
  'Membangun intensitas bersama Al-Qur’an melalui program-program pembelajaran',
  'Menanamkan budaya gemar membaca',
  'Menanamkan budaya kedisiplinan',
]

export const unit = [
  { nama: 'TK Islam Terpadu', ket: 'NPSN 70044607' },
  { nama: 'SD Islam Terpadu', ket: 'Full day school' },
  { nama: 'SMP Islam Terpadu', ket: 'Boarding school, NPSN 70006275' },
  { nama: 'SMA Islam Terpadu', ket: 'Boarding school, NPSN 70043073' },
]

// Sumber program dan ekskul: poster SPMB SMPIT 2027/2028, instagram.com/p/Df8Zt5gCLZJ/ (19 Nov 2026)
// Nama program dari poster; keterangannya contoh.
export const program = [
  ['Future Leader Project', 'Latihan memimpin lewat proyek nyata bersama tim.'],
  ['Bright Generation Program', 'Pendampingan minat, bakat, dan rencana belajar.'],
  ['Voice of to Lolo na tu Rungka', 'Panggung bagi santri untuk menyampaikan gagasan.'],
  ['Entrepreneurship', 'Belajar merancang, membuat, dan menjual produk.'],
  ['Inspiration Class', 'Berbincang langsung dengan tokoh dan praktisi.'],
  ['English Class Program', 'Pembiasaan bahasa Inggris dalam percakapan harian.'],
  ['Field Trip', 'Belajar di luar kelas, dari museum sampai instansi.'],
  ['Semangat Al-Maun', 'Aksi berbagi dan peduli untuk warga sekitar.'],
]
export const programBoarding = [
  ['Kelas Takhassus Al-Qur’an', 'Pendalaman bacaan dan hafalan secara intensif.'],
  ['Tahfizh dan Hadits', 'Setoran hafalan Al-Qur’an dan hadits pilihan.'],
  ['Madrasah Bahasa Arab', 'Kosakata, percakapan, dan dasar tata bahasa.'],
  ['Leadership Development Program', 'Pembinaan tanggung jawab di lingkungan asrama.'],
  ['The Nine Golden Habits', 'Sembilan kebiasaan baik yang dijaga setiap hari.'],
  ['Mukhayyam Al-Qur’an', 'Perkemahan khusus untuk menambah hafalan.'],
]
export const ekskul = ['Pencak Silat', 'Futsal Club', 'English Club', 'Math Club', 'Archery Club', 'Sains Club', 'Gerda Scout', 'Programming', 'Kreasi Pena Al Qalam']
// Sumber fasilitas dan jadwal: Utami dkk., Tadbir 13(1), 2025 (penelitian di unit SMAIT, Oktober 2024)
export const fasilitas = ['Laboratorium komputer', 'Laboratorium IPA', 'Perpustakaan', 'Ruang kelas ber-AC', 'Lapangan basket, futsal, voli, dan panahan', 'Kamar asrama ber-AC', 'Musholla', 'Gazebo belajar', 'Area bermain', 'Dapur umum, makan tiga kali sehari', 'Layanan antar jemput', 'Pemeriksaan kesehatan rutin bersama puskesmas']
export const jadwal = [
  ['08.00–16.00', 'Kegiatan belajar reguler'],
  ['Ba’da Ashar', 'Studi Al-Qur’an atau bahasa Arab di asrama'],
  ['20.00', 'Setoran hafalan Al-Qur’an ba’da Isya'],
]

// Sumber tunggal hierarki: navbar, menu HP, footer, breadcrumb, dan rute dibuat dari sini.
// Halaman baru: tambahkan di sini, lalu pasangkan path-nya dengan komponen di App.jsx.
export const menu = [
  { label: 'Beranda', path: '/' },
  { label: 'Profil', path: '/profil', sub: [
    { label: 'Tentang Sekolah', path: '/profil/tentang', deskripsi: 'Identitas, visi dan misi, serta unit pendidikan SIT Al Qalam Gowa.' },
    { label: 'Sambutan Kepala Sekolah', path: '/profil/sambutan', deskripsi: 'Pesan pimpinan untuk orang tua dan calon santri.' },
    { label: 'Struktur Organisasi', path: '/profil/struktur', deskripsi: 'Pimpinan sekolah dan pembagian tugasnya.' },
    { label: 'Program & Fasilitas', path: '/profil/program', deskripsi: 'Program unggulan, kegiatan, dan sarana belajar serta asrama.' },
    { label: 'Prestasi Santri & Sekolah', path: '/profil/prestasi', deskripsi: 'Capaian santri SIT Al Qalam Gowa dalam lomba akademik, olahraga, dakwah, bahasa, dan desain.' },
  ] },
  { label: 'Galeri', path: '/galeri', sub: [
    { label: 'Foto Kegiatan', path: '/galeri/foto', deskripsi: 'Dokumentasi kegiatan dari Instagram resmi SIT Al Qalam Gowa.' },
    { label: 'Video Profil & Liputan', path: '/galeri/video', deskripsi: 'Video kegiatan dan informasi sekolah dari Instagram resmi.' },
  ] },
  { label: 'Informasi', path: '/informasi', sub: [
    { label: 'Pendaftaran SPMB', path: '/informasi/spmb', deskripsi: `Alur, syarat, dan pertanyaan umum penerimaan murid baru ${TAHUN_AJARAN}.` },
    { label: 'Agenda Sekolah', path: '/informasi/agenda', deskripsi: 'Jadwal kegiatan sekolah dan asrama.' },
    { label: 'Pengumuman', path: '/informasi/pengumuman', deskripsi: 'Pemberitahuan resmi untuk santri dan wali santri.' },
    { label: 'Berita', path: '/informasi/berita', deskripsi: 'Kabar terbaru dari lingkungan sekolah.' },
  ] },
  { label: 'Literasi', path: '/literasi', sub: [
    { label: 'Tulisan Inspirasi', path: '/literasi/inspirasi', deskripsi: 'Refleksi dan cerita dari guru serta santri.' },
    { label: 'Majalah Al Qalam', path: '/literasi/majalah', deskripsi: 'Majalah digital sekolah.' },
  ] },
  { label: 'Kontak', path: '/kontak', deskripsi: 'Tanyakan apa saja tentang sekolah, asrama, dan pendaftaran.' },
]

export const statistik = [
  { ikon: CalendarDays, angka: '2020', teks: 'Tahun Berdiri' },
  { ikon: Award, angka: 'A', teks: 'Akreditasi BAN-S/M', emas: true },
  { ikon: School, angka: '4 Jenjang', teks: 'TK, SD, SMP, dan SMA' },
  { ikon: BookOpen, angka: '8', teks: 'Program Unggulan', emas: true },
]

export const kepalaSekolah = 'Usman Azis'
export const ketuaYayasan = 'Rohandi'

// Nama contoh
export const pimpinan = [
  { jabatan: 'Wakasek Kurikulum', nama: 'Ahmad Fauzan, S.Pd.', tugas: 'Pembelajaran dan evaluasi' },
  { jabatan: 'Wakasek Kesiswaan', nama: 'Nurul Hidayah, S.Pd.', tugas: 'Kedisiplinan, OSIS, dan ekskul' },
  { jabatan: 'Kepala Asrama', nama: 'Muhammad Ilham, Lc.', tugas: 'Tahfizh dan pembinaan asrama' },
  { jabatan: 'Kepala Tata Usaha', nama: 'Siti Rahmah, S.E.', tugas: 'Administrasi dan keuangan' },
]

// SMAIT: Utami dkk., Tadbir 13(1), 2025, hlm. 43-44. Nama santri sengaja tidak dicantumkan (anak di bawah umur).
export const prestasi = [
  // SMPIT: Instagram @smpit.alqalam.gowa, 17 dan 19 Desember 2026
  { ikon: Trophy, unit: 'SMPIT', kategori: 'Akademik', judul: 'Juara I Lomba Cerdas Cermat Islam', isi: 'Asy Syathiby Sport & Islamic Competition.' },
  { ikon: Medal, unit: 'SMPIT', kategori: 'Akademik', judul: 'Juara III Lomba Cerdas Cermat Islam', isi: 'Asy Syathiby Sport & Islamic Competition.' },
  { ikon: Award, unit: 'SMPIT', kategori: 'Akademik', judul: 'Medali Perak Olimpiade IPA', isi: 'Olimpiade Juara Nasional (OJN).' },
  { ikon: Medal, unit: 'SMPIT', kategori: 'Olahraga', judul: 'Juara III Lomba Futsal', isi: 'Tim Futsal SMPIT di Asy Syathiby Sport & Islamic Competition.' },
  { ikon: Trophy, unit: 'SMAIT', kategori: 'Dakwah & Bahasa', judul: 'Juara II Lomba Kultum SMA/MA', isi: 'Tingkat nasional.' },
  { ikon: Video, unit: 'SMAIT', kategori: 'Dakwah & Bahasa', judul: 'Juara I Lomba Video Dakwah', isi: 'Diraih santri SMAIT Al Qalam Gowa.' },
  { ikon: Mic, unit: 'SMAIT', kategori: 'Dakwah & Bahasa', judul: "Juara III Lomba Qiroatusyi'ir", isi: 'Lomba pembacaan syair Arab.' },
  { ikon: Palette, unit: 'SMAIT', kategori: 'Desain', judul: 'Juara I Lomba Desain Poster', isi: 'Tingkat SMA se-Sulawesi Selatan.' },
  { ikon: Medal, unit: 'SMAIT', kategori: 'Desain', judul: 'Juara III Lomba Desain Poster', isi: 'Tingkat SMA se-Sulawesi Selatan.' },
]

// Galeri memakai embed resmi Instagram. Untuk menambah, salin kode dari tautan postingan:
// instagram.com/p/KODE/ untuk foto, instagram.com/reel/KODE/ untuk video.
export const galeri = [
  { kode: 'DhNVD6inQJb', judul: 'Monitoring dan Evaluasi Unit SMP', tanggal: '21 Desember 2026' },
  { kode: 'DhK9EtSHcab', judul: 'Penerimaan Rapor dan Pengajian Komite', tanggal: '20 Desember 2026' },
  { kode: 'DhIA9rbhy0N', judul: 'Tim Futsal SMPIT Juara III', tanggal: '19 Desember 2026' },
  { kode: 'DgxKsi0HZHM', judul: 'Asesmen Sumatif Semester Ganjil', tanggal: '10 Desember 2026' },
  { kode: 'DgJORmqTLnC', judul: 'Hari Guru Nasional 2026', tanggal: '24 November 2026' },
  { kode: 'Df8Zt5gCLZJ', judul: 'SPMB SMPIT 2027/2028', tanggal: '19 November 2026' },
]

export const video = [
  { kode: 'DgwgUZAg8zm', judul: 'SPMB 2027/2028', tanggal: '9 Desember 2026' },
  { kode: 'Dfsi7lUzwa7', judul: 'Mengenal SMAIT Al Qalam Gowa', tanggal: '13 November 2026' },
  { kode: 'DfjBodLzCPv', judul: 'Public Speaking Class SMAIT', tanggal: '9 November 2026' },
  { kode: 'DROVjHmE6Wu', judul: 'Koh Dennis Lim di Al Qalam Gowa', tanggal: '18 November 2025' },
]

// Sumber: Instagram @smpit.alqalam.gowa dan @sit_alqalam_gowa, Desember 2026. Urutan tampil diatur otomatis.
// `berakhir` menentukan kapan label "Selesai" muncul; `waktu` dan `tempat` boleh dikosongkan.
export const agenda = [
  { contoh: true, berakhir: '2027-01-04T23:59+08:00', tanggal: '4', bulan: 'Jan 2027', judul: 'Hari Pertama Semester Genap', waktu: '07.30 WITA', tempat: 'Kampus Tamanyeleng' },
  { contoh: true, berakhir: '2027-01-16T12:00+08:00', tanggal: '16', bulan: 'Jan 2027', judul: 'Tes Pemetaan Calon Murid Baru', waktu: '08.00 - 12.00 WITA', tempat: 'Ruang kelas SMPIT' },
  { contoh: true, berakhir: '2027-01-30T11:30+08:00', tanggal: '30', bulan: 'Jan 2027', judul: 'Kelas Orang Tua: Mendampingi Remaja di Asrama', waktu: '09.00 - 11.30 WITA', tempat: 'Aula sekolah' },
  { contoh: true, berakhir: '2027-02-20T23:59+08:00', tanggal: '20', bulan: 'Feb 2027', judul: 'Pesantren Ramadan dan Khataman Al-Qur’an', waktu: '16.00 WITA - selesai', tempat: 'Musholla' },
  { berakhir: batasPotongan, tanggal: '31', bulan: 'Des 2026', judul: `Batas Akhir Potongan Biaya SPMB ${TAHUN_AJARAN}`, waktu: 'Untuk pendaftaran hingga akhir Desember 2026' },
  { berakhir: '2026-12-21T23:59+08:00', tanggal: '21', bulan: 'Des 2026', judul: 'Monitoring dan Evaluasi Program Kerja 2026', waktu: 'Mulai 08.00 WITA' },
  { berakhir: '2026-12-20T12:00+08:00', tanggal: '20', bulan: 'Des 2026', judul: 'Pengajian Bersama Komite FOR HEBAT & Penerimaan Rapor', waktu: 'Pengajian 09.00 - 10.00, rapor 10.00 - 12.00 WITA' },
  { berakhir: '2026-12-10T23:59+08:00', tanggal: '10', bulan: 'Des 2026', judul: 'Asesmen Sumatif Semester Ganjil 2026/2027 (Hari Ke-4)' },
]

// Sumber: tautan `sumber` di tiap item
export const pengumuman = [
  { jenis: 'Akademik', tanggal: '19 Des 2026', meta: 'Pengumuman, 19 Desember 2026', judul: 'Penerimaan Rapor dan Pengajian Bersama Komite FOR HEBAT', ringkas: 'Semester Ganjil 2026/2027, Ahad 20 Desember 2026.', isi: 'Pengajian Bersama Komite FOR HEBAT dan Penerimaan Rapor Semester Ganjil Tahun Pelajaran 2026/2027 dijadwalkan pada Ahad, 20 Desember 2026. Pengajian pukul 09.00 - 10.00 WITA, dilanjutkan penerimaan rapor pukul 10.00 - 12.00 WITA.', sumber: 'https://www.instagram.com/p/DhIAY3vh2Vh/' },
  { jenis: 'SPMB', tanggal: '9 Des 2026', meta: 'Pengumuman, 9 Desember 2026', judul: 'Potongan Biaya SPMB hingga Akhir Desember 2026', ringkas: 'Rp1.500.000 untuk SD, SMP, dan SMA; Rp1.000.000 untuk TK.', isi: `Pendaftar SPMB ${TAHUN_AJARAN} hingga akhir Desember 2026 mendapat potongan Rp1.500.000 untuk jenjang SD, SMP, dan SMA, serta Rp1.000.000 untuk TK. Syarat dan ketentuan berlaku. Informasi: 0811-4441-1102.`, sumber: 'https://www.instagram.com/p/DgwgUZAg8zm/' },
  { jenis: 'SPMB', tanggal: '19 Nov 2026', meta: 'Pengumuman, 19 November 2026', judul: `SPMB SMPIT Al Qalam Gowa ${TAHUN_AJARAN} Dibuka`, ringkas: 'Sistem Penerimaan Murid Baru, pendaftaran secara daring.', isi: `Pendaftaran murid baru SMPIT Al Qalam Gowa Boarding School Tahun Ajaran ${TAHUN_AJARAN} dilakukan melalui bit.ly/SPMBAQG2728. Informasi dan pendaftaran SMPIT: 0823-4775-2210.`, sumber: 'https://www.instagram.com/p/Df8Zt5gCLZJ/' },
]

// Foto: blog SDIT Al Qalam Gowa (2021) dan cuplikan video Instagram sekolah. `ketFoto` tampil saat berita dibuka.
export const berita = [
  { jenis: 'Pendidikan', tanggal: 'Feb 2025', meta: 'Pendidikan, Februari 2025', foto: '/foto/kelas-smait.jpg', ketFoto: 'Suasana kelas SMAIT Al Qalam Gowa', judul: 'Peneliti UNM Kaji Model Boarding School SMAIT Al Qalam Gowa', ringkas: 'Hasilnya terbit di Tadbir: Jurnal Manajemen Pendidikan Islam.', isi: 'Tim Universitas Negeri Makassar meneliti pengelolaan boarding school di SMAIT Al Qalam Gowa melalui wawancara dan observasi pada Oktober 2024. Penelitian itu mencatat delapan program unggulan yang memadukan pendidikan akademik dengan nilai-nilai Islam, didukung tenaga pendidik berkualifikasi minimal S1.', sumber: 'https://journal.iaingorontalo.ac.id/index.php/tjmpi/article/view/5719' },
  { jenis: 'Kegiatan', tanggal: '20 Sep 2023', meta: 'Kegiatan, 20 September 2023', foto: '/foto/kampus-udara.jpg', ketFoto: 'Kampus SIT Al Qalam Gowa dari udara, bukan foto kunjungan', judul: 'Siswa SMAIT Al Qalam Gowa Kunjungan Belajar ke BPS Sulawesi Selatan', ringkas: 'Siswa kelas X mengenal cara data dikumpulkan dan diolah.', isi: 'Siswa kelas X SMAIT Al Qalam Gowa Boarding School mengikuti field trip education di BPS Provinsi Sulawesi Selatan. Mereka belajar tentang peran BPS, pentingnya memperbarui data secara berkala, laju pertumbuhan penduduk, dan layanan publik BPS.', sumber: 'https://sulsel.bps.go.id/en/news/2023/09/20/67/field-trip-education-smait-al-qalam-gowa.html' },
  { jenis: 'Sosial', tanggal: '25 Feb 2023', meta: 'Sosial, 25 Februari 2023', foto: '/foto/gazebo.jpg', ketFoto: 'Gazebo di kampus, bukan foto acara', judul: 'Khitanan Massal dan Donor Darah di SIT Al Qalam Gowa', ringkas: 'Bakti sosial dalam rangka milad keempat yayasan.', isi: 'SIT Al Qalam Gowa menggelar khitanan massal yang diikuti sekitar 50 anak, serta donor darah yang diikuti 70 orang. Kegiatan di Desa Tamanyeleng ini merupakan bagian dari peringatan milad keempat yayasan.', sumber: 'https://makassar.tribunnews.com/2023/02/25/50-bocah-ikut-khitanan-massal-sekolah-islam-terpadu-al-qalam-gowa' },
  { jenis: 'Sosial', tanggal: '9 Nov 2021', meta: 'Sosial, 9 November 2021', foto: '/foto/sedekah-subuh.jpg', ketFoto: 'Penyaluran sedekah subuh', judul: 'Sedekah Subuh Murid SDIT Disalurkan ke Warga Sekitar', ringkas: 'Paket dibagikan kepada 10 keluarga di Tamanyeleng dan Taeng.', isi: 'Melalui program sedekah subuh, murid SDIT Al Qalam Gowa menyisihkan sedekah sebelum berangkat sekolah. Dana yang terkumpul pada September 2021, sekitar Rp1.600.000, disalurkan dalam bentuk paket kepada 10 keluarga di Desa Tamanyeleng dan Desa Taeng bersama komite sekolah.', sumber: 'https://sditalqalamgowa.blogspot.com/' },
  { jenis: 'Lomba', tanggal: '3 Jun 2021', meta: 'Lomba, 3 Juni 2021', foto: '/foto/islamic-competition.jpg', ketFoto: 'Pembukaan Al Qalam Gowa Islamic Competition 2021', judul: 'Al Qalam Gowa Islamic Competition Digelar Perdana', ringkas: 'Empat lomba untuk anak usia 4–7 dan 10–12 tahun.', isi: 'Sekolah menyelenggarakan Al Qalam Gowa Islamic Competition untuk pertama kali di gedung sekolah, Tambora Land 3. Ada empat lomba: tahfidz dan mewarnai untuk usia 4–7 tahun, serta tartil Surah Al-Qalam dan rangking 1 untuk usia 10–12 tahun.', sumber: 'https://sditalqalamgowa.blogspot.com/' },
]

export const inspirasi = [
  { contoh: true, penulis: 'Ustadzah Nurul', meta: 'Tulisan guru', judul: 'Menghidupkan Adab Sebelum Ilmu di Rumah dan Sekolah', ringkas: 'Kebiasaan kecil di asrama yang membentuk akhlak sepanjang hayat.', isi: 'Para ulama terdahulu mempelajari adab bertahun-tahun sebelum mendalami ilmu. Di asrama, pembiasaan adab dimulai dari hal-hal kecil: bangun pagi, menjaga kebersihan, menghormati guru, dan menyayangi sesama teman.' },
  { contoh: true, penulis: 'Santri kelas VIII', meta: 'Tulisan santri', judul: 'Membagi Waktu antara Hafalan dan Pelajaran', ringkas: 'Menjaga hafalan sambil tetap mengikuti pelajaran di kelas.', isi: 'Awalnya saya mengira menghafal Al-Qur’an akan berat jika digabung dengan pelajaran umum. Ternyata kuncinya adalah memakai waktu setelah Subuh dan murajaah sebentar setiap selesai shalat fardhu.' },
  { contoh: true, penulis: 'Ustadz Ilham', meta: 'Tulisan guru', judul: 'Pekan Pertama di Asrama, Apa yang Perlu Disiapkan?', ringkas: 'Catatan untuk orang tua yang baru pertama kali melepas anak.', isi: 'Rindu rumah pada pekan pertama itu wajar. Bantu anak dengan melatihnya mencuci baju, merapikan tempat tidur, dan mengatur uang saku sejak sebulan sebelum berangkat. Sepakati juga jadwal menelepon agar anak merasa tenang.' },
  { contoh: true, penulis: 'Santri kelas IX', meta: 'Tulisan santri', judul: 'Belajar Memimpin dari Piket Kamar', ringkas: 'Tanggung jawab besar ternyata dimulai dari sapu dan ember.', isi: 'Ketika ditunjuk menjadi ketua kamar, saya pikir tugasnya hanya mengingatkan teman. Lama-lama saya paham bahwa memimpin berarti mengerjakan lebih dulu, baru mengajak yang lain.' },
]

export const majalah = [
  { contoh: true, edisi: '12', judul: 'Generasi Qur’ani', meta: 'Desember 2026, 48 halaman', isi: 'Kisah santri menjaga hafalan, galeri karya tulis, dan rubrik orang tua tentang mendampingi remaja di era digital.' },
  { contoh: true, edisi: '11', judul: 'Jejak Prestasi', meta: 'September 2026, 44 halaman', isi: 'Liputan lomba, wawancara dengan kepala asrama, dan rekomendasi buku pilihan santri.' },
  { contoh: true, edisi: '10', judul: 'Rumah Kedua', meta: 'Juni 2026, 40 halaman', isi: 'Sehari bersama santri di asrama, dari Subuh sampai setoran hafalan malam.' },
  { contoh: true, edisi: '9', judul: 'Menanam Kebaikan', meta: 'Maret 2026, 44 halaman', isi: 'Cerita kegiatan sosial, kebun sekolah, dan resep dapur asrama.' },
]

// Alur, syarat, dan tanya jawab: contoh, kecuali tautan formulir dan potongan biaya (poster SPMB, 2026)
export const alurSpmb = [
  ['Isi formulir', 'Lengkapi data calon murid dan orang tua secara daring.'],
  ['Kirim berkas', 'Panitia memeriksa berkas dan menghubungi Anda lewat WhatsApp.'],
  ['Ikuti tes pemetaan', 'Membaca Al-Qur’an, tes dasar, dan wawancara bersama orang tua.'],
  ['Daftar ulang', 'Selesaikan administrasi, lalu terima jadwal masuk asrama.'],
]
export const syaratSpmb = ['Fotokopi akta kelahiran', 'Fotokopi kartu keluarga', 'Fotokopi KTP orang tua atau wali', 'Rapor kelas V dan VI', 'Pasfoto berwarna 3 × 4', 'Surat keterangan sehat']
export const tanyaJawab = [
  ['Apakah semua santri wajib tinggal di asrama?', 'Ya. SMPIT Al Qalam Gowa adalah sekolah berasrama, sehingga santri mengikuti kegiatan sekolah dan asrama secara penuh.'],
  ['Apakah anak harus sudah punya hafalan?', 'Tidak. Tes membaca Al-Qur’an dipakai untuk menentukan kelompok belajar yang sesuai, bukan untuk menggugurkan.'],
  ['Kapan orang tua boleh berkunjung?', 'Kunjungan dijadwalkan setiap dua pekan pada hari Ahad. Jadwal lengkap dibagikan setelah daftar ulang.'],
  ['Berapa biaya pendidikannya?', 'Rincian biaya terbaru dikirim oleh panitia SPMB lewat WhatsApp.'],
  ['Bolehkah melihat sekolah sebelum mendaftar?', 'Boleh. Kirim pesan lewat halaman Kontak dengan topik Jadwal Kunjungan Sekolah.'],
]

export const topik = [`Informasi SPMB TA. ${TAHUN_AJARAN}`, 'Program Tahfizh & Asrama', 'Jadwal Kunjungan Sekolah', 'Kerja Sama / Umum']
