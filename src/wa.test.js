import test from 'node:test'
import assert from 'node:assert/strict'
import { tautanWa } from './wa.js'

test('tautan WhatsApp memuat nomor bersih dan pesan utuh', () => {
  const url = new URL(tautanWa('+62 812-4000-2026', { nama: 'Budi & Ani', telepon: '0812', topik: 'SPMB', pesan: 'Biaya?\n#asrama' }))
  assert.equal(url.pathname, '/6281240002026')
  assert.equal(url.searchParams.get('text'), "Assalamu'alaikum, saya Budi & Ani (0812).\nTopik: SPMB\n\nBiaya?\n#asrama")
  assert.equal(url.hash, '')
})
