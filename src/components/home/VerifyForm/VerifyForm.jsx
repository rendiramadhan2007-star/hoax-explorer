import { useState } from 'react'
import { InfoIcon } from '../../icons'
import { TABS } from '../../../data/homeContent'
import { verifyContent } from '../../../services/api'
import './VerifyForm.css'

export default function VerifyForm() {
  const [tab, setTab] = useState('url')
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const active = TABS.find((t) => t.id === tab)
  const isLoading = status === 'loading'

  function selectTab(id) {
    setTab(id)
    setStatus('idle')
    setMessage('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const value = tab === 'url' ? url : tab === 'text' ? text : file

    setStatus('loading')
    setMessage('')

    try {
      const result = await verifyContent({ type: tab, value })
      setStatus('success')
      setMessage(result?.message ?? 'Verification submitted successfully.')
    } catch (error) {
      setStatus('error')
      setMessage(error.message || 'Something went wrong. Please try again.')
    }
  }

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
            onClick={() => selectTab(id)}
            disabled={isLoading}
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
            disabled={isLoading}
            required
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
            disabled={isLoading}
            required
          />
        )}

        {tab === 'image' && (
          <input
            className="field"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            aria-label="Screenshot"
            disabled={isLoading}
            required
          />
        )}

        <button className="btn" type="submit" disabled={isLoading}>
          {isLoading ? 'Verifying…' : 'Verify'}
        </button>
      </div>

      {message && (
        <p className={`verify__status verify__status--${status}`} role="status">
          {message}
        </p>
      )}
    </form>
  )
}
