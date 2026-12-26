// Yang akan datang: terdekat dulu. Yang selesai: terbaru dulu.
export function pisahAgenda(agenda, kini = new Date()) {
  const urut = agenda.toSorted((a, b) => new Date(a.berakhir) - new Date(b.berakhir))
  return {
    mendatang: urut.filter((a) => new Date(a.berakhir) >= kini),
    selesai: urut.filter((a) => new Date(a.berakhir) < kini).reverse(),
  }
}
