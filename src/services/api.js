import { MOCK_RESULTS } from '../data/mockResults'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

async function parseResponse(res) {
  if (!res.ok) {
    let detail = ''
    try {
      detail = await res.text()
    } catch {
      // biarkan kosong
    }
    throw new Error(detail || `Permintaan gagal (${res.status})`)
  }

  const contentType = res.headers.get('content-type') ?? ''
  return contentType.includes('application/json') ? res.json() : null
}

export async function verifyContent({ type, value }) {
  // Simulasi frontend sementara sebelum backend aktif
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 1800))

    const text = typeof value === 'string' ? value.toLowerCase() : ''
    if (text.includes('hoax') || text.includes('palsu')) {
      return MOCK_RESULTS.notCredible
    }
    if (text.includes('ragu') || text.includes('belum')) {
      return MOCK_RESULTS.questionable
    }
    return MOCK_RESULTS.credible
  }

  const init =
    type === 'image'
      ? { method: 'POST', body: buildFormData(type, value) }
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type, value }),
        }

  const res = await fetch(`${BASE_URL}/verify`, init)
  return parseResponse(res)
}

function buildFormData(type, file) {
  const form = new FormData()
  form.append('type', type)
  form.append('file', file)
  return form
}