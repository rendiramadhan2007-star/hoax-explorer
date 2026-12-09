import { useState } from 'react'
import { InfoIcon } from '../../icons'
import { TABS } from '../../../data/homeContent'
import './VerifyForm.css'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ACCEPTED_FILES = '.jpg,.jpeg,.png,.webp,.txt,image/jpeg,image/png,image/webp,text/plain'

export default function VerifyForm({ onVerify, loading = false }) {
  const [tab, setTab] = useState('url')
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')

  const active = TABS.find((t) => t.id === tab)

  function handleFileChange(e) {
    const selected = e.target.files?.[0] ?? null
    setFileError('')
    if (selected && selected.size > MAX_FILE_SIZE) {
      setFile(null)
      setFileError('Ukuran file melebihi 5 MB. Pilih file yang lebih kecil.')
      e.target.value = ''
      return
    }
    setFile(selected)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (loading) return

    if (tab === 'image') {
      if (!file) return
      if (file.size > MAX_FILE_SIZE) {
        setFileError('Ukuran file melebihi 5 MB. Pilih file yang lebih kecil.')
        return
      }
      onVerify?.({ type: 'image', value: file })
      return
    }

    const value = tab === 'url' ? url.trim() : text.trim()
    if (!value) return
    onVerify?.({ type: tab, value })
  }

  const canSubmit =
    !loading &&
    ((tab === 'url' && url.trim()) ||
      (tab === 'text' && text.trim()) ||
      (tab === 'image' && file))

  return (
    <form className="verify" onSubmit={handleSubmit}>
      <div className="tabs" role="tablist" aria-label="Input type">
        {TABS.map(({ id, label, Icon: TabIcon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`tab ${tab === id ? 'tab--active' : ''}`}
            onClick={() => {
              setTab(id)
              setFileError('')
            }}
            disabled={loading}
          >
            <TabIcon size={12} />
            {label}
          </button>
        ))}
      </div>

      <p className="verify__hint">
        <InfoIcon size={11} />
        {active.hint}
      </p>

      <div className="verify__row">
        {tab === 'url' && (
          <input
            className="field"
            type="url"
            placeholder="https://example.com/news-article"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-label="News URL"
            required
            disabled={loading}
          />
        )}

        {tab === 'text' && (
          <textarea
            className="field field--area"
            rows={3}
            placeholder="Paste the news text here"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="News text"
            required
            disabled={loading}
          />
        )}

        {tab === 'image' && (
          <input
            className="field"
            type="file"
            accept={ACCEPTED_FILES}
            onChange={handleFileChange}
            aria-label="Screenshot or text file"
            required
            disabled={loading}
          />
        )}

        <button className="btn" type="submit" disabled={!canSubmit}>
          {loading ? 'Checking...' : 'Verify'}
        </button>
      </div>

      {tab === 'image' && (
        <p className="verify__file-note">Mendukung JPG, PNG, WEBP, atau TXT (maks. 5 MB).</p>
      )}
      {fileError && <p className="verify__file-error" role="alert">{fileError}</p>}
    </form>
  )
}
