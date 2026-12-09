const BASE_URL =
  (import.meta.env.VITE_API_BASE_URL || 'https://be-team-production.up.railway.app/api').replace(/\/$/, '')

async function parseError(response) {
  let data = null
  try {
    data = await response.json()
  } catch {
    // ignore JSON parse errors and fallback below
  }

  const message =
    (data && typeof data.message === 'string' && data.message.trim()) ||
    `Permintaan gagal (${response.status})`
  const error = new Error(message)
  error.status = response.status
  error.data = data
  return error
}

/**
 * Kirim konten untuk dianalisis oleh backend.
 * @param {'text'|'url'|'image'|'file'|{type:string,value:any}} typeOrPayload
 * @param {string|File} [payload]
 * @returns {Promise<object>} data hasil analisis (response.data)
 */
export async function verifyContent(typeOrPayload, payload) {
  const type =
    typeof typeOrPayload === 'object' && typeOrPayload !== null && 'type' in typeOrPayload
      ? typeOrPayload.type
      : typeOrPayload
  const value =
    typeof typeOrPayload === 'object' && typeOrPayload !== null && 'value' in typeOrPayload
      ? typeOrPayload.value
      : payload

  let url = `${BASE_URL}/analyze`
  /** @type {RequestInit} */
  let init

  if (type === 'text') {
    init = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: value }),
    }
  } else if (type === 'url') {
    url = `${BASE_URL}/analyze/url`
    init = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: value }),
    }
  } else if (type === 'image' || type === 'file') {
    const form = new FormData()
    form.append('file', value)
    init = {
      method: 'POST',
      body: form, // jangan set Content-Type manual untuk multipart
    }
  } else {
    throw new Error(`Tipe input tidak didukung: ${String(type)}`)
  }

  let response
  try {
    response = await fetch(url, init)
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : 'Gagal terhubung ke server'
    throw new Error(
      `Tidak dapat terhubung ke server analisis. Pastikan backend aktif. (${message})`,
      { cause: err },
    )
  }

  if (!response.ok) {
    throw await parseError(response)
  }

  const json = await response.json().catch(() => null)
  // Backend mengembalikan { success, message, data }
  if (json && typeof json === 'object' && 'data' in json) {
    return json.data
  }
  return json
}
