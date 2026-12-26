import { useEffect, useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { ArrowRight, ArrowUpRight, Award, Check, ChevronDown, Compass, PhoneCall, X } from 'lucide-react'
import * as d from './data.js'
import { pisahAgenda } from './agenda.js'
import { tautanWa } from './wa.js'

export const wadah = 'w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'
const dasarTombol = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-colors'
export const tombol = {
  utama: `${dasarTombol} bg-brandGold text-navy hover:bg-brandGoldHover`,
  kedua: `${dasarTombol} border border-slate-300 text-navy hover:border-navy`,
}
const judulSub = 'text-2xl font-bold tracking-tight text-navy'
const judulBagian = 'text-3xl lg:text-4xl font-bold tracking-tight text-navy'

function Contoh() {
  return <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 font-sans text-[11px] font-medium tracking-normal text-slate-600 align-middle">Contoh</span>
}

function Sumber({ children }) {
  return <p className="mt-14 max-w-3xl text-xs leading-relaxed text-slate-500">Sumber: {children}</p>
}

const BUSUR = 'M0 100V48C0 24 20 14 35 0C50 14 70 24 70 48V100Z'

// Sampul pengganti selama belum ada foto; isi `foto` di data.js untuk menggantinya
function Sampul({ foto, teks, className }) {
  if (foto) return <img src={foto} alt="" loading="lazy" className={`object-cover ${className}`} />
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-navy ${className}`}>
      <svg viewBox="0 0 70 100" className="absolute left-1/2 top-[14%] h-full -translate-x-1/2"><path d={BUSUR} fill="#0077d4" fillOpacity=".55" /></svg>
      <div className="absolute inset-0 top-[18%] flex items-center justify-center text-brandGold">
        <span className="text-6xl font-bold">{teks}</span>
      </div>
    </div>
  )
}

function JudulBagian({ judul, ke, tautan = 'Lihat semua', contoh }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-8">
      <h2 className={judulBagian}>{judul} {contoh && <Contoh />}</h2>
      <Link to={ke} viewTransition aria-label={`${tautan}: ${judul}`} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brandBlue hover:text-navy transition-colors">{tautan} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></Link>
    </div>
  )
}

function Hero() {
  return (
    <section id="beranda" className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 bg-hero overflow-hidden">
      <div className={wadah}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link viewTransition to="/informasi/spmb" className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brandBlue/20 text-sm font-semibold text-navy hover:border-brandBlue transition-colors">
              <span className="w-2 h-2 rounded-full bg-brandGold" />
              Pendaftaran {d.TAHUN_AJARAN} dibuka
              <ArrowRight className="w-4 h-4 text-brandBlue transition-transform group-hover:translate-x-0.5" />
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-navy leading-[1.08] tracking-tight">
              SMP Islam Terpadu <br />
              <span className="text-brandBlue">Al Qalam Gowa</span> <br />
              Boarding School
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Mendidik generasi Qur'ani, intelek, dan berakhlak mulia melalui pendidikan nasional yang terintegrasi dengan nilai-nilai keislaman dan pembinaan asrama.
            </p>
            <div className="grid grid-cols-2 sm:flex gap-3 pt-2">
              <Link viewTransition to="/profil/tentang" className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-brandBlue text-white font-semibold px-4 sm:px-6 py-3.5 rounded-xl transition-colors">
                <Compass className="max-sm:hidden w-4 h-4 text-brandGold" /> Profil Sekolah
              </Link>
              <Link viewTransition to="/kontak" className="inline-flex items-center justify-center gap-2 bg-white text-navy font-semibold px-4 sm:px-6 py-3.5 rounded-xl border border-slate-300 hover:border-navy transition-colors">
                <PhoneCall className="max-sm:hidden w-4 h-4 text-brandBlue" /> Hubungi Kami
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-navy">
              <img src="/foto/gedung.jpg" alt="Gedung SIT Al Qalam Gowa dengan serambi berlengkung" width="988" height="890" fetchPriority="high" className="w-full h-72 sm:h-96 object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 bg-white p-4 rounded-2xl shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-brandGold/20 flex items-center justify-center shrink-0"><Award className="w-6 h-6 text-navy" /></div>
                <div>
                  <p className="font-bold text-navy text-sm">Terakreditasi A</p>
                  <p className="text-xs text-slate-600">SK 994/BAN-SM/SK/2021</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 lg:mt-16">
          {d.statistik.map(({ ikon: Ikon, angka, teks, emas }) => (
            <div key={teks} className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-100 hover:border-brandBlue/30 transition">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${emas ? 'bg-brandGold/20 text-navy' : 'bg-brandBlue/10 text-brandBlue'}`}><Ikon className="w-5 h-5" /></div>
              <p className="text-2xl sm:text-3xl font-bold text-navy">{angka}</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">{teks}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Beranda() {
  return (
    <>
      <Hero />
      <section className={`${wadah} py-16 lg:py-24`}>
        <JudulBagian judul="Belajar di kelas dan di asrama" ke="/profil/program" tautan="Semua program" contoh />
        <DaftarProgram isi={[...d.program.slice(0, 3), ...d.programBoarding.slice(0, 3)]} className="lg:grid-cols-3" />
      </section>
      <section className={`${wadah} pb-16 lg:pb-24`}>
        <JudulBagian judul="Empat langkah mendaftar" ke="/informasi/spmb" tautan="Syarat dan tanya jawab" contoh />
        <Alur />
      </section>
      <section className="bg-softBg py-16 lg:py-24">
        <div className={`${wadah} grid lg:grid-cols-2 gap-x-16 gap-y-16`}>
          <div>
            <JudulBagian judul="Agenda" ke="/informasi/agenda" />
            <DaftarAgenda isi={pisahAgenda(d.agenda).mendatang.slice(0, 3)} />
          </div>
          <div>
            <JudulBagian judul="Pengumuman" ke="/informasi/pengumuman" />
            <Pengumuman batas={3} />
          </div>
        </div>
      </section>
      <section className={`${wadah} pt-16 lg:pt-24`}>
        <JudulBagian judul="Prestasi santri" ke="/profil/prestasi" />
        <DaftarPrestasi isi={d.prestasi.slice(0, 4)} judul="h3" />
      </section>
      <section className={`${wadah} py-16 lg:py-24`}>
        <JudulBagian judul="Berita terbaru" ke="/informasi/berita" />
        <Berita batas={3} />
      </section>
      <section className="bg-hero">
        <div className={`${wadah} py-16 lg:py-20 flex flex-wrap items-center justify-between gap-8`}>
          <div className="max-w-xl">
            <h2 className={judulBagian}>Ingin melihat sekolah lebih dekat?</h2>
            <p className="text-lg text-slate-600 mt-3">Atur jadwal kunjungan atau tanyakan apa saja kepada panitia.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/informasi/spmb" viewTransition className={tombol.utama}>Daftar SPMB</Link>
            <Link to="/kontak" viewTransition className={`${tombol.kedua} bg-white`}>Atur kunjungan</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Alur() {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
      {d.alurSpmb.map(([nama, isi], i) => (
        <li key={nama} className="border-t-2 border-navy pt-4">
          <p className="font-bold text-lg text-navy">{i + 1}. {nama}</p>
          <p className="text-slate-600 mt-1.5">{isi}</p>
        </li>
      ))}
    </ol>
  )
}

export function Spmb() {
  return (
    <>
      <div className="rounded-2xl bg-navy text-white p-6 sm:p-10 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold">Pendaftaran {d.TAHUN_AJARAN} sudah dibuka</h2>
          <p className="text-slate-300 mt-2">
            {new Date() < new Date(d.batasPotongan)
              ? 'Potongan Rp1.500.000 untuk jenjang SMP bagi pendaftar hingga akhir Desember 2026. Syarat dan ketentuan berlaku.'
              : 'Isi formulir secara daring. Panitia akan menghubungi Anda lewat WhatsApp.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={d.kontak.formulir} target="_blank" rel="noreferrer" className={tombol.utama}>Isi formulir <ArrowUpRight className="w-4 h-4" /></a>
          <Link to="/kontak" viewTransition className={`${dasarTombol} border border-white/30 hover:border-white`}>Tanya panitia</Link>
        </div>
      </div>
      <h2 className={`${judulSub} mt-16 mb-6`}>Alur pendaftaran <Contoh /></h2>
      <Alur />
      <div className="grid lg:grid-cols-12 gap-x-16 gap-y-14 mt-16">
        <div className="lg:col-span-5">
          <h2 className={`${judulSub} mb-6`}>Berkas yang disiapkan <Contoh /></h2>
          <Centang isi={d.syaratSpmb} />
        </div>
        <div className="lg:col-span-7">
          <h2 className={`${judulSub} mb-3`}>Tanya jawab <Contoh /></h2>
          <div className="divide-y divide-slate-200">
            {d.tanyaJawab.map(([tanya, jawab]) => (
              <details key={tanya} name="tanya-jawab" className="group">
                <summary className="flex items-center justify-between gap-4 py-4 font-semibold text-navy list-none [&::-webkit-details-marker]:hidden">
                  {tanya} <ChevronDown className="w-5 h-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-5 pr-9 leading-relaxed text-slate-600">{jawab}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function Centang({ isi, className = '' }) {
  return (
    <ul className={`grid gap-y-3 text-slate-600 ${className}`}>
      {isi.map((f) => <li key={f} className="flex gap-3"><Check className="w-5 h-5 text-brandBlue shrink-0 mt-0.5" /> {f}</li>)}
    </ul>
  )
}

export function Tentang() {
  return (
    <>
      <h2 className="text-slate-500">Visi</h2>
      <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-snug text-navy mt-2 max-w-4xl text-balance">{d.visi}</p>
      <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14 mt-16">
        <div>
          <h2 className={`${judulSub} mb-5`}>Misi</h2>
          <ol className="list-decimal pl-5 space-y-3 text-slate-600 leading-relaxed marker:font-semibold marker:text-navy">
            {d.misi.map((m) => <li key={m} className="pl-2">{m}</li>)}
          </ol>
          <h2 className={`${judulSub} mt-14 mb-3`}>Unit pendidikan</h2>
          <ul className="divide-y divide-slate-200">
            {d.unit.map((u) => (
              <li key={u.nama} className="py-3.5 flex flex-wrap justify-between gap-x-6">
                <span className="font-semibold text-navy">{u.nama}</span>
                <span className="text-sm text-slate-500">{u.ket}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={`${judulSub} mb-3`}>Identitas sekolah</h2>
          <dl className="divide-y divide-slate-200">
            {d.identitas.map(([label, isi]) => (
              <div key={label} className="grid sm:grid-cols-[10rem_1fr] gap-x-4 py-3.5">
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="font-medium text-navy">{isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Sumber>data Kemendikdasmen melalui daftarsekolah.net dan zekolah.id. Visi dan misi dari profil SDIT Al Qalam Gowa (2020).</Sumber>
    </>
  )
}

function DaftarProgram({ isi, className }) {
  return (
    <ul className={`grid sm:grid-cols-2 gap-x-8 gap-y-8 mt-6 ${className}`}>
      {isi.map(([nama, ket]) => (
        <li key={nama} className="border-t border-slate-300 pt-4">
          <h3 className="font-bold text-navy">{nama}</h3>
          <p className="text-sm leading-relaxed text-slate-600 mt-1.5">{ket}</p>
        </li>
      ))}
    </ul>
  )
}

export function Program() {
  return (
    <>
      <h2 className={judulSub}>Program unggulan</h2>
      <DaftarProgram isi={d.program} className="lg:grid-cols-4" />
      <h2 className={`${judulSub} mt-16`}>Program asrama</h2>
      <DaftarProgram isi={d.programBoarding} className="lg:grid-cols-3" />
      <div className="grid lg:grid-cols-12 gap-x-16 gap-y-14 mt-16">
        <div className="lg:col-span-7">
          <h2 className={`${judulSub} mb-6`}>Fasilitas</h2>
          <Centang isi={d.fasilitas} className="sm:grid-cols-2 gap-x-8" />
        </div>
        <div className="lg:col-span-5">
          <h2 className={`${judulSub} mb-3`}>Jadwal harian</h2>
          <dl className="divide-y divide-slate-200">
            {d.jadwal.map(([waktu, isi]) => (
              <div key={waktu} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
                <dt className="font-semibold text-navy">{waktu}</dt>
                <dd className="text-slate-600">{isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <h2 className={`${judulSub} mt-16 mb-5`}>Ekstrakurikuler</h2>
      <ul className="flex flex-wrap gap-2">
        {d.ekskul.map((e) => <li key={e} className="px-4 py-2 rounded-full text-sm font-medium bg-softBg text-navy">{e}</li>)}
      </ul>
      <Sumber>Nama program dan ekstrakurikuler dari poster SPMB SMPIT 2027/2028 (Instagram @smpit.alqalam.gowa); keterangan tiap program adalah contoh. Fasilitas dan jadwal harian dari Utami dkk., Tadbir: Jurnal Manajemen Pendidikan Islam 13(1), 2025; penelitian dilakukan di unit SMAIT pada Oktober 2024, sehingga penerapannya di SMPIT dapat berbeda.</Sumber>
    </>
  )
}

export function Sambutan() {
  return (
    <div className="grid lg:grid-cols-12 gap-x-16 gap-y-10">
      <div className="lg:col-span-4 max-w-xs">
        <svg viewBox="0 0 70 100" role="img" aria-label="Tempat foto kepala sekolah" className="w-full">
          <path d={BUSUR} fill="#0f2342" />
          <text x="35" y="66" textAnchor="middle" className="fill-brandGold font-bold text-[20px]">{d.kepalaSekolah.split(' ').map((k) => k[0]).join('')}</text>
        </svg>
        <p className="font-bold text-lg text-navy mt-5">{d.kepalaSekolah}</p>
        <p className="text-slate-500">Kepala SMP IT Al Qalam Gowa</p>
      </div>
      <div className="lg:col-span-8 max-w-2xl space-y-5 text-lg leading-relaxed text-slate-600">
        <h2 className={judulBagian}>Rumah kedua untuk tumbuh bersama Al-Qur’an</h2>
        <p><Contoh /></p>
        <p className="font-semibold text-navy">Assalamu’alaikum warahmatullahi wabarakatuh,</p>
        <p>Puji syukur ke hadirat Allah Subhanahu wa Ta’ala. Terima kasih sudah berkunjung dan mempertimbangkan sekolah kami untuk putra-putri Anda.</p>
        <p>Di SMP IT Al Qalam Gowa, pelajaran sekolah dan kehidupan asrama berjalan beriringan. Santri belajar sains pada pagi hari, menyetor hafalan pada malam hari, dan di antara keduanya mereka belajar hal yang sama pentingnya: mengurus diri, menghormati guru, dan menjaga teman.</p>
        <p>Semua itu hanya mungkin terjadi jika guru, pembina asrama, dan orang tua saling percaya. Silakan datang, melihat sendiri, dan bertanya apa saja kepada kami.</p>
        <p className="font-semibold text-navy">Wassalamu’alaikum warahmatullahi wabarakatuh.</p>
      </div>
    </div>
  )
}

export function Struktur() {
  const garis = <div className="w-px h-10 bg-slate-300" />
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-full max-w-sm rounded-2xl bg-navy text-white px-6 py-5">
        <p className="text-sm text-slate-300">Yayasan Pendidikan Akasyah</p>
        <h2 className="font-bold text-lg mt-0.5">{d.ketuaYayasan}</h2>
        <p className="text-sm text-slate-300">Ketua yayasan</p>
      </div>
      {garis}
      <div className="w-full max-w-sm rounded-2xl border-2 border-navy px-6 py-5">
        <h2 className="font-bold text-lg text-navy">{d.kepalaSekolah}</h2>
        <p className="text-sm text-slate-500">Kepala sekolah</p>
      </div>
      {garis}
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {d.pimpinan.map(({ jabatan, nama, tugas }) => (
          <li key={jabatan} className="rounded-2xl bg-softBg px-5 py-6">
            <p className="text-sm font-medium text-brandBlue">{jabatan}</p>
            <h3 className="font-bold text-navy mt-1">{nama}</h3>
            <p className="text-sm text-slate-600 mt-1 mb-2">{tugas}</p>
            <Contoh />
          </li>
        ))}
      </ul>
      {garis}
      <ul className="grid sm:grid-cols-2 gap-4 w-full max-w-3xl">
        {[['Dewan guru', 'Kualifikasi minimal S1'], ['Pembina asrama', 'Tinggal dan mendampingi santri setiap hari']].map(([nama, ket]) => (
          <li key={nama} className="rounded-2xl border border-slate-200 px-5 py-5">
            <h3 className="font-bold text-navy">{nama}</h3>
            <p className="text-sm text-slate-600 mt-1">{ket}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function DaftarPrestasi({ isi, judul: Judul = 'h2' }) {
  return (
    <ul className="grid md:grid-cols-2 gap-x-16">
      {isi.map(({ ikon: Ikon, ...p }) => (
      <li key={p.judul} className="flex gap-5 py-6 border-b border-slate-200">
        <Ikon className="w-7 h-7 shrink-0 text-brandBlue" strokeWidth={1.75} />
        <div>
          <Judul className="font-bold text-lg leading-snug text-navy">{p.judul}</Judul>
          <p className="text-slate-600 mt-1">{p.isi}</p>
          <p className="text-sm text-slate-500 mt-1">{p.unit}, {p.kategori}</p>
        </div>
      </li>
      ))}
    </ul>
  )
}

export function Prestasi() {
  const [kategori, setKategori] = useState('Semua')
  return (
    <>
      <div role="group" aria-label="Saring prestasi" className="flex flex-wrap gap-2 mb-8">
        {['Semua', ...new Set(d.prestasi.map((p) => p.kategori))].map((k) => (
          <button key={k} type="button" aria-pressed={k === kategori} onClick={() => setKategori(k)} className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${k === kategori ? 'bg-navy text-white' : 'bg-softBg text-slate-600 hover:text-navy'}`}>{k}</button>
        ))}
      </div>
      <DaftarPrestasi isi={d.prestasi.filter((p) => kategori === 'Semua' || p.kategori === kategori)} />
      <Sumber>Instagram @smpit.alqalam.gowa, Desember 2026 (SMPIT); Utami dkk., Tadbir: Jurnal Manajemen Pendidikan Islam 13(1), 2025 (SMAIT).</Sumber>
    </>
  )
}

function Instagram({ item, jenis, tinggi }) {
  const url = `https://www.instagram.com/${jenis}/${item.kode}/`
  return (
    <li className="@container">
      <iframe src={`${url}embed/`} title={`Postingan Instagram: ${item.judul}`} loading="lazy" allow="encrypted-media; fullscreen" className={`block w-full bg-softBg rounded-xl ${tinggi}`} />
      <h2 className="font-bold text-navy mt-4">{item.judul}</h2>
      <p className="text-sm text-slate-500 mt-1">{item.tanggal}</p>
    </li>
  )
}

function LihatInstagram() {
  return <a href={`https://www.instagram.com/${d.kontak.instagram}/`} target="_blank" rel="noreferrer" className={`${tombol.kedua} mt-12`}>Lihat semua di Instagram <ArrowUpRight className="w-4 h-4" /></a>
}

// Tinggi embed = lebar x rasio media + 208px bingkai Instagram (diukur Desember 2026)
export function GaleriFoto() {
  return (
    <>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {d.galeri.map((g) => <Instagram key={g.kode} item={g} jenis="p" tinggi="h-[calc(125cqw+208px)]" />)}
      </ul>
      <LihatInstagram />
    </>
  )
}

export function GaleriVideo() {
  return (
    <>
      <ul className="grid md:grid-cols-2 gap-x-6 gap-y-10">
        {d.video.map((v) => <Instagram key={v.kode} item={v} jenis="reel" tinggi="h-[calc(56.25cqw+208px)]" />)}
      </ul>
      <LihatInstagram />
    </>
  )
}

function DaftarAgenda({ isi }) {
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {isi.map((a) => (
        <li key={a.judul} className="flex gap-6 py-5">
          <p className="w-18 shrink-0 whitespace-nowrap">
            <span className="block text-3xl font-bold leading-none text-navy">{a.tanggal}</span>
            <span className="block text-sm text-slate-500 mt-1.5">{a.bulan}</span>
          </p>
          <div>
            <h3 className="font-bold leading-snug text-navy">{a.judul}</h3>
            <p className="text-sm text-slate-600 mt-1">{[a.waktu, a.tempat].filter(Boolean).join(', ')} {a.contoh && <Contoh />}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Agenda() {
  const { mendatang, selesai } = pisahAgenda(d.agenda)
  return (
    <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14">
      <div>
        <h2 className={`${judulSub} mb-5`}>Akan datang</h2>
        {mendatang.length ? <DaftarAgenda isi={mendatang} /> : <p className="text-slate-600">Belum ada agenda baru. Lihat pengumuman untuk kabar terakhir.</p>}
      </div>
      <div>
        <h2 className={`${judulSub} mb-5`}>Sudah berlangsung</h2>
        <DaftarAgenda isi={selesai} />
      </div>
    </div>
  )
}

export function Pengumuman({ batas }) {
  const buka = useOutletContext()
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {d.pengumuman.slice(0, batas).map((p) => (
        <li key={p.judul}>
          <button type="button" onClick={() => buka(p)} className="group w-full flex items-center justify-between gap-6 py-5 text-left">
            <span>
              <span className="block text-sm text-slate-500">{p.jenis}, {p.tanggal}</span>
              <span className="block font-bold leading-snug text-navy group-hover:text-brandBlue transition-colors mt-1">{p.judul}</span>
              <span className="block text-sm text-slate-600 mt-1">{p.ringkas}</span>
            </span>
            <ArrowRight className="w-5 h-5 shrink-0 text-slate-400 transition group-hover:text-brandBlue group-hover:translate-x-0.5" />
          </button>
        </li>
      ))}
    </ul>
  )
}

export function Berita({ batas }) {
  const buka = useOutletContext()
  return (
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {d.berita.slice(0, batas).map((b) => (
        <li key={b.judul}>
          <button type="button" onClick={() => buka(b)} className="group block w-full text-left rounded-xl">
            <Sampul foto={b.foto} className="w-full aspect-[16/10] rounded-xl" />
            <span className="block text-sm text-slate-500 mt-4">{b.meta}</span>
            <span className="block font-bold text-lg leading-snug text-navy group-hover:text-brandBlue transition-colors mt-1">{b.judul}</span>
            <span className="block text-slate-600 mt-1.5">{b.ringkas}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export function Inspirasi() {
  const buka = useOutletContext()
  return (
    <ul className="grid md:grid-cols-2 gap-x-16">
      {d.inspirasi.map((t) => (
        <li key={t.judul} className="border-b border-slate-200">
          <button type="button" onClick={() => buka(t)} className="group block w-full py-7 text-left">
            <span className="block font-bold text-xl leading-snug text-navy group-hover:text-brandBlue transition-colors">{t.judul}</span>
            <span className="block text-slate-600 mt-2">{t.ringkas}</span>
            <span className="block text-sm text-slate-500 mt-3">{t.penulis} {t.contoh && <Contoh />}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export function Majalah() {
  const buka = useOutletContext()
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-10">
      {d.majalah.map((m) => (
        <li key={m.edisi}>
          <button type="button" onClick={() => buka(m)} className="group block w-full text-left rounded-lg">
            <Sampul foto={m.foto} teks={m.edisi} className="w-full aspect-[3/4] rounded-lg" />
            <span className="block text-sm text-slate-500 mt-4">Edisi {m.edisi} {m.contoh && <Contoh />}</span>
            <span className="block font-bold text-navy group-hover:text-brandBlue transition-colors mt-1">{m.judul}</span>
            <span className="block text-sm text-slate-500 mt-1">{m.meta}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function Isian({ label, sebagai: Tag = 'input', ...props }) {
  return (
    <label className="block text-sm font-semibold text-navy">
      {label}
      <Tag required {...props} className="mt-1.5 block w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-base font-normal text-slate-800 transition-colors hover:border-slate-400 focus:border-brandBlue" />
    </label>
  )
}

export function Kontak() {
  function kirim(e) {
    e.preventDefault()
    window.open(tautanWa(d.kontak.whatsapp, Object.fromEntries(new FormData(e.target))), '_blank', 'noopener')
  }
  const tautan = 'font-medium text-brandBlue hover:underline break-words'
  const info = [
    ['WhatsApp', <a href={`https://wa.me/${d.kontak.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className={tautan}>{d.kontak.whatsapp}</a>],
    ['Email', <a href={`mailto:${d.kontak.email}`} className={tautan}>{d.kontak.email}</a>],
    ['Instagram', <a href={`https://www.instagram.com/${d.kontak.instagram}/`} target="_blank" rel="noreferrer" className={tautan}>@{d.kontak.instagram}</a>],
    ['Jam layanan', <>{d.kontak.jam} <Contoh /></>],
    ['Alamat', <>{d.kontak.alamat}. <a href={d.kontak.peta} target="_blank" rel="noreferrer" className={tautan}>Buka di Google Maps</a></>],
  ]
  return (
    <>
      <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14">
        <form onSubmit={kirim} className="space-y-5">
          <h2 className={judulSub}>Kirim pesan</h2>
          <p className="text-slate-600 -mt-3">WhatsApp akan terbuka dengan pesan yang sudah terisi. Tekan kirim di sana.</p>
          <div className="grid sm:grid-cols-2 gap-5">
            <Isian label="Nama lengkap" name="nama" autoComplete="name" />
            <Isian label="No. WhatsApp" name="telepon" type="tel" autoComplete="tel" placeholder="0812xxxxxxxx" />
          </div>
          <Isian label="Topik" name="topik" sebagai="select" children={d.topik.map((t) => <option key={t}>{t}</option>)} />
          <Isian label="Pesan" name="pesan" sebagai="textarea" rows={4} />
          <button className={`${tombol.utama} w-full sm:w-auto`}>Kirim lewat WhatsApp</button>
        </form>
        <div>
          <h2 className={`${judulSub} mb-3`}>Hubungi langsung</h2>
          <dl className="divide-y divide-slate-200">
            {info.map(([label, isi]) => (
              <div key={label} className="grid sm:grid-cols-[8rem_1fr] gap-x-4 py-4">
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-navy">{isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <iframe src="https://www.google.com/maps?q=-5.20180,119.41340&z=15&output=embed" title="Peta lokasi SMP IT Al Qalam Gowa" loading="lazy" className="block w-full h-96 mt-14 rounded-2xl bg-softBg" />
    </>
  )
}

export function Detail({ item, tutup }) {
  const ref = useRef(null)
  useEffect(() => {
    if (item) ref.current.showModal()
  }, [item])
  const close = () => ref.current.close()
  return (
    <dialog ref={ref} onClose={tutup} onClick={(e) => e.target === ref.current && close()} aria-labelledby="judul-detail" className="m-auto w-[calc(100%-2rem)] shadow-2xl max-w-xl bg-white rounded-2xl">
      {item && (
        <div className="relative">
          <button type="button" aria-label="Tutup" onClick={close} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-softBg text-navy hover:bg-slate-200"><X className="w-5 h-5" /></button>
            {item.ketFoto && (
              <figure>
                <img src={item.foto} alt="" className="w-full aspect-[16/9] object-cover" />
                <figcaption className="px-6 sm:px-8 pt-3 text-xs text-slate-500">Foto: {item.ketFoto}</figcaption>
              </figure>
            )}
            <div className="p-6 sm:p-8">
              <p className="text-sm text-slate-500 mb-2 mr-10">{item.meta} {item.contoh && <Contoh />}</p>
              <h3 id="judul-detail" className="font-bold text-navy text-xl sm:text-2xl leading-snug">{item.judul}</h3>
              <p className="text-slate-600 leading-relaxed mt-4">{item.isi}</p>
              {item.sumber && <a href={item.sumber} target="_blank" rel="noreferrer" className="inline-block mt-4 text-sm font-semibold text-brandBlue hover:underline">Baca sumber asli</a>}
            </div>
        </div>
      )}
    </dialog>
  )
}
