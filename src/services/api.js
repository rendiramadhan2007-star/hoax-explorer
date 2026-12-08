// Lapisan komunikasi ke backend.
// Base URL diatur lewat file .env -> VITE_API_BASE_URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

async function parseResponse(res) {
  if (!res.ok) {
    let detail = ''
    try {
      detail = await res.text()
    } catch {
      // biarkan kosong, pakai pesan default di bawah
    }
    throw new Error(detail || `Permintaan gagal (${res.status})`)
  }

  const contentType = res.headers.get('content-type') ?? ''
  return contentType.includes('application/json') ? res.json() : null
}

/**
 * Kirim konten untuk diverifikasi.
 * @param {{ type: 'url' | 'text' | 'image', value: string | File }} payload
 * @returns {Promise<unknown>} respons dari backend
 */
export async function verifyContent({ type, value }) {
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
