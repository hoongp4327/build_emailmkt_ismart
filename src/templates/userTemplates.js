import { nanoid } from 'nanoid'

// Mẫu do người dùng tự lưu, nằm trong localStorage của trình duyệt trên máy này.
export const USER_TEMPLATES_KEY = 'ismart-email-builder-user-templates'
export const MAX_TEMPLATE_NAME = 80

function defaultStorage() {
  return typeof localStorage === 'undefined' ? null : localStorage
}

function isValidDoc(doc) {
  return Boolean(doc && doc.version === 2 && Array.isArray(doc.blocks))
}

/**
 * Đọc danh sách mẫu riêng, mới nhất trước. Bỏ qua bản ghi hỏng.
 * @returns {{ id: string, name: string, savedAt: string, doc: object }[]}
 */
export function getUserTemplates(storage = defaultStorage()) {
  try {
    const raw = storage?.getItem(USER_TEMPLATES_KEY)
    if (!raw) return []
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return []
    return list.filter(
      (t) => t && typeof t.id === 'string' && typeof t.name === 'string' && isValidDoc(t.doc)
    )
  } catch {
    return []
  }
}

function writeUserTemplates(list, storage) {
  try {
    storage.setItem(USER_TEMPLATES_KEY, JSON.stringify(list))
  } catch (err) {
    if (err?.name === 'QuotaExceededError') {
      throw new Error('Bộ nhớ trình duyệt đã đầy. Vui lòng xóa bớt mẫu cũ rồi thử lại.')
    }
    throw new Error('Không lưu được mẫu vào trình duyệt. Vui lòng thử lại.')
  }
}

/**
 * Lưu email hiện tại thành mẫu. Trùng tên (không phân biệt hoa thường) thì ghi đè mẫu cũ.
 * @returns {{ list: object[], template: object, replaced: boolean }}
 */
export function saveUserTemplate(name, doc, storage = defaultStorage()) {
  const cleanName = String(name || '').trim().slice(0, MAX_TEMPLATE_NAME)
  if (!cleanName) throw new Error('Vui lòng nhập tên mẫu.')
  if (!isValidDoc(doc)) throw new Error('Email hiện tại không hợp lệ để lưu thành mẫu.')
  if (!storage) throw new Error('Trình duyệt không hỗ trợ lưu mẫu trên máy.')

  const list = getUserTemplates(storage)
  const existing = list.find((t) => t.name.toLowerCase() === cleanName.toLowerCase())
  const template = {
    id: existing?.id || nanoid(),
    name: cleanName,
    savedAt: new Date().toISOString(),
    doc: JSON.parse(JSON.stringify(doc)),
  }
  const next = [template, ...list.filter((t) => t.id !== template.id)]
  writeUserTemplates(next, storage)
  return { list: next, template, replaced: Boolean(existing) }
}

export function findUserTemplateByName(name, storage = defaultStorage()) {
  const cleanName = String(name || '').trim().toLowerCase()
  return getUserTemplates(storage).find((t) => t.name.toLowerCase() === cleanName) || null
}

/** Xóa một mẫu riêng theo id, trả về danh sách còn lại. */
export function deleteUserTemplate(id, storage = defaultStorage()) {
  const next = getUserTemplates(storage).filter((t) => t.id !== id)
  writeUserTemplates(next, storage)
  return next
}
