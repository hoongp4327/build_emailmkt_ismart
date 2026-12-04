import test from 'node:test'
import assert from 'node:assert/strict'

import {
  USER_TEMPLATES_KEY,
  getUserTemplates,
  saveUserTemplate,
  deleteUserTemplate,
  findUserTemplateByName,
} from '../src/templates/userTemplates.js'
import paymentNoticeDoc from '../src/templates/payment-notice.json' with { type: 'json' }

function memoryStorage(initial = {}) {
  const data = { ...initial }
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v) },
    data,
  }
}

test('Lưu mẫu riêng: tạo mới, mới nhất lên đầu, bản lưu tách khỏi email đang sửa', () => {
  const storage = memoryStorage()
  const doc = JSON.parse(JSON.stringify(paymentNoticeDoc))
  const first = saveUserTemplate('  Mẫu A  ', doc, storage)
  saveUserTemplate('Mẫu B', doc, storage)

  assert.equal(first.template.name, 'Mẫu A')
  assert.equal(first.replaced, false)
  assert.deepEqual(getUserTemplates(storage).map((t) => t.name), ['Mẫu B', 'Mẫu A'])

  doc.blocks.length = 0
  assert.ok(getUserTemplates(storage)[1].doc.blocks.length > 0)
})

test('Lưu mẫu riêng: trùng tên thì ghi đè, giữ nguyên id', () => {
  const storage = memoryStorage()
  const { template } = saveUserTemplate('Khai giảng', paymentNoticeDoc, storage)
  const again = saveUserTemplate('khai GIẢNG', { ...paymentNoticeDoc, blocks: [] }, storage)

  assert.equal(again.replaced, true)
  assert.equal(again.template.id, template.id)
  assert.equal(getUserTemplates(storage).length, 1)
  assert.equal(findUserTemplateByName('KHAI GIẢNG', storage).doc.blocks.length, 0)
})

test('Lưu mẫu riêng: từ chối tên rỗng và email không hợp lệ', () => {
  const storage = memoryStorage()
  assert.throws(() => saveUserTemplate('   ', paymentNoticeDoc, storage), /tên mẫu/)
  assert.throws(() => saveUserTemplate('X', { version: 1 }, storage), /không hợp lệ/)
})

test('Xóa mẫu riêng và bỏ qua dữ liệu hỏng trong localStorage', () => {
  const storage = memoryStorage()
  const { template } = saveUserTemplate('Xóa tôi', paymentNoticeDoc, storage)
  assert.deepEqual(deleteUserTemplate(template.id, storage), [])

  assert.deepEqual(getUserTemplates(memoryStorage({ [USER_TEMPLATES_KEY]: '{hỏng' })), [])
  const mixed = memoryStorage({ [USER_TEMPLATES_KEY]: JSON.stringify([{ id: 'a', name: 'x', doc: {} }, null]) })
  assert.deepEqual(getUserTemplates(mixed), [])
})

test('Lưu mẫu riêng: báo lỗi dễ hiểu khi bộ nhớ trình duyệt đầy', () => {
  const full = {
    getItem: () => null,
    setItem: () => { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e },
  }
  assert.throws(() => saveUserTemplate('Mẫu', paymentNoticeDoc, full), /bộ nhớ trình duyệt đã đầy/i)
})
