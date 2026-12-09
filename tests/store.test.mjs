import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DAY, TOP_UP } from '../src/lib/mock.ts'
import { createState, loadState, saveState, settlePayment, STORAGE_KEY } from '../src/lib/store.ts'

test('a subscription keeps the trial remainder and clamps the last day of the month', () => {
  const now = new Date(2028, 0, 28, 12).getTime()
  const original = createState(now)
  assert.equal(original.expiresAt, now + 3 * DAY)

  const paid = settlePayment(original, { kind: 'subscription', months: 1, currency: 'rub' }, now)
  assert.equal(paid.expiresAt, new Date(2028, 1, 29, 12).getTime())
  assert.equal(paid.trial, false)
  assert.deepEqual(paid.balance, { rub: 50, stars: 125 })
  assert.deepEqual(paid.payments, [{ kind: 'subscription', months: 1, currency: 'rub', amount: 100, at: now }])
  assert.equal(original.balance.rub, 150)
})

test('an expired subscription renews from today, even when balance is too low', () => {
  const now = new Date(2026, 4, 15, 12).getTime()
  const original = createState(now - 6 * DAY)
  const paid = settlePayment(original, { kind: 'subscription', months: 12, currency: 'stars' }, now)
  assert.equal(paid.expiresAt, new Date(2027, 4, 15, 12).getTime())
  assert.deepEqual(paid.balance, { rub: 150, stars: 0 })
  assert.equal(paid.payments[0].amount, 790)

  const toppedUp = settlePayment(paid, { kind: 'topup', currency: 'stars' }, now + 1)
  assert.equal(toppedUp.balance.stars, TOP_UP)
  assert.equal(toppedUp.expiresAt, paid.expiresAt)
  assert.deepEqual(toppedUp.payments.map((item) => item.kind), ['topup', 'subscription'])
})

test('saved state round-trips and a corrupted store opens a fresh demo', (t) => {
  const values = new Map()
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: (key) => values.get(key), setItem: (key, value) => values.set(key, value) },
  })
  t.after(() => {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor)
    else delete globalThis.localStorage
  })

  const state = { ...createState(), tab: 'tariffs', currency: 'stars', selectedMonths: 3, devices: 2 }
  assert.match(state.key, /^vless:\/\/[^@]+@demo\.invalid:/)
  saveState(state)
  assert.deepEqual(loadState(), state)

  values.set(STORAGE_KEY, '{broken')
  assert.equal(loadState().tab, 'home')
  values.set(STORAGE_KEY, JSON.stringify({ ...state, devices: 3 }))
  assert.equal(loadState().devices, 0)
})
