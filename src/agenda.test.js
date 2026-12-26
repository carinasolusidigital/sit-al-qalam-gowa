import assert from 'node:assert/strict'
import test from 'node:test'
import { pisahAgenda } from './agenda.js'

test('agenda terdekat tampil dulu, yang selesai dari terbaru', () => {
  const a = ['2027-01-30', '2026-12-10', '2027-01-04', '2026-12-20'].map((berakhir) => ({ berakhir }))
  const { mendatang, selesai } = pisahAgenda(a, new Date('2026-12-26'))
  assert.deepEqual(mendatang.map((x) => x.berakhir), ['2027-01-04', '2027-01-30'])
  assert.deepEqual(selesai.map((x) => x.berakhir), ['2026-12-20', '2026-12-10'])
})
