import { useState } from 'react'
import { InfoIcon } from '../../icons'
import { TABS } from '../../../data/homeContent'
import './VerifyForm.css'

export default function VerifyForm() {
  const [tab, setTab] = useState('url')
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)

  const active = TABS.find((t) => t.id === tab)

  function handleSubmit(e) {
    e.preventDefault()

    const payload = tab === 'url' ? url : tab === 'text' ? text : file

    // TODO: panggil backend di sini (nanti lewat services/api.js)
    console.log('Verify:', tab, payload)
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
            onClick={() => setTab(id)}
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
          />
        )}

        {tab === 'image' && (
          <input
            className="field"
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            aria-label="Screenshot"
            required
          />
        )}

        <button className="btn" type="submit">
          Verify
        </button>
      </div>
    </form>
  )
}
