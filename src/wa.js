export function tautanWa(nomor, { nama, telepon, topik, pesan }) {
  const teks = `Assalamu'alaikum, saya ${nama} (${telepon}).\nTopik: ${topik}\n\n${pesan}`
  return `https://wa.me/${nomor.replace(/\D/g, '')}?text=${encodeURIComponent(teks)}`
}
