import { useEffect, useRef, useState } from 'react'
import { createBrowserRouter, Link, Navigate, NavLink, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router'
import { ChevronDown, Menu, X } from 'lucide-react'
import { kontak, menu } from './data.js'
import { Agenda, Beranda, Berita, Detail, GaleriFoto, GaleriVideo, Inspirasi, Kontak, Majalah, Pengumuman, Prestasi, Program, Sambutan, Spmb, Struktur, Tentang, tombol, wadah } from './bagian.jsx'

const isiHalaman = {
  '/profil/tentang': Tentang,
  '/profil/sambutan': Sambutan,
  '/profil/struktur': Struktur,
  '/profil/program': Program,
  '/profil/prestasi': Prestasi,
  '/galeri/foto': GaleriFoto,
  '/galeri/video': GaleriVideo,
  '/informasi/spmb': Spmb,
  '/informasi/agenda': Agenda,
  '/informasi/pengumuman': Pengumuman,
  '/informasi/berita': Berita,
  '/literasi/inspirasi': Inspirasi,
  '/literasi/majalah': Majalah,
  '/kontak': Kontak,
}

function Logo() {
  return (
    <Link to="/" viewTransition className="flex items-center gap-3 rounded-lg">
      <img src="/logo.jpg" alt="" className="w-11 h-11 mix-blend-multiply" />
      <span className="leading-tight">
        <span className="block font-bold text-navy">SMP IT Al Qalam Gowa</span>
        <span className="block text-xs font-medium text-slate-500">Boarding School</span>
      </span>
    </Link>
  )
}

function MenuDesktop() {
  const { pathname } = useLocation()
  const [terbuka, setTerbuka] = useState(null)
  const ref = useRef(null)
  useEffect(() => {
    const tutupDiLuar = (e) => ref.current.contains(e.target) || setTerbuka(null)
    document.addEventListener('pointerdown', tutupDiLuar)
    return () => document.removeEventListener('pointerdown', tutupDiLuar)
  }, [])
  const gaya = (aktif) => `flex items-center gap-1 px-3 py-2 text-sm rounded-lg hover:bg-softBg transition-colors ${aktif ? 'font-semibold text-navy' : 'font-medium text-slate-600 hover:text-navy'}`
  return (
    <nav ref={ref} aria-label="Utama" className="hidden lg:flex items-center gap-1" onKeyDown={(e) => e.key === 'Escape' && setTerbuka(null)}>
      {menu.map((m) => m.sub ? (
        <div key={m.path} className="relative">
          <button type="button" aria-expanded={terbuka === m.path} onClick={() => setTerbuka(terbuka === m.path ? null : m.path)} className={gaya(pathname.startsWith(m.path + '/'))}>
            {m.label} <ChevronDown className={`w-4 h-4 transition-transform ${terbuka === m.path ? 'rotate-180' : ''}`} />
          </button>
          {terbuka === m.path && (
            <ul className="absolute left-0 top-full mt-2 w-64 bg-white rounded-xl border border-slate-200 shadow-lg shadow-navy/5 p-1.5 animate-muncul">
              {m.sub.map((s) => (
                <li key={s.path}>
                  <NavLink to={s.path} viewTransition onClick={() => setTerbuka(null)} className={({ isActive }) => `block px-3 py-2.5 text-sm rounded-lg transition-colors hover:bg-softBg ${isActive ? 'font-semibold text-navy bg-softBg' : 'font-medium text-slate-700'}`}>{s.label}</NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <NavLink key={m.path} to={m.path} viewTransition onClick={() => setTerbuka(null)} className={({ isActive }) => gaya(isActive)}>{m.label}</NavLink>
      ))}
    </nav>
  )
}

function Navbar() {
  const [buka, setBuka] = useState(false)
  const { pathname } = useLocation()
  const tutup = () => setBuka(false)
  const gaya = ({ isActive }) => `block px-3 py-3 rounded-lg ${isActive ? 'font-semibold text-navy bg-softBg' : 'text-slate-600'}`
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200" onKeyDown={(e) => e.key === 'Escape' && tutup()}>
      <div className={`${wadah} flex items-center justify-between h-18`}>
        <Logo />
        <MenuDesktop />
        <div className="flex items-center gap-3">
          <Link to="/informasi/spmb" viewTransition className={`${tombol.utama} max-sm:hidden py-2.5!`}>Daftar SPMB</Link>
          <button type="button" aria-label={buka ? 'Tutup Menu' : 'Buka Menu'} aria-expanded={buka} aria-controls="menu-hp" onClick={() => setBuka(!buka)} className="lg:hidden p-2.5 -mr-2.5 rounded-lg text-navy hover:bg-softBg transition-colors">
            {buka ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {buka && (
        <nav id="menu-hp" aria-label="Menu HP" className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white px-4 pt-2 pb-8 animate-muncul">
          {menu.map((m) => m.sub ? (
            <details key={m.path} name="menu-hp" open={pathname.startsWith(m.path + '/')} className="group border-b border-slate-200">
              <summary className="flex items-center justify-between px-3 py-4 font-bold text-navy list-none [&::-webkit-details-marker]:hidden">
                {m.label} <ChevronDown className="w-5 h-5 text-slate-500 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pb-3">
                {m.sub.map((s) => <li key={s.path}><NavLink to={s.path} viewTransition onClick={tutup} className={gaya}>{s.label}</NavLink></li>)}
              </ul>
            </details>
          ) : (
            <NavLink key={m.path} to={m.path} viewTransition onClick={tutup} className="block border-b border-slate-200 px-3 py-4 font-bold text-navy">{m.label}</NavLink>
          ))}
          <Link to="/informasi/spmb" viewTransition onClick={tutup} className={`${tombol.utama} w-full mt-6`}>Daftar SPMB</Link>
        </nav>
      )}
    </header>
  )
}

function Halaman({ item, induk }) {
  const Isi = isiHalaman[item.path]
  const tab = useRef(null)
  // Di HP tab bisa lebih lebar dari layar, jadi geser sampai tab aktif terlihat
  useEffect(() => {
    const aktif = tab.current?.querySelector('[aria-current]')
    if (aktif) tab.current.scrollLeft = aktif.offsetLeft - 16
  }, [item])
  return (
    <>
      <div className={`${wadah} pt-10 lg:pt-16`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-sm text-slate-500">
            <li><Link to="/" viewTransition className="hover:text-navy">Beranda</Link></li>
            {induk && <li><span aria-hidden="true" className="mr-2">/</span>{induk.label}</li>}
            <li aria-current="page" className="text-navy"><span aria-hidden="true" className="mr-2 text-slate-500">/</span>{item.label}</li>
          </ol>
        </nav>
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-navy mt-4">{item.label}</h1>
        <p className="text-lg text-slate-600 mt-3 max-w-2xl">{item.deskripsi}</p>
      </div>
      {induk && (
        <div className="mt-8 border-b border-slate-200">
          <nav ref={tab} aria-label={`Submenu ${induk.label}`} className={`${wadah} relative flex gap-7 overflow-x-auto [scrollbar-width:none]`}>
            {induk.sub.map((s) => (
              <NavLink key={s.path} to={s.path} viewTransition className={({ isActive }) => `shrink-0 py-3 text-sm border-b-2 -outline-offset-2! transition-colors ${isActive ? 'font-semibold text-navy border-brandGold' : 'text-slate-600 border-transparent hover:text-navy'}`}>{s.label}</NavLink>
            ))}
          </nav>
        </div>
      )}
      <section className={`${wadah} py-12 lg:py-16`}><Isi /></section>
    </>
  )
}

function TidakDitemukan() {
  return (
    <section className={`${wadah} py-24 text-center`}>
      <h1 className="text-3xl font-bold text-navy">Halaman tidak ditemukan</h1>
      <p className="text-slate-600 mt-2">Alamat ini tidak ada atau sudah dipindahkan.</p>
      <Link to="/" viewTransition className={`${tombol.utama} mt-6`}>Kembali ke Beranda</Link>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-navy text-white pt-14 pb-8">
      <div className={wadah}>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-10 pb-12">
          <div className="col-span-2 text-sm text-slate-300 space-y-2">
            <p className="font-bold text-lg text-white">SMP IT Al Qalam Gowa</p>
            <p>{kontak.alamat}</p>
            <p><a href={`mailto:${kontak.email}`} className="break-words hover:text-white transition-colors">{kontak.email}</a></p>
            <p><a href={`https://wa.me/${kontak.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp {kontak.whatsapp}</a></p>
          </div>
          {menu.filter((m) => m.sub).map((m) => (
            <nav key={m.path} aria-label={`Footer ${m.label}`}>
              <p className="font-bold text-sm">{m.label}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {m.sub.map((s) => <li key={s.path}><Link to={s.path} viewTransition className="hover:text-white transition-colors">{s.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <p className="pt-8 border-t border-white/10 text-xs text-slate-400">© 2026 SMP Islam Terpadu Al Qalam Gowa Boarding School. Hak Cipta Dilindungi.</p>
      </div>
    </footer>
  )
}

const semuaHalaman = menu.flatMap((m) => m.sub ? m.sub.map((item) => ({ item, induk: m })) : [{ item: m }])
const namaSekolah = 'SMP Islam Terpadu Al Qalam Gowa Boarding School'

function Kerangka() {
  const [detail, setDetail] = useState(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const kini = semuaHalaman.find(({ item }) => item.path === pathname)?.item
    document.title = kini && pathname !== '/' ? `${kini.label} | ${namaSekolah}` : namaSekolah
  }, [pathname])
  return (
    <div className="bg-white text-slate-800 antialiased min-h-dvh flex flex-col">
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy">Lewati ke isi</a>
      <Navbar />
      <main id="isi" tabIndex={-1} className="flex-1 outline-none"><Outlet context={setDetail} /></main>
      <Footer />
      <Detail item={detail} tutup={() => setDetail(null)} />
      <ScrollRestoration />
    </div>
  )
}

const router = createBrowserRouter([{
  element: <Kerangka />,
  children: [
    { path: '/', element: <Beranda /> },
    ...semuaHalaman.filter(({ item }) => item.path !== '/').map((h) => ({ path: h.item.path, element: <Halaman {...h} /> })),
    ...menu.filter((m) => m.sub).map((m) => ({ path: m.path, element: <Navigate to={m.sub[0].path} replace /> })),
    { path: '*', element: <TidakDitemukan /> },
  ],
}])

export default function App() {
  return <RouterProvider router={router} />
}
